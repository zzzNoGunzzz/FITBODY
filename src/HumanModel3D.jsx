import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RotateCcw, RotateCw } from 'lucide-react';

function createLoftGeometry(rings, segments = 32) {
  const positions = [];
  const indices = [];
  rings.forEach(({ y, width, depth }, ringIndex) => {
    for (let segment = 0; segment < segments; segment += 1) {
      const angle = (segment / segments) * Math.PI * 2;
      positions.push(Math.cos(angle) * width, y, Math.sin(angle) * depth);
      if (ringIndex < rings.length - 1) {
        const current = ringIndex * segments + segment;
        const next = ringIndex * segments + (segment + 1) % segments;
        const upper = current + segments;
        const upperNext = next + segments;
        indices.push(current, upper, next, next, upper, upperNext);
      }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createModel(outfit) {
  const model = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: '#c98c67', roughness: 0.62, metalness: 0 });
  const skinLight = new THREE.MeshStandardMaterial({ color: '#d99d76', roughness: 0.58 });
  const hair = new THREE.MeshStandardMaterial({ color: '#2d211b', roughness: 0.8 });
  const white = new THREE.MeshStandardMaterial({ color: '#f5f6f7', roughness: 0.78 });
  const shirt = outfit === 'tank-shorts'
    ? new THREE.MeshStandardMaterial({ color: '#283747', roughness: 0.82 })
    : outfit === 'sport-joggers'
      ? new THREE.MeshStandardMaterial({ color: '#4d806a', roughness: 0.8 })
      : white;
  const shorts = outfit === 'sport-joggers'
    ? new THREE.MeshStandardMaterial({ color: '#33443d', roughness: 0.82 })
    : white;
  const eyeWhite = new THREE.MeshStandardMaterial({ color: '#f5eee4', roughness: 0.4 });
  const eyeDark = new THREE.MeshStandardMaterial({ color: '#30231d', roughness: 0.35 });
  const shoeMaterial = new THREE.MeshStandardMaterial({ color: '#343a40', roughness: 0.8 });

  function addMesh(geometry, material, position, muscleGroup) {
    const meshMaterial = material.clone();
    const mesh = new THREE.Mesh(geometry, meshMaterial);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (muscleGroup) {
      mesh.userData.muscleGroup = muscleGroup;
      mesh.userData.baseColor = meshMaterial.color.clone();
      mesh.userData.baseEmissive = meshMaterial.emissive.clone();
    }
    model.add(mesh);
    return mesh;
  }

  function addEllipsoid(material, position, scale, muscleGroup) {
    const mesh = addMesh(new THREE.SphereGeometry(1, 28, 20), material, position, muscleGroup);
    mesh.scale.set(...scale);
    return mesh;
  }

  function addCylinderBetween(material, start, end, startRadius, endRadius, muscleGroup) {
    const startPoint = new THREE.Vector3(...start);
    const endPoint = new THREE.Vector3(...end);
    const direction = new THREE.Vector3().subVectors(endPoint, startPoint);
    const geometry = new THREE.CylinderGeometry(endRadius, startRadius, direction.length(), 20, 1);
    const mesh = addMesh(geometry, material, startPoint.clone().add(endPoint).multiplyScalar(0.5).toArray(), muscleGroup);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return mesh;
  }

  const torso = addMesh(createLoftGeometry([
    { y: 3.42, width: 0.48, depth: 0.31 },
    { y: 3.78, width: 0.54, depth: 0.34 },
    { y: 4.12, width: 0.61, depth: 0.36 },
    { y: 4.46, width: 0.73, depth: 0.37 },
    { y: 4.82, width: 0.82, depth: 0.37 },
    { y: 5.12, width: 0.86, depth: 0.34 },
    { y: 5.32, width: 0.68, depth: 0.29 },
  ]), skin, [0, 0, 0]);
  torso.userData.muscleGroup = 'chest';
  torso.userData.baseColor = torso.material.color.clone();
  torso.userData.baseEmissive = torso.material.emissive.clone();

  addCylinderBetween(skinLight, [0, 5.28, 0], [0, 5.82, 0], 0.24, 0.2);
  addEllipsoid(skinLight, [0, 6.28, 0], [0.39, 0.5, 0.34]);
  addEllipsoid(skin, [0, 6.07, 0.045], [0.33, 0.3, 0.32]);
  addEllipsoid(hair, [0, 6.61, -0.015], [0.41, 0.23, 0.35]);
  addEllipsoid(hair, [-0.31, 6.43, -0.01], [0.1, 0.23, 0.32]);
  addEllipsoid(hair, [0.31, 6.43, -0.01], [0.1, 0.23, 0.32]);

  for (const sign of [-1, 1]) {
    addEllipsoid(skin, [sign * 0.39, 6.29, 0], [0.09, 0.15, 0.1]);
    addEllipsoid(eyeWhite, [sign * 0.145, 6.34, 0.306], [0.073, 0.044, 0.028]);
    addEllipsoid(eyeDark, [sign * 0.145, 6.34, 0.333], [0.025, 0.034, 0.015]);
    addEllipsoid(skinLight, [sign * 0.79, 5.08, 0], [0.38, 0.37, 0.35], 'shoulders');
    addEllipsoid(skinLight, [sign * 1.02, 4.58, 0.015], [0.28, 0.46, 0.29], 'arms');
    addCylinderBetween(skin, [sign * 0.84, 5.08, 0], [sign * 1.06, 4.43, 0], 0.3, 0.23, 'arms');
    addEllipsoid(skin, [sign * 1.06, 4.4, 0], [0.24, 0.24, 0.24], 'arms');
    addCylinderBetween(skin, [sign * 1.06, 4.38, 0], [sign * 1.02, 3.48, 0.04], 0.22, 0.14, 'arms');
    addEllipsoid(skinLight, [sign * 1.02, 3.42, 0.05], [0.15, 0.2, 0.14], 'arms');
    addEllipsoid(skin, [sign * 1.01, 3.18, 0.06], [0.16, 0.23, 0.12], 'arms');

    addEllipsoid(skinLight, [sign * 0.29, 2.45, 0], [0.34, 0.88, 0.32], 'legs');
    addEllipsoid(skin, [sign * 0.29, 1.62, 0.015], [0.23, 0.26, 0.24], 'legs');
    addCylinderBetween(skin, [sign * 0.29, 1.57, 0], [sign * 0.32, 0.42, 0.01], 0.21, 0.13, 'legs');
    addEllipsoid(skinLight, [sign * 0.32, 0.9, 0], [0.2, 0.47, 0.23], 'legs');
    addEllipsoid(shoeMaterial, [sign * 0.32, 0.2, 0.14], [0.2, 0.13, 0.38], 'legs');
    addEllipsoid(white, [sign * 0.32, 0.1, 0.16], [0.205, 0.055, 0.38], 'legs');
  }

  const upperShirtMaterial = shirt;
  const shirtUpper = addMesh(createLoftGeometry([
    { y: 4.22, width: 0.64, depth: 0.375 },
    { y: 4.48, width: 0.75, depth: 0.39 },
    { y: 4.84, width: 0.84, depth: 0.39 },
    { y: 5.12, width: 0.88, depth: 0.36 },
    { y: 5.33, width: 0.69, depth: 0.31 },
  ]), upperShirtMaterial, [0, 0, 0], 'chest');
  shirtUpper.material.side = THREE.DoubleSide;
  const shirtLower = addMesh(createLoftGeometry([
    { y: 3.76, width: 0.54, depth: 0.35 },
    { y: 4.02, width: 0.58, depth: 0.36 },
    { y: 4.24, width: 0.64, depth: 0.375 },
  ]), shirt, [0, 0, 0], 'core');
  shirtLower.material.side = THREE.DoubleSide;

  if (outfit !== 'tank-shorts') {
    for (const sign of [-1, 1]) {
      const sleeve = addCylinderBetween(shirt, [sign * 0.8, 5.02, 0], [sign * 0.94, 4.68, 0], 0.34, 0.29, 'shoulders');
      sleeve.material.side = THREE.DoubleSide;
    }
  } else {
    for (const sign of [-1, 1]) {
      addCylinderBetween(shirt, [sign * 0.28, 5.35, 0], [sign * 0.38, 4.98, 0.02], 0.12, 0.12, 'chest');
    }
  }

  const shortsMesh = addMesh(createLoftGeometry([
    { y: 2.55, width: 0.55, depth: 0.34 },
    { y: 2.84, width: 0.57, depth: 0.36 },
    { y: 3.15, width: 0.56, depth: 0.36 },
    { y: 3.43, width: 0.51, depth: 0.32 },
  ]), shorts, [0, 0, 0], 'legs');
  shortsMesh.material.side = THREE.DoubleSide;
  for (const sign of [-1, 1]) {
    const shortsLeg = addCylinderBetween(shorts, [sign * 0.29, 3.1, 0], [sign * 0.3, 2.57, 0], 0.33, 0.3, 'legs');
    shortsLeg.material.side = THREE.DoubleSide;
  }

  addEllipsoid(skinLight, [0, 6.22, 0.325], [0.06, 0.1, 0.075]);
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 48),
    new THREE.MeshBasicMaterial({ color: '#101112', transparent: true, opacity: 0.42 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0.035, 0);
  model.add(ground);
  return model;
}

function HumanModel3D({
  selected,
  onSelect,
  outfit,
  selectable = true,
  animationExercise = '',
  animationProgress = 0,
  animationPlaying = false,
}) {
  const containerRef = useRef(null);
  const modelRef = useRef(null);
  const controlsRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  const animationRef = useRef({ animationExercise, animationProgress, animationPlaying });
  const [renderError, setRenderError] = useState('');
  onSelectRef.current = onSelect;
  animationRef.current = { animationExercise, animationProgress, animationPlaying };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (error) {
      console.error('Unable to initialize the 3D workout model.', error);
      setRenderError('Mô hình 3D không thể khởi tạo trên trình duyệt này.');
      return undefined;
    }

    setRenderError('');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.className = 'human-3d-canvas';
    renderer.domElement.setAttribute('aria-label', 'Mô hình 3D chàng trai tập luyện. Kéo để xoay.');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(4.5, 4.5, 10.5);
    const hemiLight = new THREE.HemisphereLight(0xffead5, 0x38313a, 2.1);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xffe6ca, 3.4);
    keyLight.position.set(-4, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xc8dcff, 1.4);
    fillLight.position.set(5, 4, 4);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xffc477, 2.2);
    rimLight.position.set(1, 6, -5);
    scene.add(rimLight);

    const model = createModel(outfit);
    model.traverse((object) => {
      if (!object.isMesh || !['arms', 'shoulders', 'legs'].includes(object.userData.muscleGroup)) return;
      object.userData.demoBaseRotation = object.rotation.clone();
      object.userData.demoSide = object.position.x < 0 ? -1 : 1;
    });
    scene.add(model);
    modelRef.current = model;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 3.35, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.enablePan = false;
    controls.minDistance = 7.5;
    controls.maxDistance = 15;
    controls.minPolarAngle = 0.55;
    controls.maxPolarAngle = Math.PI - 0.55;
    controls.rotateSpeed = 0.72;
    controlsRef.current = controls;

    const resizeObserver = new ResizeObserver(() => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    const renderFrame = () => {
      const animation = animationRef.current;
      const exerciseName = animation.animationExercise.toLowerCase();
      const cycle = Math.sin(animation.animationProgress * Math.PI);
      const movement = animation.animationPlaying ? cycle : 0;
      const isLegExercise = /squat|lunge|nhón gót|bước lên|đứng lên/.test(exerciseName);
      const isCoreExercise = /plank|gập bụng|dead bug|nâng gối|nâng chân/.test(exerciseName);
      model.position.y = isLegExercise ? Math.max(0, -movement) * 0.16 : Math.max(0, movement) * 0.045;
      model.rotation.z = isCoreExercise ? movement * 0.045 : 0;
      model.traverse((object) => {
        if (!object.isMesh || !object.userData.demoBaseRotation) return;
        object.rotation.copy(object.userData.demoBaseRotation);
        if (!animation.animationPlaying) return;
        const group = object.userData.muscleGroup;
        const side = object.userData.demoSide;
        const armMovement = isLegExercise ? 0.12 : isCoreExercise ? 0.08 : 0.3;
        const legMovement = isLegExercise ? 0.2 : 0.035;
        object.rotation.z += side * movement * (group === 'legs' ? legMovement : armMovement);
      });
      controls.update();
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };
    renderFrame();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerStart = null;
    function handlePointerDown(event) {
      pointerStart = { x: event.clientX, y: event.clientY };
    }
    function handlePointerUp(event) {
      if (!selectable || !pointerStart) return;
      const distance = Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y);
      pointerStart = null;
      if (distance > 6) return;
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(model.children, false).find((intersection) => intersection.object.userData.muscleGroup);
      if (!hit) return;
      let group = hit.object.userData.muscleGroup;
      const localPoint = model.worldToLocal(hit.point.clone());
      if (group === 'chest' && localPoint.z < -0.02) group = 'back';
      onSelectRef.current(group);
    }
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      controlsRef.current = null;
      modelRef.current = null;
      model.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [outfit, selectable]);

  useEffect(() => {
    const model = modelRef.current;
    if (!model) return;
    const highlightColor = new THREE.Color('#ff1616');
    model.traverse((object) => {
      if (!object.isMesh || !object.userData.muscleGroup || !object.material.emissive) return;
      object.material.color.copy(object.userData.baseColor);
      object.material.emissive.copy(object.userData.baseEmissive);
      object.material.emissiveIntensity = 0;
      const visibleGroup = selected === 'back' && object.userData.muscleGroup === 'chest' ? 'back' : object.userData.muscleGroup;
      if (visibleGroup === selected) {
        object.material.color.lerp(highlightColor, 0.72);
        object.material.emissive.set('#ff1616');
        object.material.emissiveIntensity = 0.9;
      }
    });
  }, [selected, outfit]);

  function rotateModel(direction) {
    if (!controlsRef.current) return;
    controlsRef.current.rotateLeft(direction * Math.PI / 5);
    controlsRef.current.update();
  }

  return <div className={`human-3d-view ${selectable ? '' : 'preview'}`}>
    <div className="human-3d-stage" ref={containerRef}>
      {renderError && <div className="human-3d-error" role="status">{renderError}</div>}
    </div>
    {selectable && <div className="human-3d-controls">
      <button type="button" onClick={() => rotateModel(1)} aria-label="Xoay mô hình sang trái" title="Xoay sang trái"><RotateCcw size={14} /></button>
      <button type="button" onClick={() => rotateModel(-1)} aria-label="Xoay mô hình sang phải" title="Xoay sang phải"><RotateCw size={14} /></button>
    </div>}
  </div>;
}

export default HumanModel3D;
