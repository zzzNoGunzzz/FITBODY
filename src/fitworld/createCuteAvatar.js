// Procedural Cute 3D chibi avatar builder using Three.js.
// Stylized soft proportions, pastel outfit customization, accessories,
// articulated joints for Idle/Walk/Run/Jump/Sit/Wave/Cheer/Dance/Interact,
// and a crisp floating nameplate sprite + emote/chat bubble sprite.

import * as THREE from 'three';
import { DEFAULT_AVATAR } from './constants.js';

function makeNameplateSprite(name, level = 1, isSelf = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Sprite();

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const label = `${name || 'Player'} · Lv.${level || 1}`;
  ctx.font = 'bold 22px system-ui, sans-serif';
  const textW = Math.min(220, ctx.measureText(label).width);
  const boxW = textW + 28;
  const boxX = (256 - boxW) / 2;

  ctx.fillStyle = isSelf ? 'rgba(14, 165, 233, 0.9)' : 'rgba(15, 23, 42, 0.82)';
  ctx.beginPath();
  ctx.roundRect(boxX, 14, boxW, 38, 19);
  ctx.fill();
  ctx.strokeStyle = isSelf ? 'rgba(224, 242, 254, 0.95)' : 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 34, 212);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.2, 0.55, 1);
  sprite.position.set(0, 2.55, 0);
  sprite.renderOrder = 10;
  return sprite;
}

export function makeBubbleSprite(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.Sprite();

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const safe = String(text || '').slice(0, 32);
  ctx.font = 'bold 22px system-ui, sans-serif';
  const textW = Math.min(280, Math.max(54, ctx.measureText(safe).width));
  const boxW = textW + 28;
  const boxX = (320 - boxW) / 2;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.beginPath();
  ctx.roundRect(boxX, 12, boxW, 56, 20);
  ctx.fill();
  ctx.strokeStyle = 'rgba(99, 102, 241, 0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(safe, 160, 40, 272);

  const tex = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sprite.scale.set(2.7, 0.82, 1);
  sprite.position.set(0, 3.25, 0);
  sprite.renderOrder = 11;
  return sprite;
}

function makeFaceTexture(style = 'happy') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, 128, 128);

  // Rosy cheeks
  ctx.fillStyle = 'rgba(251, 113, 133, 0.42)';
  ctx.beginPath();
  ctx.arc(34, 78, 11, 0, Math.PI * 2);
  ctx.arc(94, 78, 11, 0, Math.PI * 2);
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#1e293b';
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;

  if (style === 'wink') {
    ctx.beginPath(); ctx.arc(42, 60, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(44, 57, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(76, 62); ctx.quadraticCurveTo(86, 52, 96, 62); ctx.stroke();
  } else if (style === 'cool') {
    ctx.fillRect(28, 52, 26, 16);
    ctx.fillRect(74, 52, 26, 16);
    ctx.fillRect(52, 57, 24, 5);
  } else if (style === 'shy') {
    ctx.beginPath(); ctx.arc(42, 64, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(86, 64, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(44, 61, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(88, 61, 2.5, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(42, 60, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(86, 60, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(45, 57, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(89, 57, 3.2, 0, Math.PI * 2); ctx.fill();
  }

  // Mouth
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  if (style === 'shy') {
    ctx.arc(64, 83, 6, 0, Math.PI);
  } else {
    ctx.arc(64, 78, 12, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createCuteAvatar(config = {}, { name = 'Bạn', level = 1, isSelf = false } = {}) {
  const cfg = { ...DEFAULT_AVATAR, ...(config || {}) };
  const root = new THREE.Group();

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skinColor, roughness: 0.72, metalness: 0.02 });
  const topMat = new THREE.MeshStandardMaterial({ color: cfg.topColor, roughness: 0.6, metalness: 0.05 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: cfg.bottomColor, roughness: 0.68, metalness: 0.04 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: cfg.shoeColor, roughness: 0.55, metalness: 0.08 });
  const hairMat = new THREE.MeshStandardMaterial({ color: cfg.hairColor, roughness: 0.65, metalness: 0.05 });

  // Torso (rounded capsule cute proportion)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.36, 8, 16), topMat);
  torso.position.y = 0.86;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Shorts / waist skirt band
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.24, 16), bottomMat);
  hips.position.y = 0.58;
  hips.castShadow = true;
  bodyPivot.add(hips);

  // Head (large chibi ratio!)
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.56;
  bodyPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  // Face decal plane (front +Z)
  const faceTex = makeFaceTexture(cfg.faceStyle);
  if (faceTex) {
    const facePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.56),
      new THREE.MeshBasicMaterial({ map: faceTex, transparent: true }),
    );
    facePlane.position.set(0, -0.02, 0.39);
    headGroup.add(facePlane);
  }

  // Hair styles
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.445, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat,
  );
  hairCap.position.y = 0.04;
  hairCap.rotation.x = -0.2;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  if (cfg.hairStyle === 'bob') {
    const sideL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.28, 6, 10), hairMat);
    sideL.position.set(-0.36, -0.06, -0.04);
    const sideR = sideL.clone();
    sideR.position.x = 0.36;
    headGroup.add(sideL, sideR);
  } else if (cfg.hairStyle === 'spiky') {
    for (let i = -1; i <= 1; i += 1) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 8), hairMat);
      spike.position.set(i * 0.16, 0.44, 0.06);
      spike.rotation.z = -i * 0.35;
      headGroup.add(spike);
    }
  } else if (cfg.hairStyle === 'twin') {
    const bunL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), hairMat);
    bunL.position.set(-0.38, 0.32, -0.06);
    const bunR = bunL.clone();
    bunR.position.x = 0.38;
    headGroup.add(bunL, bunR);
  }

  // Accessories
  if (cfg.accessory === 'cap') {
    const capMat = new THREE.MeshStandardMaterial({ color: '#f472b6', roughness: 0.5 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), capMat);
    dome.position.y = 0.08;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 16, 1, false, -0.8, 1.6), capMat);
    brim.position.set(0, 0.14, 0.34);
    headGroup.add(dome, brim);
  } else if (cfg.accessory === 'glasses') {
    const rimMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', metalness: 0.6, roughness: 0.25 });
    const gL = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 16), rimMat);
    gL.position.set(-0.14, 0.0, 0.41);
    const gR = gL.clone();
    gR.position.x = 0.14;
    headGroup.add(gL, gR);
  } else if (cfg.accessory === 'headphones') {
    const hpMat = new THREE.MeshStandardMaterial({ color: '#22d3ee', roughness: 0.35, metalness: 0.3 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 22, Math.PI), hpMat);
    band.position.y = 0.04;
    const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.09, 14), hpMat);
    cupL.rotation.z = Math.PI / 2;
    cupL.position.set(-0.46, 0.02, 0);
    const cupR = cupL.clone();
    cupR.position.x = 0.46;
    headGroup.add(band, cupL, cupR);
  } else if (cfg.accessory === 'crown') {
    const crownMat = new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.75, roughness: 0.2 });
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.2, 6), crownMat);
    crown.position.y = 0.49;
    headGroup.add(crown);
  }

  // Arms (pivoted at shoulder)
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.4, 1.02, 0);
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.4, 1.02, 0);
  const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.28, 6, 10), topMat);
  armMesh.position.y = -0.18;
  const handMesh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), skinMat);
  handMesh.position.y = -0.35;
  leftArmPivot.add(armMesh, handMesh);
  rightArmPivot.add(armMesh.clone(), handMesh.clone());
  bodyPivot.add(leftArmPivot, rightArmPivot);

  // Legs (pivoted at hip)
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.16, 0.48, 0);
  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.16, 0.48, 0);
  const legMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.22, 6, 10), bottomMat);
  legMesh.position.y = -0.16;
  const shoeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.3), shoeMat);
  shoeMesh.position.set(0, -0.36, 0.05);
  leftLegPivot.add(legMesh, shoeMesh);
  rightLegPivot.add(legMesh.clone(), shoeMesh.clone());
  bodyPivot.add(leftLegPivot, rightLegPivot);

  // Ground shadow ring for crisp depth
  const shadowRing = new THREE.Mesh(
    new THREE.CircleGeometry(0.44, 18),
    new THREE.MeshBasicMaterial({ color: '#0f172a', transparent: true, opacity: 0.22 }),
  );
  shadowRing.rotation.x = -Math.PI / 2;
  shadowRing.position.y = 0.02;
  root.add(shadowRing);

  const nameplate = makeNameplateSprite(name, level, isSelf);
  root.add(nameplate);

  root.userData = {
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    bubbleSprite: null,
    bubbleUntil: 0,
  };

  return root;
}

/** Update articulated limb animation per frame. */
export function animateCuteAvatar(avatar, animation = 'idle', t = 0) {
  const { bodyPivot, headGroup, leftArmPivot, rightArmPivot, leftLegPivot, rightLegPivot } = avatar.userData;
  if (!bodyPivot) return;

  // Reset softly
  bodyPivot.position.y = 0;
  bodyPivot.rotation.set(0, 0, 0);
  headGroup.rotation.set(0, 0, 0);
  leftArmPivot.rotation.set(0, 0, 0.12);
  rightArmPivot.rotation.set(0, 0, -0.12);
  leftLegPivot.rotation.set(0, 0, 0);
  rightLegPivot.rotation.set(0, 0, 0);

  if (animation === 'walk') {
    const s = Math.sin(t * 9);
    leftLegPivot.rotation.x = s * 0.55;
    rightLegPivot.rotation.x = -s * 0.55;
    leftArmPivot.rotation.x = -s * 0.5;
    rightArmPivot.rotation.x = s * 0.5;
    bodyPivot.position.y = Math.abs(Math.sin(t * 9)) * 0.08;
  } else if (animation === 'run') {
    const s = Math.sin(t * 14);
    leftLegPivot.rotation.x = s * 0.85;
    rightLegPivot.rotation.x = -s * 0.85;
    leftArmPivot.rotation.x = -s * 0.85;
    rightArmPivot.rotation.x = s * 0.85;
    bodyPivot.position.y = Math.abs(Math.sin(t * 14)) * 0.14;
    bodyPivot.rotation.x = 0.12;
  } else if (animation === 'jump') {
    leftArmPivot.rotation.x = -2.4;
    rightArmPivot.rotation.x = -2.4;
    leftLegPivot.rotation.x = -0.35;
    rightLegPivot.rotation.x = 0.25;
  } else if (animation === 'fall') {
    leftArmPivot.rotation.x = -1.8;
    rightArmPivot.rotation.x = -1.8;
    leftArmPivot.rotation.z = 0.55;
    rightArmPivot.rotation.z = -0.55;
    leftLegPivot.rotation.x = 0.28;
    rightLegPivot.rotation.x = -0.28;
  } else if (animation === 'land') {
    bodyPivot.position.y = -0.12;
    bodyPivot.rotation.x = 0.12;
    leftArmPivot.rotation.x = -0.45;
    rightArmPivot.rotation.x = -0.45;
  } else if (animation === 'laugh') {
    bodyPivot.position.y = Math.abs(Math.sin(t * 10)) * 0.06;
    headGroup.rotation.x = -0.1 + Math.sin(t * 10) * 0.08;
    leftArmPivot.rotation.x = -0.35;
    rightArmPivot.rotation.x = -0.35;
  } else if (animation === 'sad') {
    bodyPivot.rotation.x = 0.16;
    headGroup.rotation.x = 0.24;
    leftArmPivot.rotation.x = 0.28;
    rightArmPivot.rotation.x = 0.28;
  } else if (animation === 'interact') {
    rightArmPivot.rotation.x = -0.9 + Math.sin(t * 7) * 0.18;
    headGroup.rotation.y = Math.sin(t * 4) * 0.08;
  } else if (animation === 'wave') {
    rightArmPivot.rotation.z = -2.5 + Math.sin(t * 12) * 0.4;
    headGroup.rotation.z = Math.sin(t * 4) * 0.08;
  } else if (animation === 'cheer') {
    leftArmPivot.rotation.z = 2.6 + Math.sin(t * 10) * 0.2;
    rightArmPivot.rotation.z = -2.6 - Math.sin(t * 10) * 0.2;
    bodyPivot.position.y = Math.abs(Math.sin(t * 8)) * 0.28;
  } else if (animation === 'dance') {
    bodyPivot.rotation.y = Math.sin(t * 6) * 0.55;
    bodyPivot.position.y = Math.abs(Math.sin(t * 10)) * 0.15;
    leftArmPivot.rotation.z = 1.8 + Math.sin(t * 10) * 0.7;
    rightArmPivot.rotation.z = -1.8 + Math.cos(t * 10) * 0.7;
  } else if (animation === 'sit') {
    bodyPivot.position.y = -0.25;
    leftLegPivot.rotation.x = -1.4;
    rightLegPivot.rotation.x = -1.4;
  } else {
    // Gentle breathing idle
    bodyPivot.position.y = Math.sin(t * 2.4) * 0.03;
    headGroup.rotation.y = Math.sin(t * 1.1) * 0.06;
  }
}

export function disposeAvatar(avatar) {
  if (!avatar) return;
  avatar.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (obj.material.map) obj.material.map.dispose();
      obj.material.dispose();
    }
  });
}
