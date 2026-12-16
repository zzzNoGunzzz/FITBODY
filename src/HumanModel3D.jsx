import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RotateCcw, RotateCw } from 'lucide-react';
import { getExerciseMotionProfile, getMovementProgress } from './exerciseMotionProfiles.js';

const CHARACTER_BODY_OFFSET = 3.305;
const CHARACTER_CAPSULE_HALF_HEIGHT = 2.05;
const CHARACTER_CAPSULE_RADIUS = 0.48;
const CHARACTER_GROUND_CLEARANCE = 0.015;
const reportedPoseChecks = new Set();
let rapierInitialization;

async function loadRapier() {
  const { default: RAPIER } = await import('@dimforge/rapier3d-compat');
  if (!rapierInitialization) {
    rapierInitialization = RAPIER.init()
      .then(() => RAPIER)
      .catch((error) => {
        rapierInitialization = null;
        throw error;
      });
  }
  return rapierInitialization;
}

function addSceneBox(parent, material, position, size) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function createGymEnvironment(scene) {
  const environment = new THREE.Group();
  const floorMaterial = new THREE.MeshStandardMaterial({ color: '#24232a', roughness: 0.76, metalness: 0.08 });
  const wallMaterial = new THREE.MeshStandardMaterial({ color: '#292a34', roughness: 0.92 });
  const panelMaterial = new THREE.MeshStandardMaterial({ color: '#1d1e27', roughness: 0.78 });
  const windowMaterial = new THREE.MeshBasicMaterial({ color: '#f0b28f', transparent: true, opacity: 0.2 });
  const skyMaterial = new THREE.MeshBasicMaterial({ color: '#c98269' });
  const trimMaterial = new THREE.MeshStandardMaterial({ color: '#b9845f', roughness: 0.48, metalness: 0.12 });
  const skylineMaterial = new THREE.MeshStandardMaterial({ color: '#343441', roughness: 0.9 });
  const windowGlowMaterial = new THREE.MeshBasicMaterial({ color: '#f2b079' });

  addSceneBox(environment, floorMaterial, [0, -0.09, 0], [64, 0.18, 60]);
  addSceneBox(environment, skyMaterial, [0, 7.7, -22], [80, 20, 0.1]);
  const sunset = new THREE.Mesh(
    new THREE.CircleGeometry(1.45, 48),
    new THREE.MeshBasicMaterial({ color: '#ffd0a1' }),
  );
  sunset.position.set(10.2, 8.75, -21.85);
  environment.add(sunset);
  [
    [-15, 5.7, 3.5, 1.8],
    [-10.5, 6.05, 2.8, 2.5],
    [-6.5, 5.45, 2.3, 1.25],
    [-2.7, 6.0, 3.1, 2.4],
    [2.4, 5.45, 2.4, 1.3],
    [6.2, 5.85, 2.7, 2.1],
    [13.5, 5.65, 3.7, 1.7],
  ].forEach(([x, y, width, height]) => {
    addSceneBox(environment, skylineMaterial, [x, y, -21.65], [width, height, 0.24]);
  });
  [
    [-10.5, 6.4], [-10.5, 5.9], [-2.7, 6.65], [-2.7, 6.1],
    [6.2, 6.25], [13.5, 5.9],
  ].forEach(([x, y]) => {
    addSceneBox(environment, windowGlowMaterial, [x, y, -21.48], [0.16, 0.1, 0.025]);
  });
  addSceneBox(environment, wallMaterial, [-19.5, 6, -18], [3, 12, 0.24]);
  addSceneBox(environment, wallMaterial, [19.5, 6, -18], [3, 12, 0.24]);
  addSceneBox(environment, wallMaterial, [0, 11.3, -18], [36, 1.4, 0.24]);
  addSceneBox(environment, wallMaterial, [-21, 6, 0], [0.24, 12, 36]);
  addSceneBox(environment, wallMaterial, [21, 6, 0], [0.24, 12, 36]);
  addSceneBox(environment, panelMaterial, [0, 2.4, -17.82], [42, 4.8, 0.12]);
  addSceneBox(environment, windowMaterial, [0, 7.7, -17.72], [34, 5.7, 0.05]);
  addSceneBox(environment, trimMaterial, [-17, 7.7, -17.67], [0.08, 5.9, 0.08]);
  addSceneBox(environment, trimMaterial, [17, 7.7, -17.67], [0.08, 5.9, 0.08]);
  addSceneBox(environment, trimMaterial, [0, 4.82, -17.67], [34, 0.08, 0.08]);
  addSceneBox(environment, trimMaterial, [0, 10.58, -17.67], [34, 0.08, 0.08]);
  for (const x of [-11.3, 0, 11.3]) {
    addSceneBox(environment, trimMaterial, [x, 7.7, -17.65], [0.07, 5.7, 0.08]);
  }

  const grid = new THREE.GridHelper(48, 48, '#716357', '#403b40');
  grid.position.y = 0.006;
  grid.material.transparent = true;
  grid.material.opacity = 0.2;
  environment.add(grid);

  const bench = new THREE.Group();
  addSceneBox(bench, panelMaterial, [6.8, 0.67, -5], [2, 0.16, 0.72]);
  addSceneBox(bench, panelMaterial, [6.05, 0.34, -5], [0.14, 0.62, 0.56]);
  addSceneBox(bench, panelMaterial, [7.55, 0.34, -5], [0.14, 0.62, 0.56]);
  environment.add(bench);

  scene.add(environment);
  return environment;
}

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

const EMPTY_MUSCLE_GROUPS = [];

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

function createWorkoutRig(outfit, gender = 'male') {
  const isFemaleAvatar = gender === 'female';
  const root = new THREE.Group();
  root.name = 'FITBODY-human-rig';
  root.userData.massKg = 78;
  root.userData.centerOfMassHeight = 1.05;
  root.userData.physicalMotion = {
    value: 0,
    velocity: 0,
  };
  const skin = new THREE.MeshStandardMaterial({ color: '#bd8064', roughness: 0.68, metalness: 0 });
  const skinLight = new THREE.MeshStandardMaterial({ color: '#d39a78', roughness: 0.56 });
  const shirt = new THREE.MeshStandardMaterial({
    color: outfit === 'tank-shorts' ? '#283747' : outfit === 'sport-joggers' ? '#4d806a' : '#f5f6f7',
    roughness: 0.82,
    side: THREE.DoubleSide,
  });
  const shorts = new THREE.MeshStandardMaterial({
    color: outfit === 'sport-joggers' ? '#33443d' : '#f5f6f7',
    roughness: 0.82,
    side: THREE.DoubleSide,
  });
  const trim = new THREE.MeshStandardMaterial({
    color: outfit === 'sport-joggers' ? '#d9b36b' : outfit === 'tank-shorts' ? '#d98e67' : '#4fb8b1',
    roughness: 0.46,
    metalness: 0.12,
  });
  const shoe = new THREE.MeshStandardMaterial({ color: '#28313a', roughness: 0.58 });
  const shoeSole = new THREE.MeshStandardMaterial({ color: '#deded8', roughness: 0.82 });
  const dark = new THREE.MeshStandardMaterial({ color: '#30231d', roughness: 0.7 });

  function addEllipsoid(parent, material, position, scale, muscleGroup, skipMuscleHighlight = false) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), material.clone());
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (muscleGroup) {
      mesh.userData.muscleGroup = muscleGroup;
      mesh.userData.baseColor = mesh.material.color.clone();
      mesh.userData.baseEmissive = mesh.material.emissive.clone();
    }
    if (skipMuscleHighlight) mesh.userData.skipMuscleHighlight = true;
    parent.add(mesh);
    return mesh;
  }

  function addLimb(parent, start, end, radius, material, muscleGroup, skipMuscleHighlight = false) {
    const from = new THREE.Vector3(...start);
    const to = new THREE.Vector3(...end);
    const direction = new THREE.Vector3().subVectors(to, from);
    const length = Math.max(0.01, direction.length());
    const mesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(radius * 0.86, Math.max(0.01, length - radius * 1.72), 8, 20),
      material.clone(),
    );
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (muscleGroup) {
      mesh.userData.muscleGroup = muscleGroup;
      mesh.userData.baseColor = mesh.material.color.clone();
      mesh.userData.baseEmissive = mesh.material.emissive.clone();
    }
    if (skipMuscleHighlight) mesh.userData.skipMuscleHighlight = true;
    parent.add(mesh);
    return mesh;
  }

  function addGarment(parent, rings, material, muscleGroup) {
    const mesh = new THREE.Mesh(createLoftGeometry(rings, 48), material.clone());
    mesh.material.side = THREE.DoubleSide;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.muscleGroup = muscleGroup;
    mesh.userData.skipMuscleHighlight = true;
    mesh.userData.baseColor = mesh.material.color.clone();
    mesh.userData.baseEmissive = mesh.material.emissive.clone();
    parent.add(mesh);
    return mesh;
  }

  function addSeam(parent, points, radius = 0.018) {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    const seam = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, radius, 8, false), trim.clone());
    seam.castShadow = true;
    seam.receiveShadow = true;
    parent.add(seam);
    return seam;
  }

  const pelvis = new THREE.Group();
  pelvis.position.set(0, 3.05, 0);
  root.add(pelvis);
  addEllipsoid(pelvis, skin, [0, 0, 0], [isFemaleAvatar ? 0.45 : 0.42, 0.31, 0.29], 'legs', true);
  addGarment(pelvis, [
    { y: -0.36, width: 0.32, depth: 0.27 },
    { y: -0.22, width: 0.4, depth: 0.31 },
    { y: 0.02, width: isFemaleAvatar ? 0.47 : 0.44, depth: 0.33 },
    { y: 0.28, width: isFemaleAvatar ? 0.44 : 0.41, depth: 0.3 },
  ], shorts, 'legs');

  const torso = new THREE.Group();
  torso.position.y = 0.12;
  pelvis.add(torso);
  addEllipsoid(torso, skin, [0, 0.9, 0], [isFemaleAvatar ? 0.54 : 0.57, 0.99, 0.34], 'chest', true);
  addEllipsoid(torso, skin, [0, 0.1, 0], [isFemaleAvatar ? 0.41 : 0.43, 0.3, 0.31], 'core', true);
  addGarment(torso, [
    { y: 0.02, width: isFemaleAvatar ? 0.42 : 0.44, depth: 0.3 },
    { y: 0.28, width: isFemaleAvatar ? 0.44 : 0.46, depth: 0.32 },
    { y: 0.56, width: isFemaleAvatar ? 0.47 : 0.49, depth: 0.33 },
    { y: 0.78, width: isFemaleAvatar ? 0.53 : 0.55, depth: 0.34 },
  ], shirt, 'core');
  addGarment(torso, [
    { y: 0.72, width: isFemaleAvatar ? 0.52 : 0.54, depth: 0.33 },
    { y: 0.98, width: isFemaleAvatar ? 0.55 : 0.58, depth: 0.35 },
    { y: 1.24, width: isFemaleAvatar ? 0.57 : 0.6, depth: 0.35 },
    { y: 1.47, width: isFemaleAvatar ? 0.52 : 0.56, depth: 0.32 },
    { y: 1.62, width: isFemaleAvatar ? 0.43 : 0.46, depth: 0.27 },
  ], shirt, 'chest');
  addSeam(torso, [
    [-0.23, 1.56, 0.18],
    [-0.17, 1.43, 0.27],
    [0, 1.37, 0.34],
    [0.17, 1.43, 0.27],
    [0.23, 1.56, 0.18],
  ], 0.018);
  for (const sign of [-1, 1]) {
    addEllipsoid(torso, trim, [sign * 0.285, 1.2, 0.294], [0.035, 0.025, 0.012], 'chest', true);
    addEllipsoid(torso, trim, [sign * 0.285, 1.14, 0.298], [0.035, 0.012, 0.012], 'chest', true);
  }
  const neck = new THREE.Group();
  neck.position.y = 1.65;
  torso.add(neck);
  addLimb(neck, [0, 0, 0], [0, 0.3, 0], 0.16, skinLight);
  addEllipsoid(neck, skinLight, [0, 0.57, 0], [0.34, 0.42, 0.3]);
  addEllipsoid(neck, dark, [0, 0.83, -0.02], [0.35, isFemaleAvatar ? 0.22 : 0.18, 0.31]);
  if (isFemaleAvatar) {
    addEllipsoid(neck, dark, [0, 0.36, -0.18], [0.35, 0.49, 0.18]);
    for (const side of [-1, 1]) {
      addEllipsoid(neck, dark, [side * 0.33, 0.32, 0.18], [0.12, 0.6, 0.14]);
    }
  } else {
    for (const side of [-1, 1]) {
      addEllipsoid(neck, dark, [side * 0.3, 0.64, -0.015], [0.09, 0.22, 0.25]);
    }
  }
  addEllipsoid(neck, skin, [0, 0.49, 0.18], [0.29, 0.27, 0.23]);
  const eyeWhite = new THREE.MeshStandardMaterial({ color: '#f5eee4', roughness: 0.4 });
  const eyeDark = new THREE.MeshStandardMaterial({ color: '#30231d', roughness: 0.35 });
  const lipMaterial = new THREE.MeshStandardMaterial({ color: isFemaleAvatar ? '#965f68' : '#80584f', roughness: 0.58 });
  addEllipsoid(neck, skinLight, [0, 0.5, 0.445], [0.052, 0.072, 0.066]);
  addEllipsoid(neck, lipMaterial, [0, 0.36, 0.39], [0.075, 0.018, 0.016]);
  for (const side of [-1, 1]) {
    addEllipsoid(neck, skinLight, [side * 0.34, 0.57, 0], [0.08, 0.13, 0.08]);
    addEllipsoid(neck, eyeWhite, [side * 0.12, 0.61, 0.37], [0.048, 0.03, 0.022]);
    addEllipsoid(neck, eyeDark, [side * 0.12, 0.61, 0.392], [0.018, 0.022, 0.012]);
    const eyebrow = addEllipsoid(neck, dark, [side * 0.12, 0.7, 0.32], [0.075, 0.018, 0.025]);
    eyebrow.rotation.z = side * -0.08;
  }

  const arms = [];
  const legs = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * (isFemaleAvatar ? 0.51 : 0.55), 1.55, 0);
    torso.add(shoulder);
    addEllipsoid(shoulder, skinLight, [side * 0.13, -0.25, 0], [isFemaleAvatar ? 0.2 : 0.22, 0.39, 0.22], 'shoulders');
    if (outfit !== 'tank-shorts') {
      addLimb(shoulder, [0, 0, 0], [side * 0.13, -0.44, 0], 0.19, shirt, 'shoulders', true);
    }
    addLimb(shoulder, [0, 0, 0], [side * 0.18, -0.64, 0], isFemaleAvatar ? 0.15 : 0.17, skin, 'arms');
    const elbow = new THREE.Group();
    elbow.position.set(side * 0.18, -0.64, 0);
    shoulder.add(elbow);
    addEllipsoid(elbow, skin, [0, 0, 0], [isFemaleAvatar ? 0.15 : 0.17, 0.18, 0.17], 'arms');
    addLimb(elbow, [0, 0, 0], [side * 0.208, -0.74, 0], isFemaleAvatar ? 0.12 : 0.13, skin, 'arms');
    const wrist = new THREE.Group();
    wrist.position.set(side * 0.208, -0.74, 0);
    elbow.add(wrist);
    addEllipsoid(wrist, skinLight, [0, 0, 0], [0.12, 0.12, 0.12], 'arms');
    addEllipsoid(wrist, skin, [0, -0.15, 0.02], [0.17, 0.16, 0.085], 'arms');
    const fingers = [];
    const fingerLengths = [0.2, 0.24, 0.22, 0.17];
    const fingerRadii = [0.027, 0.03, 0.028, 0.023];
    for (let fingerIndex = 0; fingerIndex < fingerLengths.length; fingerIndex += 1) {
      const rootJoint = new THREE.Group();
      rootJoint.position.set((fingerIndex - 1.5) * 0.075, -0.25, 0.025);
      wrist.add(rootJoint);
      const proximalLength = fingerLengths[fingerIndex] * 0.44;
      const middleLength = fingerLengths[fingerIndex] * 0.32;
      const distalLength = fingerLengths[fingerIndex] * 0.24;
      const radius = fingerRadii[fingerIndex];
      addLimb(rootJoint, [0, 0, 0], [0, -proximalLength, 0], radius, skinLight, 'arms');
      const middleJoint = new THREE.Group();
      middleJoint.position.y = -proximalLength;
      rootJoint.add(middleJoint);
      addEllipsoid(middleJoint, skin, [0, 0, 0], [radius, radius, radius], 'arms');
      addLimb(middleJoint, [0, 0, 0], [0, -middleLength, 0], radius * 0.82, skinLight, 'arms');
      const distalJoint = new THREE.Group();
      distalJoint.position.y = -middleLength;
      middleJoint.add(distalJoint);
      addEllipsoid(distalJoint, skin, [0, 0, 0], [radius * 0.78, radius * 0.78, radius * 0.78], 'arms');
      addLimb(distalJoint, [0, 0, 0], [0, -distalLength, 0], radius * 0.68, skinLight, 'arms');
      fingers.push({ joints: [rootJoint, middleJoint, distalJoint], index: fingerIndex, isThumb: false });
    }
    const thumbRoot = new THREE.Group();
    thumbRoot.position.set(side * 0.145, -0.12, 0.02);
    thumbRoot.rotation.z = side * -0.55;
    wrist.add(thumbRoot);
    addLimb(thumbRoot, [0, 0, 0], [0, -0.1, 0], 0.035, skinLight, 'arms');
    const thumbTip = new THREE.Group();
    thumbTip.position.y = -0.1;
    thumbRoot.add(thumbTip);
    addEllipsoid(thumbTip, skin, [0, 0, 0], [0.03, 0.03, 0.03], 'arms');
    addLimb(thumbTip, [0, 0, 0], [0, -0.085, 0], 0.027, skinLight, 'arms');
    fingers.push({ joints: [thumbRoot, thumbTip], index: 4, isThumb: true, neutralZ: side * -0.55 });
    arms.push({ side, shoulder, elbow, wrist, fingers });

    const hip = new THREE.Group();
    hip.position.set(side * (isFemaleAvatar ? 0.27 : 0.25), -0.12, 0);
    pelvis.add(hip);
    addEllipsoid(hip, skinLight, [0, -0.5, 0], [isFemaleAvatar ? 0.26 : 0.25, 0.62, 0.25], 'legs', outfit === 'sport-joggers');
    if (outfit === 'sport-joggers') {
      addEllipsoid(hip, shorts, [0, -0.5, 0], [isFemaleAvatar ? 0.275 : 0.265, 0.635, 0.265], 'legs', true);
    }
    addLimb(hip, [0, -0.12, 0], [0, -1.02, 0], isFemaleAvatar ? 0.19 : 0.2, skin, 'legs', outfit === 'sport-joggers');
    const knee = new THREE.Group();
    knee.position.y = -1.04;
    hip.add(knee);
    addEllipsoid(knee, skin, [0, 0, 0], [0.18, 0.2, 0.19], 'legs', outfit === 'sport-joggers');
    addEllipsoid(knee, skinLight, [0, -0.48, 0], [0.17, 0.55, 0.18], 'legs', outfit === 'sport-joggers');
    if (outfit === 'sport-joggers') {
      addEllipsoid(knee, shorts, [0, -0.47, 0], [0.19, 0.56, 0.195], 'legs', true);
    }
    addLimb(knee, [0, 0, 0], [0, -0.88, 0], 0.15, skin, 'legs', outfit === 'sport-joggers');
    const ankle = new THREE.Group();
    ankle.position.y = -0.91;
    knee.add(ankle);
    const foot = new THREE.Group();
    foot.position.set(0, -0.08, 0.02);
    ankle.add(foot);
    addEllipsoid(foot, skinLight, [0, 0, 0.14], [0.17, 0.13, 0.29], 'legs');
    addEllipsoid(foot, shoeSole, [0, -0.115, 0.16], [0.205, 0.045, 0.37], 'legs', true);
    addEllipsoid(foot, shoe, [0, -0.045, 0.16], [0.19, 0.12, 0.34], 'legs', true);
    for (let laceIndex = 0; laceIndex < 3; laceIndex += 1) {
      addEllipsoid(foot, trim, [0, 0.066, 0.09 + laceIndex * 0.065], [0.075, 0.009, 0.012], 'legs', true);
    }
    const toes = [];
    for (let toeIndex = 0; toeIndex < 5; toeIndex += 1) {
      const toeRoot = new THREE.Group();
      toeRoot.position.set((toeIndex - 2) * 0.058, -0.005, 0.34);
      foot.add(toeRoot);
      const isBigToe = side < 0 ? toeIndex === 4 : toeIndex === 0;
      const proximalLength = isBigToe ? 0.105 : 0.073 + (2 - Math.abs(toeIndex - 2)) * 0.008;
      const distalLength = isBigToe ? 0.065 : 0.048;
      const toeRadius = isBigToe ? 0.035 : 0.025;
      addLimb(toeRoot, [0, 0, 0], [0, 0, proximalLength], toeRadius, skinLight, 'legs');
      const toeJoint = new THREE.Group();
      toeJoint.position.z = proximalLength;
      toeRoot.add(toeJoint);
      addEllipsoid(toeJoint, skin, [0, 0, 0], [toeRadius, toeRadius, toeRadius], 'legs');
      addLimb(toeJoint, [0, 0, 0], [0, 0, distalLength], toeRadius * 0.78, skinLight, 'legs');
      toes.push({ root: toeRoot, joint: toeJoint, index: toeIndex, isBigToe });
    }
    legs.push({ side, hip, knee, ankle, foot, toes });
  }

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.MeshBasicMaterial({ color: '#101112', transparent: true, opacity: 0.42 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.025, 0);
  floor.scale.set(1.05, 0.62, 1);
  root.add(floor);
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 6.8),
    new THREE.MeshStandardMaterial({ color: '#77746d', roughness: 0.95, transparent: true, opacity: 0.32 }),
  );
  wall.position.set(0, 3.4, 1.25);
  wall.visible = false;
  return { root, pelvis, torso, neck, arms, legs, floor, wall };
}

function getRigBottom(rig) {
  const bounds = new THREE.Box3();
  const meshBounds = new THREE.Box3();
  rig.root.updateMatrixWorld(true);
  rig.root.traverse((object) => {
    if (!object.isMesh || !object.visible || object === rig.floor || object === rig.wall) return;
    meshBounds.setFromObject(object);
    bounds.union(meshBounds);
  });
  return bounds.isEmpty() ? null : bounds.min.y;
}

function alignRigWithFloor(rig) {
  const bottom = getRigBottom(rig);
  if (bottom === null) return;
  const correction = CHARACTER_GROUND_CLEARANCE - bottom;
  rig.root.position.y += correction;
  rig.root.updateMatrixWorld(true);
}

function getElbowRotationForFlexion(arm, targetFlexionDegrees) {
  const horizontalProduct = Math.abs(arm.elbow.position.x * arm.wrist.position.x);
  const verticalProduct = Math.abs(arm.elbow.position.y * arm.wrist.position.y);
  const segmentProduct = Math.hypot(arm.elbow.position.x, arm.elbow.position.y)
    * Math.hypot(arm.wrist.position.x, arm.wrist.position.y);
  const targetCosine = Math.cos(THREE.MathUtils.degToRad(targetFlexionDegrees));
  const rotationCosine = THREE.MathUtils.clamp(
    (segmentProduct * targetCosine - horizontalProduct) / verticalProduct,
    -1,
    1,
  );
  return Math.acos(rotationCosine);
}

function keepRigAboveFloor(rig) {
  const bottom = getRigBottom(rig);
  if (bottom === null || bottom >= CHARACTER_GROUND_CLEARANCE) return 0;
  const correction = CHARACTER_GROUND_CLEARANCE - bottom;
  rig.root.position.y += correction;
  rig.root.updateMatrixWorld(true);
  return correction;
}

function alignWorkoutSupport(rig, supportObjects) {
  if (!supportObjects?.length) {
    alignRigWithFloor(rig);
    return;
  }
  rig.root.updateMatrixWorld(true);
  const worldPosition = new THREE.Vector3();
  let lowestSupport = Number.POSITIVE_INFINITY;
  for (const object of supportObjects) {
    object.getWorldPosition(worldPosition);
    lowestSupport = Math.min(lowestSupport, worldPosition.y);
  }
  if (!Number.isFinite(lowestSupport)) {
    alignRigWithFloor(rig);
    return;
  }
  const correction = CHARACTER_GROUND_CLEARANCE - lowestSupport;
  if (Math.abs(correction) > 0.0001) {
    rig.root.position.y += correction;
    rig.root.updateMatrixWorld(true);
  }
}

function animateWorkoutRig(rig, animation, camera, controls) {
  const exercise = animation.animationExercise || '';
  const animationConfig = animation.animationConfig || {};
  const motion = animationConfig.motion || getExerciseMotionProfile(exercise).motion;
  const phase = ((animation.animationPhase % 1) + 1) % 1;
  const targetMovement = animation.animationEnabled
    ? animation.animationHold ? 1 : getMovementProgress(phase, animationConfig.cycle?.eccentricFraction)
    : 0;
  const rootUserData = rig.root.userData ??= {};
  const physicalMotion = rootUserData.physicalMotion ??= {
    value: 0,
    velocity: 0,
  };
  const deltaSeconds = THREE.MathUtils.clamp(Number(animation.animationDelta || 0), 0, 0.05);
  if (deltaSeconds > 0) {
    const stiffness = 96;
    const damping = 15.5;
    const acceleration = (targetMovement - physicalMotion.value) * stiffness
      - physicalMotion.velocity * damping;
    physicalMotion.velocity += acceleration * deltaSeconds;
    physicalMotion.value += physicalMotion.velocity * deltaSeconds;
  } else {
    physicalMotion.value = targetMovement;
    physicalMotion.velocity = 0;
  }
  physicalMotion.value = THREE.MathUtils.clamp(physicalMotion.value, 0, 1);
  const movement = physicalMotion.value;
  const movementVelocity = THREE.MathUtils.clamp(physicalMotion.velocity, -1.8, 1.8);
  const alternating = Math.floor(animation.animationProgress) % 2 === 0 ? 0 : 1;
  const leftRight = (index) => (index === alternating ? 1 : 0);
  const lying = motion === 'pushup' || motion === 'plank' || motion === 'side-plank' || motion === 'pike' || motion === 'supine-core' || motion === 'supine-legs' || motion === 'supine-upper' || motion === 'side-lying' || motion === 'quadruped' || motion === 'prone';
  const isSupine = motion === 'supine-core' || motion === 'supine-legs' || motion === 'supine-upper';
  const isProne = motion === 'pushup' || motion === 'plank' || motion === 'pike' || motion === 'prone' || motion === 'quadruped';

  rig.root.position.set(lying ? -3.05 : 0, lying ? 0.55 : 0, 0);
  rig.root.quaternion.identity();
  if (lying) {
    if (isSupine) {
      rig.root.rotation.set(-Math.PI / 2, 0, 0);
    } else if (motion === 'side-lying' || motion === 'side-plank') {
      rig.root.rotation.set(0, 0, motion === 'side-lying' ? -Math.PI / 2 : Math.PI / 2);
    } else {
      rig.root.rotation.set(Math.PI / 2, 0, 0);
    }
  } else if (motion === 'wall-pushup' && animationConfig.angles?.bodyFloorDegrees) {
    const lean = THREE.MathUtils.degToRad(90 - animationConfig.angles.bodyFloorDegrees);
    rig.root.quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), lean);
  }
  rig.floor.visible = !animation.animationEnabled && !lying;
  rig.wall.visible = motion === 'wall-pushup' || /wall angel|trượt.*tường|trượt tường/.test(exercise);
  rig.pelvis.position.set(0, 3.05, 0);
  rig.pelvis.rotation.set(0, 0, 0);
  rig.torso.rotation.set(0, 0, 0);
  rig.neck.rotation.set(0, 0, 0);
  rig.arms.forEach(({ shoulder, elbow, wrist, fingers }) => {
    shoulder.rotation.set(0, 0, 0);
    elbow.rotation.set(0, 0, 0);
    wrist.rotation.set(0, 0, 0);
    fingers.forEach(({ joints, neutralZ }) => {
      joints.forEach((joint) => joint.rotation.set(0, 0, 0));
      joints[0].rotation.z = neutralZ || 0;
    });
  });
  rig.legs.forEach(({ hip, knee, ankle, toes }) => {
    hip.rotation.set(0, 0, 0);
    knee.rotation.set(0, 0, 0);
    ankle.rotation.set(0, 0, 0);
    toes.forEach(({ root: toeRoot, joint }) => {
      toeRoot.rotation.set(0, 0, 0);
      joint.rotation.set(0, 0, 0);
    });
  });

  const isGripExercise = /curl|cuốn|kéo|nắm|chai nước|tạ/.test(exercise);
  rig.arms.forEach(({ fingers }) => {
    fingers.forEach(({ joints, index, isThumb, neutralZ }) => {
      const baseFlex = isGripExercise ? 0.3 : isThumb ? 0.13 : 0.06;
      const flex = baseFlex + movement * (isGripExercise ? 0.16 : 0.05);
      joints.forEach((joint, jointIndex) => {
        joint.rotation.x = flex * (jointIndex === 0 ? 1 : jointIndex === 1 ? 0.78 : 0.62);
      });
      if (!isThumb) joints[0].rotation.z = (neutralZ || 0) + (index - 1.5) * 0.025;
    });
  });
  const forefootSupport = motion === 'pushup' || motion === 'plank' || motion === 'pike' || motion === 'prone';
  rig.legs.forEach(({ toes }) => {
    toes.forEach(({ root: toeRoot, joint, index, isBigToe }) => {
      const toeFlex = movement * (forefootSupport ? 0.08 : /nhón gót/.test(exercise) ? 0.24 : 0.12);
      toeRoot.rotation.x = toeFlex;
      toeRoot.rotation.y = (index - 2) * 0.018;
      joint.rotation.x = toeFlex * (isBigToe ? 0.52 : 0.4);
    });
  });

  if (motion === 'wall-pushup') {
    rig.arms.forEach((arm) => {
      const { shoulder, elbow, wrist } = arm;
      shoulder.rotation.x = -0.78;
      shoulder.rotation.z = (shoulder.position.x < 0 ? -1 : 1)
        * THREE.MathUtils.degToRad(animationConfig.angles?.elbowFlareDegrees || 38);
      const topAngle = animationConfig.angles?.elbowTopDegrees || 0;
      const bottomAngle = animationConfig.angles?.elbowBottomDegrees || 82;
      elbow.rotation.x = getElbowRotationForFlexion(arm, topAngle + (bottomAngle - topAngle) * movement);
      wrist.rotation.x = -0.12;
    });
  } else if (motion === 'legs') {
    const amount = /ngồi dựa tường|giữ tĩnh/.test(exercise) ? 0.44 : 0.64;
    rig.pelvis.position.y -= movement * amount;
    rig.torso.rotation.x = 0.12 * movement;
    rig.legs.forEach(({ side, hip, knee }, index) => {
      const active = /lunge|split squat|bước lên/.test(exercise) ? leftRight(index) : 1;
      hip.rotation.x = movement * (0.32 + active * 0.28);
      knee.rotation.x = -movement * (0.48 + active * 0.34);
      if (/nhón gót|đi bộ gót/.test(exercise)) {
        hip.rotation.x = 0;
        rig.pelvis.position.y += movement * 0.16;
        rig.legs[index].ankle.rotation.x = -movement * 0.28;
      }
    });
  } else if (motion === 'hinge') {
    rig.torso.rotation.x = movement * 0.7;
    rig.legs.forEach(({ hip }) => { hip.rotation.x = -movement * 0.16; });
    rig.arms.forEach(({ shoulder, elbow }) => {
      shoulder.rotation.x = -movement * 0.42;
      elbow.rotation.x = -movement * 0.12;
    });
  } else if (motion === 'arms') {
    rig.arms.forEach(({ side, shoulder, elbow, wrist }) => {
      const curl = /curl|cuốn|gập cổ tay|giữ cuốn/.test(exercise);
      const overhead = /qua đầu|trên đầu|nằm với chai/.test(exercise);
      shoulder.rotation.z = side * (overhead ? 2.3 : 0.06);
      elbow.rotation.x = movement * (curl ? 1.05 : -0.92);
      wrist.rotation.y = /zottman/.test(exercise) ? movement * 0.8 : 0;
      wrist.rotation.x = /cổ tay/.test(exercise) ? movement * 0.28 : 0;
      if (/đá tay sau/.test(exercise)) {
        shoulder.rotation.x = 0.72;
        elbow.rotation.x = -movement * 0.85;
      }
    });
  } else if (motion === 'shoulders' || motion === 'back' || motion === 'standing') {
    rig.arms.forEach(({ side, shoulder, elbow, wrist }) => {
      const press = /đẩy vai|kéo qua đầu|wall angel|trượt tay/.test(exercise);
      const frontRaise = /nâng tay trước/.test(exercise);
      const lateralRaise = /nâng tay ngang|chữ t|xòe|reverse snow/.test(exercise);
      const shoulderAngle = press ? 2.1 : frontRaise ? 0.82 : lateralRaise ? 1.0 : 0.45;
      shoulder.rotation.z = side * shoulderAngle * movement;
      shoulder.rotation.x = /dang tay sau|kéo khăn|kéo ba lô|kéo chai nước|ép bả vai/.test(exercise) ? -0.42 : 0;
      elbow.rotation.x = /đẩy vai/.test(exercise) ? -movement * 0.65 : 0;
      wrist.rotation.x = /đẩy vai|nâng tay/.test(exercise) ? -0.08 : 0;
    });
    if (/xoay thân|ép bả vai/.test(exercise)) rig.torso.rotation.y = movement * 0.16;
    if (/gập bụng nghiêng đứng/.test(exercise)) rig.torso.rotation.z = movement * 0.13;
  } else if (motion === 'pushup' || motion === 'plank' || motion === 'side-plank' || motion === 'pike') {
    const push = motion === 'pushup' || /chống đẩy bả vai|plank lên xuống/.test(exercise);
    const elbowTopAngle = THREE.MathUtils.degToRad(animationConfig.angles?.elbowTopDegrees || 0);
    const elbowBottomAngle = THREE.MathUtils.degToRad(animationConfig.angles?.elbowBottomDegrees || 85);
    const elbowFlareAngle = THREE.MathUtils.degToRad(animationConfig.angles?.elbowFlareDegrees || 40);
    rig.arms.forEach((arm) => {
      const { shoulder, elbow, wrist } = arm;
      shoulder.rotation.x = isProne ? -Math.PI / 2 : -1.2;
      if (push) shoulder.rotation.z = (shoulder.position.x < 0 ? -1 : 1) * elbowFlareAngle;
      elbow.rotation.x = push
        ? getElbowRotationForFlexion(
          arm,
          THREE.MathUtils.radToDeg(elbowTopAngle + (elbowBottomAngle - elbowTopAngle) * movement),
        )
        : 0;
      wrist.rotation.x = isProne ? -0.16 : 0;
    });
    if (motion === 'pike') {
      rig.pelvis.position.y += 0.6;
      rig.torso.rotation.x = -0.72;
      rig.arms.forEach(({ elbow }) => { elbow.rotation.x = movement * 0.58; });
    }
    rig.legs.forEach(({ hip, knee }, index) => {
      hip.rotation.x = 0;
      knee.rotation.x = /mountain climber/.test(exercise) && leftRight(index) ? -movement * 0.9 : 0;
    });
    if (/mountain climber/.test(exercise)) rig.pelvis.position.y += movement * 0.08;
    if (/chạm vai plank/.test(exercise)) rig.arms[alternating].shoulder.rotation.z = 0.5 * movement;
    if (push) rig.pelvis.position.y -= movement * 0.16;
    if (motion === 'side-plank') {
      rig.pelvis.position.x = -0.32;
      rig.arms.forEach(({ side, shoulder, elbow }, index) => {
        shoulder.rotation.z = (index === alternating ? 1 : -1) * Math.PI / 2;
        elbow.rotation.z = index === alternating ? -0.5 : 0;
        if (side < 0 && index === alternating) shoulder.rotation.z = -Math.PI / 2;
      });
    }
  } else if (motion === 'supine-core' || motion === 'supine-legs' || motion === 'supine-upper') {
    rig.arms.forEach(({ shoulder, elbow, wrist }) => {
      const overhead = motion === 'supine-upper' && /pullover/.test(exercise);
      shoulder.rotation.x = overhead ? 0 : Math.PI / 2;
      elbow.rotation.x = motion === 'supine-upper' ? movement * 0.7 : motion === 'supine-core' ? -0.2 : 0;
      wrist.rotation.x = -0.08;
    });
    if (motion === 'supine-upper') {
      rig.arms.forEach(({ side, shoulder, elbow }) => {
        if (/fly ngực/.test(exercise)) shoulder.rotation.z = side * movement * 0.45;
        if (/duỗi tay sau/.test(exercise)) elbow.rotation.x = movement * 0.9;
      });
    } else if (motion === 'supine-core') {
      rig.torso.rotation.x = /xoay thân ngồi|co gối ngồi/.test(exercise) ? -0.55 : -movement * 0.36;
      rig.legs.forEach(({ hip, knee }, index) => {
        hip.rotation.x = /dead bug|đá chân|đạp xe/.test(exercise) ? -movement * 0.68 : 0.12;
        knee.rotation.x = /đạp xe|co gối|dead bug/.test(exercise) && leftRight(index) ? -movement * 0.88 : 0;
      });
    } else {
      rig.pelvis.position.y += movement * 0.34;
      rig.legs.forEach(({ hip, knee }, index) => {
        const active = /một chân|nằm nghiêng|clamshell/.test(exercise) ? leftRight(index) : 1;
        hip.rotation.x = /nằm nghiêng|clamshell/.test(exercise) ? 0 : -movement * 0.28 * active;
        knee.rotation.x = /cuộn gân kheo|clamshell/.test(exercise) ? -movement * 0.72 * active : 0;
      });
    }
  } else if (motion === 'quadruped') {
    rig.pelvis.rotation.x = -0.28;
    rig.torso.rotation.x = exercise.includes('mèo-bò') ? movement * 0.2 : 0.08;
    rig.arms.forEach(({ shoulder, wrist }) => {
      shoulder.rotation.x = -Math.PI / 2;
      wrist.rotation.x = -0.16;
    });
    rig.legs.forEach(({ hip, knee }, index) => {
      const active = leftRight(index);
      hip.rotation.x = active ? -movement * 0.45 : 0;
      hip.rotation.z = /mở gối/.test(exercise) && active ? 0.65 * movement : 0;
      knee.rotation.x = /đá chân sau/.test(exercise) && active ? -movement * 0.8 : -1.35;
    });
    if (/em bé/.test(exercise)) {
      rig.pelvis.position.x -= 0.45;
      rig.torso.rotation.x = 0.9;
    }
  } else if (motion === 'side-lying') {
    rig.arms.forEach(({ shoulder, elbow, wrist }) => {
      shoulder.rotation.x = Math.PI / 2;
      elbow.rotation.x = /clamshell/.test(exercise) ? -0.7 : 0;
      wrist.rotation.x = -0.08;
    });
    rig.legs.forEach(({ hip, knee }, index) => {
      const active = leftRight(index);
      hip.rotation.z = active ? -movement * 0.5 : 0;
      knee.rotation.x = /clamshell/.test(exercise) && active ? -movement * 0.45 : 0;
    });
  } else if (motion === 'prone') {
    rig.arms.forEach(({ shoulder, elbow, wrist }) => {
      shoulder.rotation.x = -Math.PI / 2;
      shoulder.rotation.z = /chữ t|snow angel/.test(exercise) ? 0.9 * movement : 0.45 * movement;
      elbow.rotation.x = /kéo khuỷu|snow angel/.test(exercise) ? movement * 0.72 : 0;
      wrist.rotation.x = -0.08;
    });
    rig.torso.rotation.x = -movement * 0.16;
    rig.legs.forEach(({ hip }, index) => {
      hip.rotation.x = /bơi trên sàn/.test(exercise) && leftRight(index) ? -movement * 0.34 : 0;
    });
  }

  let workoutSupportObjects = null;
  if (motion === 'pushup' || motion === 'plank' || motion === 'pike') {
    workoutSupportObjects = [
      ...rig.arms.map(({ wrist }) => wrist),
      ...rig.legs.map(({ foot }) => foot),
    ];
  } else if (motion === 'side-plank' || motion === 'side-lying') {
    workoutSupportObjects = [
      ...rig.arms.map(({ wrist }) => wrist),
      ...rig.legs.map(({ foot }) => foot),
    ];
  } else if (motion === 'supine-core' || motion === 'supine-legs' || motion === 'supine-upper') {
    workoutSupportObjects = [rig.pelvis, ...rig.legs.map(({ foot }) => foot)];
  } else if (motion === 'prone') {
    workoutSupportObjects = [rig.pelvis, ...rig.arms.map(({ wrist }) => wrist), ...rig.legs.map(({ foot }) => foot)];
  } else if (motion === 'quadruped') {
    workoutSupportObjects = [
      ...rig.arms.map(({ wrist }) => wrist),
      ...rig.legs.map(({ knee, foot }) => foot),
    ];
  } else if (motion === 'legs' || motion === 'wall-pushup' || motion === 'hinge'
    || motion === 'standing' || motion === 'arms' || motion === 'shoulders' || motion === 'back') {
    workoutSupportObjects = rig.legs.map(({ foot }) => foot);
  }
  if (workoutSupportObjects) alignWorkoutSupport(rig, workoutSupportObjects);
  else alignRigWithFloor(rig);

  // A short, damped counter-motion keeps the head and torso from feeling weightless.
  const inertiaLean = THREE.MathUtils.clamp(movementVelocity * 0.026, -0.12, 0.12);
  rig.pelvis.position.z -= inertiaLean * 0.65;
  rig.torso.rotation.z += inertiaLean;
  rig.neck.rotation.z -= inertiaLean * 0.38;
  rig.neck.rotation.x -= inertiaLean * 0.16;
  rig.arms.forEach(({ shoulder }) => {
    shoulder.rotation.z += shoulder.position.x < 0 ? inertiaLean * 0.18 : -inertiaLean * 0.18;
  });

  if (lying) {
    rig.torso.scale.y = 1;
  } else if (!animation.animationEnabled) {
    const breathing = Math.sin((Number(animation.animationTime || 0) * 1.45)) * 0.012;
    rig.torso.scale.set(1 + breathing * 0.22, 1 + breathing, 1 + breathing * 0.22);
  } else {
    rig.torso.scale.set(1, 1, 1);
  }

  if (import.meta.env.DEV && animationConfig.validation && (movement < 0.001 || movement > 0.999)) {
    const pose = movement < 0.001 ? 'top' : 'bottom';
    const checkKey = `${exercise}:${pose}`;
    if (!reportedPoseChecks.has(checkKey)) {
      reportedPoseChecks.add(checkKey);
      rig.root.updateMatrixWorld(true);
      const elbowFlexionDegrees = rig.arms.map(({ shoulder, elbow, wrist }) => {
        const shoulderPosition = shoulder.getWorldPosition(new THREE.Vector3());
        const elbowPosition = elbow.getWorldPosition(new THREE.Vector3());
        const wristPosition = wrist.getWorldPosition(new THREE.Vector3());
        const upperArm = shoulderPosition.sub(elbowPosition).normalize();
        const forearm = wristPosition.sub(elbowPosition).normalize();
        return 180 - THREE.MathUtils.radToDeg(upperArm.angleTo(forearm));
      }).reduce((sum, angle) => sum + angle, 0) / rig.arms.length;
      const pelvisPosition = rig.pelvis.getWorldPosition(new THREE.Vector3());
      const neckPosition = rig.neck.getWorldPosition(new THREE.Vector3());
      const bodyAxis = neckPosition.sub(pelvisPosition);
      const bodyFloorDegrees = THREE.MathUtils.radToDeg(
        Math.atan2(Math.abs(bodyAxis.y), Math.hypot(bodyAxis.x, bodyAxis.z)),
      );
      const elbowRange = pose === 'top'
        ? animationConfig.validation.elbowTopRange
        : animationConfig.validation.elbowBottomRange;
      const checks = {
        elbowFlexionDegrees: elbowFlexionDegrees >= elbowRange[0] && elbowFlexionDegrees <= elbowRange[1],
        bodyFloorDegrees: bodyFloorDegrees >= animationConfig.validation.bodyFloorRange[0]
          && bodyFloorDegrees <= animationConfig.validation.bodyFloorRange[1],
      };
      console.info(
        `[FITBODY pose validation] ${exercise} ${pose}: elbow ${elbowFlexionDegrees.toFixed(1)} deg ${checks.elbowFlexionDegrees ? 'PASS' : 'FAIL'}, `
        + `body ${bodyFloorDegrees.toFixed(1)} deg ${checks.bodyFloorDegrees ? 'PASS' : 'FAIL'}`,
      );
    }
  }

  const targetY = lying ? 1.05 : 3.25;
  controls.target.set(0, targetY, 0);
  const cameraTarget = lying
    ? new THREE.Vector3(0, 2.4, 12.5)
    : new THREE.Vector3(0, 4.7, 12.5);
  camera.position.lerp(cameraTarget, 0.08);
  camera.lookAt(controls.target);
}

function HumanModel3D({
  selected,
  onSelect,
  outfit,
  gender = 'male',
  selectable = true,
  animationExercise = '',
  animationProgress = 0,
  animationEnabled = false,
  animationPlaying = false,
  animationHold = false,
  animationCycleDuration = 2,
  animationMuscleGroups = EMPTY_MUSCLE_GROUPS,
  animationConfig = {},
}) {
  const containerRef = useRef(null);
  const modelRef = useRef(null);
  const controlsRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  const animationRef = useRef({ animationExercise, animationProgress, animationEnabled, animationPlaying, animationHold, animationCycleDuration, animationConfig });
  const motionClockRef = useRef({
    exercise: animationExercise,
    progress: animationProgress,
    phase: ((animationProgress % 1) + 1) % 1,
    timestamp: null,
  });
  const [renderError, setRenderError] = useState('');
  onSelectRef.current = onSelect;
  animationRef.current = { animationExercise, animationProgress, animationEnabled, animationPlaying, animationHold, animationCycleDuration, animationConfig };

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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.className = 'human-3d-canvas';
    renderer.domElement.setAttribute('aria-label', `Mô hình 3D nhân vật ${gender === 'female' ? 'nữ' : 'nam'} FITBODY. Kéo để xoay.`);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
    camera.position.set(0, 4.7, 12.5);
    createGymEnvironment(scene);
    const hemiLight = new THREE.HemisphereLight(0xffead5, 0x38313a, 2.1);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xffe0c3, 3.8);
    keyLight.position.set(-8, 11, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -2;
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xb9c9e8, 1.7);
    fillLight.position.set(5, 4, 4);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xffad6b, 2.8);
    rimLight.position.set(1, 6, -5);
    scene.add(rimLight);

    const rig = createWorkoutRig(outfit, gender);
    const model = rig.root;
    model.traverse((object) => {
      if (!object.isMesh || !['arms', 'shoulders', 'legs'].includes(object.userData.muscleGroup)) return;
      object.userData.demoBaseRotation = object.rotation.clone();
      object.userData.demoSide = object.position.x < 0 ? -1 : 1;
    });
    scene.add(model);
    if (rig) scene.add(rig.wall);
    modelRef.current = model;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 3.25, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.enablePan = false;
    controls.minDistance = 6.5;
    controls.maxDistance = 22;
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

    let disposed = false;
    let physicsWorld = null;
    let characterBody = null;
    let characterController = null;
    let characterCollider = null;
    let physicsAccumulator = 0;
    const physicsObjects = [];
    const physicsStep = 1 / 60;

    if (rig) {
      async function initializePhysics() {
        const RAPIER = await loadRapier();
        if (disposed) return;

        const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
        world.timestep = physicsStep;
        const fixedBox = (position, halfExtents, friction = 0.85) => {
          const body = world.createRigidBody(
            RAPIER.RigidBodyDesc.fixed().setTranslation(position[0], position[1], position[2]),
          );
          world.createCollider(
            RAPIER.ColliderDesc.cuboid(...halfExtents).setFriction(friction),
            body,
          );
        };
        fixedBox([0, -0.09, 0], [32, 0.09, 30]);
        fixedBox([0, 3.4, 1.25], [2.5, 3.4, 0.06]);
        fixedBox([-19.5, 6, -18], [1.5, 6, 0.12]);
        fixedBox([19.5, 6, -18], [1.5, 6, 0.12]);
        fixedBox([0, 2.4, -18], [21, 2.4, 0.12]);
        fixedBox([0, 11.3, -18], [18, 0.7, 0.12]);
        fixedBox([-21, 6, 0], [0.12, 6, 18]);
        fixedBox([21, 6, 0], [0.12, 6, 18]);
        fixedBox([0, 7.7, -17.72], [17, 2.85, 0.025], 0.4);
        fixedBox([-17, 7.7, -17.67], [0.04, 2.95, 0.04]);
        fixedBox([17, 7.7, -17.67], [0.04, 2.95, 0.04]);
        fixedBox([0, 4.82, -17.67], [17, 0.04, 0.04]);
        fixedBox([0, 10.58, -17.67], [17, 0.04, 0.04]);
        fixedBox([-11.3, 7.7, -17.65], [0.035, 2.85, 0.04]);
        fixedBox([0, 7.7, -17.65], [0.035, 2.85, 0.04]);
        fixedBox([11.3, 7.7, -17.65], [0.035, 2.85, 0.04]);
        fixedBox([6.8, 0.67, -5], [1, 0.08, 0.36]);
        fixedBox([6.05, 0.34, -5], [0.07, 0.31, 0.28]);
        fixedBox([7.55, 0.34, -5], [0.07, 0.31, 0.28]);

        animateWorkoutRig(rig, { ...animationRef.current, animationPhase: 0 }, camera, controls);
        alignRigWithFloor(rig);
        const orientation = {
          x: rig.root.quaternion.x,
          y: rig.root.quaternion.y,
          z: rig.root.quaternion.z,
          w: rig.root.quaternion.w,
        };
        const pelvisOffset = new THREE.Vector3(0, CHARACTER_BODY_OFFSET, 0).applyQuaternion(rig.root.quaternion);
        const bodyPosition = rig.root.position.clone().add(pelvisOffset);
        const bodyDescription = RAPIER.RigidBodyDesc.kinematicPositionBased()
          .setTranslation(bodyPosition.x, bodyPosition.y, bodyPosition.z)
          .setRotation(orientation);
        const body = world.createRigidBody(bodyDescription);
        const collider = world.createCollider(
          RAPIER.ColliderDesc.capsule(CHARACTER_CAPSULE_HALF_HEIGHT, CHARACTER_CAPSULE_RADIUS)
            .setFriction(0.9)
            .setRestitution(0),
          body,
        );
        const controller = world.createCharacterController(CHARACTER_GROUND_CLEARANCE);
        controller.setUp({ x: 0, y: 1, z: 0 });
        controller.setSlideEnabled(true);
        controller.setMaxSlopeClimbAngle(Math.PI / 4);
        controller.setMinSlopeSlideAngle(Math.PI / 4);
        controller.setApplyImpulsesToDynamicBodies(true);
        controller.setCharacterMass(rig.root.userData.massKg);
        controller.enableSnapToGround(0.1);

        function createDumbbell(position, rotation = 0) {
          const body = world.createRigidBody(
            RAPIER.RigidBodyDesc.dynamic()
              .setTranslation(position[0], position[1], position[2])
              .setLinearDamping(0.18)
              .setAngularDamping(0.8)
              .setAdditionalMass(4),
          );
          const colliderMaterial = (descriptor) => descriptor.setFriction(0.82).setRestitution(0.08);
          world.createCollider(
            colliderMaterial(RAPIER.ColliderDesc.cuboid(0.37, 0.065, 0.065)),
            body,
          );
          for (const sign of [-1, 1]) {
            world.createCollider(
              colliderMaterial(RAPIER.ColliderDesc.cuboid(0.11, 0.2, 0.2))
                .setTranslation(sign * 0.4, 0, 0),
              body,
            );
          }

          const group = new THREE.Group();
          const rubber = new THREE.MeshStandardMaterial({ color: '#202225', roughness: 0.75 });
          const metal = new THREE.MeshStandardMaterial({ color: '#9a9da0', metalness: 0.78, roughness: 0.28 });
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 16), metal);
          shaft.rotation.z = Math.PI / 2;
          group.add(shaft);
          for (const sign of [-1, 1]) {
            const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.13, 20), rubber);
            plate.rotation.z = Math.PI / 2;
            plate.position.x = sign * 0.4;
            plate.castShadow = true;
            group.add(plate);
          }
          group.position.set(...position);
          group.rotation.y = rotation;
          scene.add(group);
          physicsObjects.push({ body, mesh: group });
        }

        createDumbbell([-6.2, 0.75, -4.5], -0.2);
        createDumbbell([6.2, 0.75, -4.5], 0.22);

        const ballBody = world.createRigidBody(
          RAPIER.RigidBodyDesc.dynamic()
            .setTranslation(-8.2, 0.48, -5)
            .setLinearDamping(0.08)
            .setAngularDamping(0.12)
            .setAdditionalMass(2.5),
        );
        world.createCollider(RAPIER.ColliderDesc.ball(0.45).setFriction(0.65).setRestitution(0.32), ballBody);
        const ball = new THREE.Mesh(
          new THREE.SphereGeometry(0.45, 28, 20),
          new THREE.MeshStandardMaterial({ color: '#c27b3e', roughness: 0.48, metalness: 0.08 }),
        );
        ball.castShadow = true;
        ball.receiveShadow = true;
        scene.add(ball);
        physicsObjects.push({ body: ballBody, mesh: ball });
        physicsWorld = world;
        characterBody = body;
        characterController = controller;
        characterCollider = collider;
      }

      initializePhysics().catch((error) => {
        if (disposed) return;
        console.error('Unable to initialize the workout scene physics.', error);
        setRenderError('Không thể khởi tạo vật lý cho phòng tập 3D.');
      });
    }

    let frameId = 0;
    const renderFrame = (timestamp = performance.now()) => {
      const animation = animationRef.current;
      const motionClock = motionClockRef.current;
      const deltaSeconds = motionClock.timestamp === null
        ? 0
        : Math.min((timestamp - motionClock.timestamp) / 1000, 0.05);
      if (motionClock.exercise !== animation.animationExercise || motionClock.progress !== animation.animationProgress) {
        motionClock.exercise = animation.animationExercise;
        motionClock.progress = animation.animationProgress;
        motionClock.phase = ((animation.animationProgress % 1) + 1) % 1;
      } else if (animation.animationPlaying && !animation.animationHold) {
        motionClock.phase = (motionClock.phase + deltaSeconds / Math.max(animation.animationCycleDuration, 0.1)) % 1;
      }
      motionClock.timestamp = timestamp;
      const smoothAnimation = {
        ...animation,
        animationPhase: motionClock.phase,
        animationDelta: deltaSeconds,
        animationTime: timestamp / 1000,
      };
      if (rig) {
        animateWorkoutRig(rig, smoothAnimation, camera, controls);
        if (physicsWorld) {
          physicsAccumulator += deltaSeconds;
          while (physicsAccumulator >= physicsStep) {
            physicsWorld.step();
            physicsAccumulator -= physicsStep;
          }
          physicsObjects.forEach(({ body, mesh }) => {
            const position = body.translation();
            const rotation = body.rotation();
            mesh.position.set(position.x, position.y, position.z);
            mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w);
          });
        }
      }
      controls.update();
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    };
    renderFrame(performance.now());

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
      const hit = raycaster.intersectObjects(model.children, true).find((intersection) => intersection.object.userData.muscleGroup);
      if (!hit) return;
      let group = hit.object.userData.muscleGroup;
      const localPoint = model.worldToLocal(hit.point.clone());
      if (group === 'chest' && localPoint.z < -0.02) group = 'back';
      onSelectRef.current(group);
    }
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      controlsRef.current = null;
      modelRef.current = null;
      scene.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material.dispose();
      });
      if (characterController) characterController.free();
      if (physicsWorld) physicsWorld.free();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [gender, outfit, selectable]);

  useEffect(() => {
    const model = modelRef.current;
    if (!model) return;
    const highlightColor = new THREE.Color('#ff1616');
    const activeGroups = new Set(animationMuscleGroups);
    if (selected) activeGroups.add(selected);
    model.traverse((object) => {
      if (!object.isMesh || !object.userData.muscleGroup || object.userData.skipMuscleHighlight || !object.material.emissive) return;
      object.material.color.copy(object.userData.baseColor);
      object.material.emissive.copy(object.userData.baseEmissive);
      object.material.emissiveIntensity = 0;
      const visibleGroup = selected === 'back' && object.userData.muscleGroup === 'chest' ? 'back' : object.userData.muscleGroup;
      if (activeGroups.has(visibleGroup)) {
        object.material.color.lerp(highlightColor, 0.72);
        object.material.emissive.set('#ff1616');
        object.material.emissiveIntensity = 0.9;
      }
    });
  }, [animationMuscleGroups, gender, selected, outfit]);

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
