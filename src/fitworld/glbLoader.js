// Three.js GLB World & Asset Loader for FitWorld.
// - Loads `/fitworld/FitWorld_World.glb` lazily with download progress.
// - Auto-centers and scales the GLB map into FitWorld's playable coordinate space.
// - Provides a fast downward raycast helper so avatars walk on GLB terrain/bridges.
// - Disposes GPU resources cleanly on unmount or quality change.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const FITWORLD_WORLD_GLB_URL = '/fitworld/FitWorld_World.glb';

const DOWN_VEC = new THREE.Vector3(0, -1, 0);

/**
 * Load a GLB scene, normalize its scale & center, configure shadows,
 * and return `{ group, walkableMeshes, bounds, sampleGroundY, dispose }`.
 */
export function loadFitWorldGlb({
  url = FITWORLD_WORLD_GLB_URL,
  targetSpan = 110,
  shadows = false,
  onProgress = null,
  signal = null,
} = {}) {
  const loader = new GLTFLoader();

  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    loader.load(
      url,
      (gltf) => {
        if (signal?.aborted) {
          disposeObject3D(gltf.scene);
          reject(new DOMException('Aborted', 'AbortError'));
          return;
        }

        const root = gltf.scene || gltf.scenes?.[0];
        if (!root) {
          reject(new Error('GLB không chứa scene hợp lệ.'));
          return;
        }

        // Compute raw world-space bounds of the GLB.
        root.updateMatrixWorld(true);
        const rawBox = new THREE.Box3().setFromObject(root);
        const rawSize = new THREE.Vector3();
        const rawCenter = new THREE.Vector3();
        rawBox.getSize(rawSize);
        rawBox.getCenter(rawCenter);

        const maxHorizSpan = Math.max(rawSize.x, rawSize.z, 1);
        const scale = targetSpan / maxHorizSpan;

        const wrapper = new THREE.Group();
        wrapper.name = 'fitworld-glb-world';
        root.scale.setScalar(scale);
        root.position.set(
          -rawCenter.x * scale,
          -rawBox.min.y * scale,
          -rawCenter.z * scale,
        );
        wrapper.add(root);
        wrapper.updateMatrixWorld(true);

        // Collect walkable meshes & configure shadows.
        const walkableMeshes = [];
        const allMeshes = [];
        wrapper.traverse((child) => {
          if (!child.isMesh) return;
          child.castShadow = shadows;
          child.receiveShadow = shadows;
          allMeshes.push(child);
          const name = (child.name || child.parent?.name || '').toLowerCase();
          if (/ground|architecture|road|walk|plaza|nature|coastal|downtown|social|sports|commercial|residential|floor|terrain/.test(name)) {
            walkableMeshes.push(child);
          }
        });

        const groundTargets = walkableMeshes.length ? walkableMeshes : allMeshes;

        // Align spawn (0, 6) ground surface to y = 0 so avatars stand on the GLB ground.
        const raycaster = new THREE.Raycaster();
        raycaster.set(new THREE.Vector3(0, 60, 6), DOWN_VEC);
        const spawnHits = raycaster.intersectObjects(groundTargets, false);
        if (spawnHits.length > 0) {
          // Pick the lowest plausible ground hit (avoiding tall roofs/spires)
          const groundHit = spawnHits[spawnHits.length - 1];
          wrapper.position.y -= groundHit.point.y;
          wrapper.updateMatrixWorld(true);
        }

        const finalBox = new THREE.Box3().setFromObject(wrapper);
        const origin = new THREE.Vector3();

        function sampleGroundY(x, z, currentY = 0) {
          // Cast from slightly above current avatar height so roofs above don't snap the player up.
          origin.set(x, Math.max(2.2, currentY + 1.8), z);
          raycaster.set(origin, DOWN_VEC);
          raycaster.far = 16;
          const hits = raycaster.intersectObjects(groundTargets, false);
          if (!hits.length) return 0;
          // Pick highest hit below origin (surface player is standing on).
          const y = hits[0].point.y;
          return Number.isFinite(y) ? Math.max(-2, Math.min(12, y)) : 0;
        }

        resolve({
          group: wrapper,
          walkableMeshes: groundTargets,
          bounds: finalBox,
          animations: gltf.animations || [],
          sampleGroundY,
          dispose: () => disposeObject3D(wrapper),
        });
      },
      (event) => {
        if (!onProgress || !event) return;
        if (event.lengthComputable && event.total > 0) {
          onProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
        }
      },
      (error) => {
        reject(error instanceof Error ? error : new Error('Không thể tải file GLB.'));
      },
    );
  });
}

export function disposeObject3D(root) {
  if (!root) return;
  root.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m) continue;
        if (m.map) m.map.dispose();
        if (m.normalMap) m.normalMap.dispose();
        if (m.roughnessMap) m.roughnessMap.dispose();
        if (m.metalnessMap) m.metalnessMap.dispose();
        if (m.emissiveMap) m.emissiveMap.dispose();
        m.dispose();
      }
    }
  });
}
