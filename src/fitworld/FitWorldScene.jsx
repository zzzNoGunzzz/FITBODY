import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { LANDMARK_INTERACTIONS } from './constants.js';
import { animateCuteAvatar, createCuteAvatar, disposeAvatar, makeBubbleSprite } from './createCuteAvatar.js';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

function buildCuteWorld(scene, quality = 'medium') {
  const shadows = quality === 'high';
  // Cute 3D chibi world: layered sky, soft lighting and instanced foliage.
  scene.background = new THREE.Color(quality === 'low' ? '#c7ecff' : '#93d8ff');
  scene.fog = new THREE.Fog(quality === 'low' ? '#e0f2fe' : '#dbeafe', 38, 112);

  const hemi = new THREE.HemisphereLight('#ffffff', '#86efac', quality === 'low' ? 0.9 : 1.2);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff7ed', quality === 'high' ? 1.45 : 1.25);
  sun.position.set(24, 36, 20);
  sun.castShadow = shadows;
  if (shadows) {
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.bias = -0.0005;
    sun.shadow.camera.left = -45;
    sun.shadow.camera.right = 45;
    sun.shadow.camera.top = 45;
    sun.shadow.camera.bottom = -45;
  }
  scene.add(sun);

  // Day/night cycle palette: client-side cosmetic only (never affects gameplay).
  // Each keyframe: [skyTop, skyBottom, fog, sunColor, hemiIntensity, sunIntensity, sunAngleRad]
  const DAY_NIGHT_KEYS = [
    { t: 0.0, sky: '#8fd3ff', fog: '#dbeafe', sun: '#fff7ed', hemi: 1.2, sunI: 1.25, angle: 1.1 }, // morning
    { t: 0.35, sky: '#7ecdf7', fog: '#e0f2fe', sun: '#fffbeb', hemi: 1.25, sunI: 1.4, angle: 1.57 }, // noon
    { t: 0.6, sky: '#fda4af', fog: '#ffe4e6', sun: '#fb923c', hemi: 0.95, sunI: 1.1, angle: 1.9 }, // sunset
    { t: 0.8, sky: '#312e81', fog: '#3730a3', sun: '#a5b4fc', hemi: 0.5, sunI: 0.5, angle: 2.4 }, // night
    { t: 1.0, sky: '#8fd3ff', fog: '#dbeafe', sun: '#fff7ed', hemi: 1.2, sunI: 1.25, angle: 1.1 }, // back to morning
  ];
  // Full cycle length: 10 minutes real time; starts at late morning so first-time players see daylight.
  const DAY_CYCLE_MS = 10 * 60 * 1000;
  const cycleStart = Date.now() - DAY_CYCLE_MS * 0.12;

  // Lantern emissive materials brighten at night (stored for the tick loop).
  const lanternMats = [];
  scene.traverse((obj) => {
    if (obj.isMesh && obj.material?.emissive && obj.geometry?.type === 'SphereGeometry' && obj.position.y > 4) {
      lanternMats.push(obj.material);
    }
  });

  const skyTopColor = new THREE.Color();
  const fogColor = new THREE.Color();
  const sunColor = new THREE.Color();
  const tmpA = new THREE.Color();
  const tmpB = new THREE.Color();

  function updateDayNight(now) {
    const phase = ((now - cycleStart) % DAY_CYCLE_MS) / DAY_CYCLE_MS;
    let from = DAY_NIGHT_KEYS[0];
    let to = DAY_NIGHT_KEYS[DAY_NIGHT_KEYS.length - 1];
    for (let i = 0; i < DAY_NIGHT_KEYS.length - 1; i += 1) {
      if (phase >= DAY_NIGHT_KEYS[i].t && phase <= DAY_NIGHT_KEYS[i + 1].t) {
        from = DAY_NIGHT_KEYS[i];
        to = DAY_NIGHT_KEYS[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, to.t - from.t);
    const k = Math.min(1, Math.max(0, (phase - from.t) / span));

    tmpA.set(from.sky); tmpB.set(to.sky);
    skyTopColor.lerpColors(tmpA, tmpB, k);
    scene.background = skyTopColor;

    tmpA.set(from.fog); tmpB.set(to.fog);
    fogColor.lerpColors(tmpA, tmpB, k);
    if (scene.fog) scene.fog.color.copy(fogColor);

    tmpA.set(from.sun); tmpB.set(to.sun);
    sunColor.lerpColors(tmpA, tmpB, k);
    sun.color.copy(sunColor);
    sun.intensity = from.sunI + (to.sunI - from.sunI) * k;
    hemi.intensity = from.hemi + (to.hemi - from.hemi) * k;

    const angle = from.angle + (to.angle - from.angle) * k;
    sun.position.set(Math.cos(angle) * 34, Math.max(6, Math.sin(angle) * 38), 20);

    // Night glow for lanterns & fountain gem.
    const nightness = Math.max(0, Math.min(1, (phase > 0.55 ? (phase - 0.55) / 0.2 : 0) * (phase < 0.95 ? 1 : (1 - phase) / 0.05)));
    for (const mat of lanternMats) {
      mat.emissiveIntensity = 0.35 + nightness * 0.85;
    }
    return { nightness, isNight: phase > 0.62 && phase < 0.95 };
  }

  scene.userData = { sun, hemi, quality }; 

  // Soft grassy plaza island with layered shoreline.
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(52, 54, 1.2, 48),
    new THREE.MeshStandardMaterial({ color: '#7fe7a8', roughness: 0.94 }),
  );
  ground.position.y = -0.6;
  ground.receiveShadow = true;
  scene.add(ground);
  const shoreline = new THREE.Mesh(
    new THREE.TorusGeometry(54, 0.8, 10, 64),
    new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.85 }),
  );
  shoreline.rotation.x = Math.PI / 2;
  shoreline.position.y = -0.28;
  scene.add(shoreline);

  // Small reflective pond and stepping stones behind the plaza.
  const pond = new THREE.Mesh(
    new THREE.CircleGeometry(6.5, 32),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.18, metalness: 0.08, transparent: true, opacity: 0.82 }),
  );
  pond.rotation.x = -Math.PI / 2;
  pond.position.set(29, 0.03, -3);
  scene.add(pond);
  for (let i = 0; i < 4; i += 1) {
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 0.12, 10),
      new THREE.MeshStandardMaterial({ color: i % 2 ? '#fde68a' : '#fbcfe8', roughness: 0.7 }),
    );
    stone.position.set(25.5 + i * 2.1, 0.12, -3 + Math.sin(i) * 0.7);
    scene.add(stone);
  }

  // Central tiled stone circle
  const plazaTile = new THREE.Mesh(
    new THREE.CylinderGeometry(11.5, 11.8, 0.14, 36),
    new THREE.MeshStandardMaterial({ color: '#fef3c7', roughness: 0.85 }),
  );
  plazaTile.position.y = 0.01;
  plazaTile.receiveShadow = true;
  scene.add(plazaTile);

  // Pastel walkways leading to each zone
  const pathMat = new THREE.MeshStandardMaterial({ color: '#fde68a', roughness: 0.88 });
  const addPath = (x, z, w, l, rot = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, l), pathMat);
    m.position.set(x, 0.02, z);
    m.rotation.y = rot;
    scene.add(m);
  };
  addPath(0, -11, 4.2, 22, 0);
  addPath(-9, -6, 3.6, 20, 0.9);
  addPath(9, -6, 3.6, 20, -0.9);
  addPath(-10, 6, 3.4, 18, 1.1);
  addPath(10, 6, 3.4, 18, -1.1);

  // Central Fountain
  const fountainBase = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.5, 0.7, 24),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 }),
  );
  fountainBase.position.y = 0.35;
  scene.add(fountainBase);
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(2.7, 2.7, 0.55, 24),
    new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.88 }),
  );
  water.position.y = 0.46;
  scene.add(water);
  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.65, 2.4, 16),
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.35 }),
  );
  pillar.position.y = 1.4;
  scene.add(pillar);
  const gem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.7, 0),
    new THREE.MeshStandardMaterial({ color: '#f472b6', emissive: '#db2777', emissiveIntensity: 0.35, roughness: 0.2 }),
  );
  gem.position.y = 3.2;
  scene.add(gem);

  // Helper to build cute stylized pavilion buildings
  const addZoneBuilding = (x, z, color, roofColor, label) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(5.2, 5.5, 0.18, 24),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7 }),
    );
    pad.position.y = 0.09;
    g.add(pad);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 3.6, 4.4),
      new THREE.MeshStandardMaterial({ color, roughness: 0.65 }),
    );
    body.position.set(0, 1.9, -1.8);
    body.castShadow = shadows;
    g.add(body);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(4.6, 2.4, 4),
      new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.5 }),
    );
    roof.position.set(0, 4.8, -1.8);
    roof.rotation.y = Math.PI / 4;
    g.add(roof);

    // Glowing portal arch in front
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.22, 10, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: roofColor, emissive: roofColor, emissiveIntensity: 0.45 }),
    );
    arch.position.set(0, 0.1, 1.8);
    g.add(arch);

    // Floating signboard
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 256;
    signCanvas.height = 64;
    const ctx = signCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = roofColor;
      ctx.beginPath();
      ctx.roundRect(12, 8, 232, 48, 16);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 24px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 128, 33, 210);
    }
    const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(signCanvas), transparent: true }));
    sign.scale.set(4.4, 1.1, 1);
    sign.position.set(0, 6.7, 0);
    g.add(sign);

    scene.add(g);
    return g;
  };

  addZoneBuilding(-16, -12, '#fbcfe8', '#ec4899', 'GAME CENTER');
  addZoneBuilding(16, -12, '#ddd6fe', '#8b5cf6', 'BOARD CLUB');
  addZoneBuilding(0, -20, '#a7f3d0', '#10b981', 'FITNESS ARENA');
  addZoneBuilding(-18, 10, '#fef08a', '#f59e0b', 'SOCIAL LOUNGE');
  addZoneBuilding(18, 10, '#bae6fd', '#0ea5e9', 'AVATAR SHOP');

  // Leaderboard monument
  const lbGroup = new THREE.Group();
  lbGroup.position.set(11, 0, 2);
  const lbBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 3.2, 0.6),
    new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.4 }),
  );
  lbBase.position.y = 1.6;
  lbGroup.add(lbBase);
  const lbTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 14, 12),
    new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#ca8a04', emissiveIntensity: 0.4 }),
  );
  lbTop.position.y = 3.6;
  lbGroup.add(lbTop);
  scene.add(lbGroup);

  // Cute stylized rounded trees using instanced foliage for performance.
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.9 });
  const leafPalette = ['#4ade80', '#22c55e', '#f9a8d4', '#86efac'];
  const treeCount = quality === 'low' ? 12 : quality === 'medium' ? 20 : 28;
  const treePositions = [];
  for (let i = 0; i < treeCount; i += 1) {
    const angle = (i / treeCount) * Math.PI * 2;
    const dist = 28 + (i % 3) * 5.5;
    treePositions.push({ x: Math.cos(angle) * dist, z: Math.sin(angle) * dist, scale: 1 + (i % 3) * 0.12 });
  }
  const trunkInstances = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.46, 2.2, 8), trunkMat, treeCount);
  const leafInstances = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.75, 1), new THREE.MeshStandardMaterial({ color: '#34d399', roughness: 0.78 }), treeCount);
  const dummy = new THREE.Object3D();
  treePositions.forEach((treePos, index) => {
    dummy.position.set(treePos.x, 1.1, treePos.z);
    dummy.rotation.set(0, index * 0.7, 0);
    dummy.scale.setScalar(treePos.scale);
    dummy.updateMatrix();
    trunkInstances.setMatrixAt(index, dummy.matrix);
    dummy.position.set(treePos.x, 3.1 * treePos.scale, treePos.z);
    dummy.scale.setScalar(treePos.scale * (0.92 + (index % 3) * 0.08));
    dummy.updateMatrix();
    leafInstances.setMatrixAt(index, dummy.matrix);
  });
  trunkInstances.castShadow = shadows;
  leafInstances.castShadow = shadows;
  trunkInstances.receiveShadow = true;
  leafInstances.receiveShadow = true;
  scene.add(trunkInstances, leafInstances);

  // Cute flower patches and low decorative rocks around the plaza.
  const flowerCount = quality === 'low' ? 24 : 48;
  const flowerGeo = new THREE.SphereGeometry(0.22, 8, 6);
  const flowerInstances = new THREE.InstancedMesh(flowerGeo, new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.6 }), flowerCount);
  for (let i = 0; i < flowerCount; i += 1) {
    const angle = (i / flowerCount) * Math.PI * 2;
    const dist = 13 + (i % 4) * 7;
    dummy.position.set(Math.cos(angle) * dist, 0.18, Math.sin(angle) * dist);
    dummy.scale.setScalar(0.7 + (i % 3) * 0.25);
    dummy.updateMatrix();
    flowerInstances.setMatrixAt(i, dummy.matrix);
  }
  scene.add(flowerInstances);

  // Strings of festival lanterns over the central plaza.
  const lanternPositions = [[-8, 5.2, 2], [0, 6.0, 1], [8, 5.2, 2], [-6, 5.6, -7], [6, 5.6, -7]];
  lanternPositions.forEach(([x, y, z], index) => {
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 12, 10),
      new THREE.MeshStandardMaterial({ color: index % 2 ? '#fde047' : '#f9a8d4', emissive: index % 2 ? '#ca8a04' : '#db2777', emissiveIntensity: 0.35 }),
    );
    lantern.position.set(x, y, z);
    scene.add(lantern);
  });

  // Rounded benches and planters for social-lounge feel.
  const benchMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.78 });
  for (const [x, z, rot] of [[-5, 7, 0.3], [5, 7, -0.3], [-10, -3, 1.2], [10, -3, -1.2]]) {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 0.72), benchMat);
    seat.position.y = 0.62;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.85, 0.18), benchMat);
    back.position.set(0, 1.02, -0.34);
    bench.add(seat, back);
    bench.position.set(x, 0, z);
    bench.rotation.y = rot;
    scene.add(bench);
  }

  // Fluffy floating clouds
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 });
  const cloudCount = quality === 'low' ? 3 : 7;
  for (let i = 0; i < cloudCount; i += 1) {
    const cg = new THREE.Group();
    for (let j = 0; j < 3; j += 1) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(2.2 - Math.abs(j - 1) * 0.4, 10, 8), cloudMat);
      puff.position.set((j - 1) * 1.9, Math.abs(j - 1) * -0.3, 0);
      cg.add(puff);
    }
    cg.position.set(-40 + i * 14, 18 + (i % 2) * 3, -32 + (i % 3) * 16);
    scene.add(cg);
    clouds.push(cg);
  }

  // Night sky stars: a single Points object, hidden during daytime (cheap: 1 draw call).
  const starCount = quality === 'low' ? 120 : 300;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.42;
    const radius = 90;
    starPositions[i * 3] = Math.cos(theta) * Math.sin(phi) * radius;
    starPositions[i * 3 + 1] = Math.cos(phi) * radius;
    starPositions[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * radius;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: '#fef9c3', size: 0.5, transparent: true, opacity: 0, depthWrite: false });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  return { gem, clouds, updateDayNight, stars, starMat };
}

/**
 * Interactive Cute 3D FitWorld Plaza.
 * - Real multiplayer remote players synced via `remotePlayersRef` (Map<userId, state>).
 * - Smooth interpolation, WASD + Shift + Space + Mouse orbit + E interact.
 * - Virtual joystick + buttons on mobile.
 * - WebGL fallback + Low/Medium/High quality.
 */
function FitWorldScene({
  selfProfile,
  remotePlayers,
  emoteEvent,
  chatEvent,
  quality = 'medium',
  onMove,
  onInteract,
}) {
  const mountRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const [nearby, setNearby] = useState(null);
  const joystickRef = useRef({ x: 0, y: 0 });
  const jumpRequestRef = useRef(false);
  const keysRef = useRef(new Set());
  const localPosRef = useRef({ x: 0, y: 0, z: 6, vy: 0, rotY: Math.PI, anim: 'idle' });
  const cameraYawRef = useRef(0);
  const cameraPitchRef = useRef(0.32);
  const cameraDistanceRef = useRef(11.5);
  const wheelCleanupRef = useRef(null);
  const remoteMapRef = useRef(remotePlayers);
  const onMoveRef = useRef(onMove);
  const onInteractRef = useRef(onInteract);
  const selfProfileRef = useRef(selfProfile);
  const avatarMeshesRef = useRef(new Map());
  const selfAvatarRef = useRef(null);
  const joyThumbRef = useRef(null);

  remoteMapRef.current = remotePlayers;
  onMoveRef.current = onMove;
  onInteractRef.current = onInteract;
  selfProfileRef.current = selfProfile;

  // Rebuild self avatar when customization changes.
  useEffect(() => {
    const entry = selfAvatarRef.current;
    if (!entry || !entry.scene) return;
    const { scene, mesh } = entry;
    const prevPos = mesh.position.clone();
    const prevRot = mesh.rotation.y;
    scene.remove(mesh);
    disposeAvatar(mesh);
    const rebuilt = createCuteAvatar(selfProfile?.avatar, {
      name: selfProfile?.displayName || 'Bạn',
      level: selfProfile?.level || 1,
      isSelf: true,
    });
    rebuilt.position.copy(prevPos);
    rebuilt.rotation.y = prevRot;
    scene.add(rebuilt);
    selfAvatarRef.current = { scene, mesh: rebuilt };
  }, [selfProfile?.avatar, selfProfile?.displayName, selfProfile?.level]);

  // Trigger floating emote bubble on avatar.
  useEffect(() => {
    if (!emoteEvent) return;
    const isSelf = emoteEvent.userId === selfProfileRef.current?.userId;
    const targetMesh = isSelf ? selfAvatarRef.current?.mesh : avatarMeshesRef.current.get(emoteEvent.userId)?.mesh;
    if (!targetMesh) return;
    if (targetMesh.userData.bubbleSprite) {
      targetMesh.remove(targetMesh.userData.bubbleSprite);
      targetMesh.userData.bubbleSprite.material?.map?.dispose();
      targetMesh.userData.bubbleSprite.material?.dispose();
    }
    const sprite = makeBubbleSprite(emoteEvent.emoji || emoteEvent.emote);
    targetMesh.add(sprite);
    targetMesh.userData.bubbleSprite = sprite;
    targetMesh.userData.bubbleUntil = performance.now() + 2600;
  }, [emoteEvent]);

  // Trigger floating chat bubble above speaker.
  useEffect(() => {
    if (!chatEvent || chatEvent.scope !== 'zone') return;
    const isSelf = chatEvent.userId === selfProfileRef.current?.userId;
    const targetMesh = isSelf ? selfAvatarRef.current?.mesh : avatarMeshesRef.current.get(chatEvent.userId)?.mesh;
    if (!targetMesh) return;
    if (targetMesh.userData.bubbleSprite) {
      targetMesh.remove(targetMesh.userData.bubbleSprite);
      targetMesh.userData.bubbleSprite.material?.map?.dispose();
      targetMesh.userData.bubbleSprite.material?.dispose();
    }
    const sprite = makeBubbleSprite(chatEvent.text);
    targetMesh.add(sprite);
    targetMesh.userData.bubbleSprite = sprite;
    targetMesh.userData.bubbleUntil = performance.now() + 3600;
  }, [chatEvent]);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return undefined;
    }
    const container = mountRef.current;
    if (!container) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: quality !== 'low', powerPreference: 'high-performance' });
    const dpr = quality === 'high' ? Math.min(window.devicePixelRatio || 1, 2) : quality === 'medium' ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 500);
    renderer.shadowMap.enabled = quality === 'high';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, (container.clientWidth || 800) / Math.max(1, container.clientHeight || 500), 0.1, 160);
    const { gem, clouds, updateDayNight, starMat } = buildCuteWorld(scene, quality);

    const selfMesh = createCuteAvatar(selfProfileRef.current?.avatar, {
      name: selfProfileRef.current?.displayName || 'Bạn',
      level: selfProfileRef.current?.level || 1,
      isSelf: true,
    });
    selfMesh.position.set(localPosRef.current.x, 0, localPosRef.current.z);
    scene.add(selfMesh);
    selfAvatarRef.current = { scene, mesh: selfMesh };

    // Mouse / touch camera orbit
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      cameraYawRef.current -= dx * 0.0065;
      cameraPitchRef.current = Math.max(-0.05, Math.min(0.85, cameraPitchRef.current + dy * 0.004));
    };
    const onPointerUp = () => { dragging = false; };
    const onWheel = (e) => {
      e.preventDefault();
      cameraDistanceRef.current = Math.max(7, Math.min(18, cameraDistanceRef.current + e.deltaY * 0.012));
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    wheelCleanupRef.current = () => renderer.domElement.removeEventListener('wheel', onWheel);

    // Keyboard controls
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const k = e.key.toLowerCase();
      keysRef.current.add(k);
      if (k === ' ') {
        e.preventDefault();
        jumpRequestRef.current = true;
      } else if (k === 'e') {
        const hit = findNearby(localPosRef.current.x, localPosRef.current.z);
        if (hit) onInteractRef.current?.(hit);
      }
    };
    const onKeyUp = (e) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      const w = container.clientWidth || 800;
      const h = Math.max(1, container.clientHeight || 500);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    function findNearby(x, z) {
      let best = null;
      let bestDist = Infinity;
      for (const spot of LANDMARK_INTERACTIONS) {
        const d = Math.hypot(x - spot.x, z - spot.z);
        if (d <= spot.radius && d < bestDist) {
          best = spot;
          bestDist = d;
        }
      }
      return best;
    }

    let raf = 0;
    let lastTime = performance.now();
    let lastSend = 0;
    let lastNearbyId = '';
    let lastDayNightAt = 0;
    const avatarMeshes = avatarMeshesRef.current;
    const tmpVec3 = new THREE.Vector3();
    // Adaptive quality: if FPS drops below 40 for a sustained period, drop pixel ratio
    // once to keep the world smooth (recovery via quality setting re-init).
    let frameSamples = 0;
    let slowFrames = 0;
    let pixelRatioDropped = false;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const sec = now / 1000;

      // Movement vector from WASD or mobile joystick
      let ix = joystickRef.current.x;
      let iz = joystickRef.current.y;
      if (keysRef.current.has('w') || keysRef.current.has('arrowup')) iz -= 1;
      if (keysRef.current.has('s') || keysRef.current.has('arrowdown')) iz += 1;
      if (keysRef.current.has('a') || keysRef.current.has('arrowleft')) ix -= 1;
      if (keysRef.current.has('d') || keysRef.current.has('arrowright')) ix += 1;

      const moving = Math.hypot(ix, iz) > 0.08;
      const running = moving && keysRef.current.has('shift');
      const speed = running ? 11 : 6.2;

      const lp = localPosRef.current;
      if (moving) {
        const len = Math.hypot(ix, iz);
        const nx = ix / len;
        const nz = iz / len;
        const cos = Math.cos(cameraYawRef.current);
        const sin = Math.sin(cameraYawRef.current);
        const wx = nx * cos + nz * sin;
        const wz = -nx * sin + nz * cos;
        lp.x = Math.max(-44, Math.min(44, lp.x + wx * speed * dt));
        lp.z = Math.max(-44, Math.min(44, lp.z + wz * speed * dt));
        lp.rotY = Math.atan2(wx, wz);
      }

      // Simple circular collision against the central fountain so players cannot
      // walk through it (world objects are solid but movement stays frictionless).
      const fountainRadius = 4.0;
      const distFromFountain = Math.hypot(lp.x, lp.z);
      if (distFromFountain < fountainRadius && distFromFountain > 0.001) {
        const push = fountainRadius / distFromFountain;
        lp.x *= push;
        lp.z *= push;
      }

      // Gravity & jump
      if (jumpRequestRef.current && lp.y <= 0.01) {
        lp.vy = 8.4;
      }
      jumpRequestRef.current = false;
      lp.vy -= 22 * dt;
      lp.y += lp.vy * dt;
      if (lp.y < 0) {
        lp.y = 0;
        lp.vy = 0;
      }

      const anim = lp.y > 0.12 ? 'jump' : running ? 'run' : moving ? 'walk' : 'idle';
      lp.anim = anim;

      const curSelf = selfAvatarRef.current?.mesh;
      if (curSelf) {
        curSelf.position.set(lp.x, lp.y, lp.z);
        curSelf.rotation.y = lp.rotY;
        animateCuteAvatar(curSelf, anim, sec);
        if (curSelf.userData.bubbleSprite && now > curSelf.userData.bubbleUntil) {
          curSelf.remove(curSelf.userData.bubbleSprite);
          curSelf.userData.bubbleSprite = null;
        }
      }

      // Send throttled position updates (~14Hz) to server
      if (now - lastSend > 72 && (moving || lp.y > 0 || anim !== 'idle')) {
        lastSend = now;
        onMoveRef.current?.({ x: lp.x, y: lp.y, z: lp.z, rotationY: lp.rotY, animation: anim });
      }

      // Nearby landmark check
      const hit = findNearby(lp.x, lp.z);
      if ((hit?.id || '') !== lastNearbyId) {
        lastNearbyId = hit?.id || '';
        setNearby(hit);
      }

      // Sync & smoothly interpolate remote multiplayer avatars
      const liveRemote = remoteMapRef.current;
      const seen = new Set();
      for (const [uid, state] of liveRemote.entries()) {
        if (uid === selfProfileRef.current?.userId) continue;
        seen.add(uid);
        let entry = avatarMeshes.get(uid);
        if (!entry) {
          const mesh = createCuteAvatar(state.avatar, {
            name: state.displayName || 'Người chơi',
            level: state.level || 1,
            isSelf: false,
          });
          mesh.position.set(state.x || 0, state.y || 0, state.z || 0);
          scene.add(mesh);
          entry = { mesh, target: state };
          avatarMeshes.set(uid, entry);
        } else {
          entry.target = state;
        }
        entry.mesh.position.lerp(tmpVec3.set(state.x || 0, state.y || 0, state.z || 0), 0.22);
        entry.mesh.rotation.y = state.rotationY ?? entry.mesh.rotation.y;
        animateCuteAvatar(entry.mesh, state.animation || 'idle', sec);
        if (entry.mesh.userData.bubbleSprite && now > entry.mesh.userData.bubbleUntil) {
          entry.mesh.remove(entry.mesh.userData.bubbleSprite);
          entry.mesh.userData.bubbleSprite = null;
        }
      }
      for (const [uid, entry] of avatarMeshes.entries()) {
        if (!seen.has(uid)) {
          scene.remove(entry.mesh);
          disposeAvatar(entry.mesh);
          avatarMeshes.delete(uid);
        }
      }

      // Idle world life
      gem.rotation.y += dt * 1.1;
      gem.position.y = 3.2 + Math.sin(sec * 2.2) * 0.18;
      clouds.forEach((c, idx) => {
        c.position.x += dt * (0.45 + (idx % 3) * 0.18);
        if (c.position.x > 55) c.position.x = -55;
      });

      // Day/night cycle update — throttled to 2Hz (cosmetic, cheap but avoids per-frame work).
      if (now - lastDayNightAt > 500) {
        lastDayNightAt = now;
        const { nightness } = updateDayNight(now);
        starMat.opacity = nightness * 0.9;
      }

      // Smooth 3rd-person camera follow with pitch zoom and soft bounds.
      const camDist = cameraDistanceRef.current;
      const camHeight = 5.6 + cameraPitchRef.current * 5.2;
      const desiredCam = new THREE.Vector3(
        lp.x + Math.sin(cameraYawRef.current) * camDist,
        Math.max(2.4, lp.y + camHeight),
        lp.z + Math.cos(cameraYawRef.current) * camDist,
      );
      const maxCamRadius = 50;
      const camRadius = Math.hypot(desiredCam.x, desiredCam.z);
      if (camRadius > maxCamRadius) {
        desiredCam.x *= maxCamRadius / camRadius;
        desiredCam.z *= maxCamRadius / camRadius;
      }
      camera.position.lerp(desiredCam, 0.14);
      camera.lookAt(lp.x, lp.y + 1.5, lp.z);

      renderer.render(scene, camera);

      // Adaptive pixel-ratio reduction when FPS is persistently low.
      frameSamples += 1;
      if (dt > 0.028) slowFrames += 1;
      if (frameSamples >= 120) {
        const slowRatio = slowFrames / frameSamples;
        if (!pixelRatioDropped && slowRatio > 0.5 && renderer.getPixelRatio() > 1) {
          renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.5));
          pixelRatioDropped = true;
        }
        frameSamples = 0;
        slowFrames = 0;
      }

      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      wheelCleanupRef.current?.();
      wheelCleanupRef.current = null;
      for (const entry of avatarMeshes.values()) {
        scene.remove(entry.mesh);
        disposeAvatar(entry.mesh);
      }
      avatarMeshes.clear();
      if (selfAvatarRef.current?.mesh) disposeAvatar(selfAvatarRef.current.mesh);
      renderer.dispose();
    };
  }, [quality]);

  // Mobile virtual joystick handlers
  const handleJoyMove = (e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (touch.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const dy = Math.max(-1, Math.min(1, (touch.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    joystickRef.current = { x: dx, y: dy };
    if (joyThumbRef.current) {
      joyThumbRef.current.style.transform = `translate(${dx * 22}px, ${dy * 22}px)`;
    }
  };
  const handleJoyEnd = () => {
    joystickRef.current = { x: 0, y: 0 };
    if (joyThumbRef.current) joyThumbRef.current.style.transform = 'translate(0, 0)';
  };

  if (!webglOk) {
    return (
      <div className="fw-webgl-fallback">
        <h3>Trình duyệt không hỗ trợ WebGL 3D</h3>
        <p>Bạn vẫn có thể dùng đầy đủ Chat, Phòng chơi, Cờ vua, Mini Games, Bạn bè và Fitness Arena qua menu phía trên!</p>
      </div>
    );
  }

  return (
    <div className="fw-scene-wrap">
      <div ref={mountRef} className="fw-canvas-mount" />

      {nearby && (
        <button
          type="button"
          className="fw-interact-prompt"
          onClick={() => onInteract?.(nearby)}
        >
          <kbd>E</kbd> {nearby.label}
        </button>
      )}

      {/* Mobile touch controls */}
      <div className="fw-mobile-controls">
        <div
          className="fw-joystick"
          onTouchStart={handleJoyMove}
          onTouchMove={handleJoyMove}
          onTouchEnd={handleJoyEnd}
          aria-label="Di chuyển"
        >
          <span ref={joyThumbRef} className="fw-joystick-thumb" />
        </div>
        <div className="fw-mobile-btns">
          <button type="button" onClick={() => { jumpRequestRef.current = true; }}>Nhảy</button>
          {nearby && <button type="button" className="is-primary" onClick={() => onInteract?.(nearby)}>Mở</button>}
        </div>
      </div>

      <div className="fw-controls-hint">
        WASD di chuyển · Shift chạy · Space nhảy · Kéo chuột xoay camera · E tương tác
      </div>
    </div>
  );
}

export default FitWorldScene;
