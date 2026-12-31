import React, { useEffect, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Joystick } from 'lucide-react';
import * as THREE from 'three';
import { LANDMARK_INTERACTIONS } from './constants.js';
import { animateCuteAvatar, createCuteAvatar, disposeAvatar, makeBubbleSprite } from './createCuteAvatar.js';
import { FITWORLD_WORLD_GLB_URL, loadFitWorldGlb } from './glbLoader.js';

// ---------- Shared world helpers ----------
const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...extra });

function makeTextPanel(title, lines, { bg = '#ffffff', accent = '#38bdf8', w = 320, h = 200 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 22);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(20, 18, w - 40, 44, 12);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, w / 2, 41, w - 60);
    ctx.fillStyle = '#1e293b';
    ctx.font = '600 20px system-ui, sans-serif';
    lines.forEach((line, i) => ctx.fillText(line, w / 2, 92 + i * 30, w - 44));
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

// Solid circular colliders: [x, z, radius] — zone building pads and kiosks.
const WORLD_COLLIDERS = [
  [-16, -12, 5.2],
  [16, -12, 5.2],
  [0, -20, 5.2],
  [-18, 10, 5.2],
  [18, 10, 5.2],
  [11, 2, 2.2],
  [5.4, 5.4, 1.6],
  [-14, 6.5, 0.9],
  [-12.5, -8.5, 0.9],
];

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

  // Lantern emissive materials brighten at night (collected during world build).
  const lanternMats = [];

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

  // Fountain spray and expanding ripples give the plaza a live focal point.
  const fountainDrops = [];
  const fountainDropCount = quality === 'low' ? 10 : quality === 'medium' ? 18 : 26;
  const fountainDropMat = new THREE.MeshStandardMaterial({
    color: '#bae6fd',
    emissive: '#38bdf8',
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.82,
    roughness: 0.12,
  });
  for (let i = 0; i < fountainDropCount; i += 1) {
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), fountainDropMat);
    drop.userData.phase = i / fountainDropCount;
    fountainDrops.push(drop);
    scene.add(drop);
  }
  const fountainRipples = [];
  for (let i = 0; i < 3; i += 1) {
    const ripple = new THREE.Mesh(
      new THREE.RingGeometry(1.2, 1.28, 32),
      new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, opacity: 0.42, side: THREE.DoubleSide }),
    );
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.y = 0.79;
    ripple.userData.phase = i / 3;
    fountainRipples.push(ripple);
    scene.add(ripple);
  }

  // Helper to build cute stylized pavilion buildings with real architecture:
  // foundation pad, walls with facade panels, framed windows, a door with
  // frame + awning, balconies or side wings, a shaped multi-tier roof and a
  // hanging signboard on posts.
  const addZoneBuilding = (x, z, color, roofColor, label, opts = {}) => {
    const { doorFacing = Math.PI, wings = false, balcony = false, signColor = roofColor } = opts;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = doorFacing;

    // Foundation pad (stone plinth)
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.9, 0.3, 26), mat('#e2e8f0', { roughness: 0.85 }));
    pad.position.y = 0.15;
    pad.receiveShadow = shadows;
    g.add(pad);

    // Main body + upper floor band
    const body = new THREE.Mesh(new THREE.BoxGeometry(6, 3.4, 4.8), mat(color, { roughness: 0.72 }));
    body.position.set(0, 1.9, 0);
    body.castShadow = shadows;
    body.receiveShadow = shadows;
    g.add(body);
    const band = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.28, 5.1), mat('#ffffff', { roughness: 0.6 }));
    band.position.set(0, 3.68, 0);
    g.add(band);

    // Corner trim posts
    for (const [cx, cz] of [[-2.9, -2.3], [2.9, -2.3], [-2.9, 2.3], [2.9, 2.3]]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 3.4, 0.26), mat('#ffffff', { roughness: 0.65 }));
      post.position.set(cx, 1.9, cz);
      g.add(post);
    }

    // Windows (framed, with glass) on the sides and back
    const winFrame = mat('#ffffff', { roughness: 0.55 });
    const winGlass = mat('#bae6fd', { roughness: 0.12, metalness: 0.2, emissive: '#7dd3fc', emissiveIntensity: 0.12 });
    const addWindow = (px, py, pz, ry) => {
      const w = new THREE.Group();
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.12), winFrame);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.86, 0.14), winGlass);
      const barH = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.07, 0.16), winFrame);
      const barV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.9, 0.16), winFrame);
      w.add(frame, glass, barH, barV);
      w.position.set(px, py, pz);
      w.rotation.y = ry;
      g.add(w);
    };
    addWindow(-3.02, 2.2, -0.9, -Math.PI / 2);
    addWindow(-3.02, 2.2, 0.9, -Math.PI / 2);
    addWindow(3.02, 2.2, -0.9, Math.PI / 2);
    addWindow(3.02, 2.2, 0.9, Math.PI / 2);
    addWindow(-1.6, 2.2, -2.42, Math.PI);
    addWindow(1.6, 2.2, -2.42, Math.PI);

    // Front door: frame, door, round window, handle + awning
    const doorGroup = new THREE.Group();
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.4, 0.18), winFrame);
    doorFrame.position.y = 1.4;
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.14, 0.2), mat(roofColor, { roughness: 0.5 }));
    door.position.set(0, 1.32, 0.06);
    const porthole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16), winGlass);
    porthole.rotation.x = Math.PI / 2;
    porthole.position.set(0, 1.95, 0.08);
    const handle = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), mat('#fbbf24', { metalness: 0.6, roughness: 0.3 }));
    handle.position.set(0.45, 1.25, 0.18);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 1.1), mat(signColor, { roughness: 0.5 }));
    awning.position.set(0, 2.72, 0.5);
    awning.rotation.x = -0.28;
    doorGroup.add(doorFrame, door, porthole, handle, awning);
    doorGroup.position.set(0, 0.1, 2.42);
    g.add(doorGroup);

    // Step stones at the door
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.8), mat('#fde68a', { roughness: 0.85 }));
    step.position.set(0, 0.08, 3.2);
    g.add(step);

    // Balcony with railing above the door
    if (balcony) {
      const floor = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.9), mat('#ffffff', { roughness: 0.6 }));
      floor.position.set(0, 3.1, 2.85);
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.09, 0.09), mat(signColor, { roughness: 0.5 }));
      railTop.position.set(0, 3.85, 3.25);
      g.add(floor, railTop);
      for (let i = -2; i <= 2; i += 1) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.72, 0.07), mat(signColor, { roughness: 0.5 }));
        rail.position.set(i * 0.6, 3.5, 3.25);
        g.add(rail);
      }
    }

    // Side wings (small annexes) for larger hubs
    if (wings) {
      for (const side of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 2.6), mat('#ffffff', { roughness: 0.7 }));
        wing.position.set(side * 4.1, 1.3, -0.4);
        wing.castShadow = shadows;
        const wingRoof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.1, 4), mat(signColor, { roughness: 0.55 }));
        wingRoof.position.set(side * 4.1, 2.95, -0.4);
        wingRoof.rotation.y = Math.PI / 4;
        g.add(wing, wingRoof);
      }
    }

    // Shaped two-tier roof: wide eave skirt + main pyramid + top lantern
    const eave = new THREE.Mesh(new THREE.ConeGeometry(5.0, 1.15, 4), mat(roofColor, { roughness: 0.55 }));
    eave.position.set(0, 4.35, 0);
    eave.rotation.y = Math.PI / 4;
    eave.castShadow = shadows;
    const roofTop = new THREE.Mesh(new THREE.ConeGeometry(3.1, 1.9, 4), mat(roofColor, { roughness: 0.5 }));
    roofTop.position.set(0, 5.7, 0);
    roofTop.rotation.y = Math.PI / 4;
    roofTop.castShadow = shadows;
    const roofLantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 12, 10),
      new THREE.MeshStandardMaterial({ color: '#fde047', emissive: '#ca8a04', emissiveIntensity: 0.4, roughness: 0.3 }),
    );
    roofLantern.position.set(0, 6.85, 0);
    lanternMats.push(roofLantern.material);
    g.add(eave, roofTop, roofLantern);

    // Glowing portal arch in front of the door
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.18, 10, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: signColor, emissive: signColor, emissiveIntensity: 0.4 }),
    );
    arch.position.set(0, 0.1, 3.9);
    g.add(arch);

    // Hanging signboard on two posts (instead of a floating sprite)
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 320;
    signCanvas.height = 80;
    const ctx = signCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = signColor;
      ctx.beginPath();
      ctx.roundRect(8, 8, 304, 64, 20);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.roundRect(14, 14, 292, 22, 11);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 30px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 160, 42, 280);
    }
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 1.05, 0.14),
      [mat(signColor), mat(signColor), mat(signColor), mat(signColor),
        new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(signCanvas), roughness: 0.55 }),
        mat(signColor)],
    );
    signBoard.position.set(0, 3.1, 4.15);
    for (const sx of [-1.85, 1.85]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.6, 8), mat('#92400e', { roughness: 0.8 }));
      pole.position.set(sx, 1.3, 4.15);
      g.add(pole);
    }
    g.add(signBoard);

    scene.add(g);
    return g;
  };

  addZoneBuilding(-16, -12, '#fbcfe8', '#ec4899', 'GAME CENTER', { doorFacing: 0.72, wings: true, signColor: '#ec4899' });
  addZoneBuilding(16, -12, '#ddd6fe', '#8b5cf6', 'BOARD CLUB', { doorFacing: -0.72, balcony: true, signColor: '#8b5cf6' });
  addZoneBuilding(0, -20, '#a7f3d0', '#10b981', 'FITNESS ARENA', { doorFacing: 0, wings: true, signColor: '#10b981' });
  addZoneBuilding(-18, 10, '#fef08a', '#f59e0b', 'SOCIAL LOUNGE', { doorFacing: 2.3, balcony: true, signColor: '#f59e0b' });
  addZoneBuilding(18, 10, '#bae6fd', '#0ea5e9', 'AVATAR SHOP', { doorFacing: -2.3, signColor: '#0ea5e9' });

  // Leaderboard monument — a proper trophy-hall kiosk with screen + trophy top.
  const lbGroup = new THREE.Group();
  lbGroup.position.set(11, 0, 2);
  lbGroup.rotation.y = -0.9;
  const lbPad = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.24, 20), mat('#e2e8f0', { roughness: 0.85 }));
  lbPad.position.y = 0.12;
  lbGroup.add(lbPad);
  const lbBase = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.6, 0.7), mat('#334155', { roughness: 0.45 }));
  lbBase.position.y = 1.6;
  lbBase.castShadow = shadows;
  lbGroup.add(lbBase);
  const lbScreenTex = makeTextPanel('BẢNG VÀNG', ['Top người chơi', 'FitWorld mỗi ngày'], { bg: '#0f172a', accent: '#fbbf24', w: 256, h: 180 });
  const lbScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 1.6),
    new THREE.MeshStandardMaterial({ map: lbScreenTex, emissive: '#ffffff', emissiveMap: lbScreenTex, emissiveIntensity: 0.25, roughness: 0.4 }),
  );
  lbScreen.position.set(0, 1.9, 0.37);
  lbGroup.add(lbScreen);
  const lbTrophy = new THREE.Group();
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.42, 14), mat('#facc15', { metalness: 0.7, roughness: 0.25 }));
  cup.position.y = 0.2;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.22, 10), mat('#facc15', { metalness: 0.7, roughness: 0.25 }));
  stem.position.y = -0.08;
  lbTrophy.add(cup, stem);
  lbTrophy.position.y = 3.25;
  lbGroup.add(lbTrophy);
  scene.add(lbGroup);

  // Welcome gate arch at the plaza south entrance (spawn landmark).
  // Placed beyond the spawn area so it never blocks the initial camera view.
  const gate = new THREE.Group();
  gate.position.set(0, 0, 30);
  for (const side of [-1, 1]) {
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 4.6, 12), mat('#f8fafc', { roughness: 0.6 }));
    column.position.set(side * 3, 2.3, 0);
    column.castShadow = shadows;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), mat('#38bdf8', { emissive: '#0ea5e9', emissiveIntensity: 0.3 }));
    cap.position.set(side * 3, 4.85, 0);
    lanternMats.push(cap.material);
    gate.add(column, cap);
  }
  const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.8, 0.5), mat('#38bdf8', { roughness: 0.5 }));
  gateBeam.position.y = 4.6;
  gate.add(gateBeam);
  const gateSignTex = makeTextPanel('FITWORLD', ['Chào mừng bạn!'], { bg: '#ffffff', accent: '#0ea5e9', w: 320, h: 110 });
  const gateSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 1.15, 0.16),
    [mat('#0ea5e9'), mat('#0ea5e9'), mat('#0ea5e9'), mat('#0ea5e9'),
      new THREE.MeshStandardMaterial({ map: gateSignTex, roughness: 0.5 }),
      new THREE.MeshStandardMaterial({ map: gateSignTex, roughness: 0.5 })],
  );
  gateSign.position.y = 3.5;
  gate.add(gateSign);
  scene.add(gate);

  // Cozy outdoor cafe and market stalls create occupied social edges rather
  // than empty decorative ground around the central fountain.
  const cafe = new THREE.Group();
  cafe.position.set(-8.5, 0, 13);
  cafe.rotation.y = 0.42;
  const cafeAwning = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 2.8, 0.16, 24, 1, false, 0, Math.PI),
    mat('#fb7185', { roughness: 0.58 }),
  );
  cafeAwning.rotation.z = Math.PI / 2;
  cafeAwning.position.set(0, 3.15, 0);
  cafe.add(cafeAwning);
  for (const px of [-1.9, 1.9]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.1, 8), mat('#fef3c7', { roughness: 0.7 }));
    post.position.set(px, 1.55, 0);
    cafe.add(post);
  }
  for (const [tx, tz] of [[-1.2, 0.8], [1.2, 0.8], [0, -1.1]]) {
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.12, 16), mat('#fffdf7', { roughness: 0.62 }));
    table.position.set(tx, 0.75, tz);
    const tableStem = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.7, 10), mat('#92400e', { roughness: 0.78 }));
    tableStem.position.set(tx, 0.38, tz);
    cafe.add(table, tableStem);
    for (let c = 0; c < 3; c += 1) {
      const chairAngle = (c / 3) * Math.PI * 2;
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.46), mat(c % 2 ? '#60a5fa' : '#fde68a', { roughness: 0.72 }));
      chair.position.set(tx + Math.cos(chairAngle) * 1.05, 0.27, tz + Math.sin(chairAngle) * 1.05);
      cafe.add(chair);
    }
  }
  scene.add(cafe);

  const addMarketStall = (x, z, rot, canopyColor, accentColor) => {
    const stall = new THREE.Group();
    stall.position.set(x, 0, z);
    stall.rotation.y = rot;
    for (const px of [-1.7, 1.7]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.8, 8), mat('#78350f', { roughness: 0.82 }));
      post.position.set(px, 1.4, 0);
      stall.add(post);
    }
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.18, 1.0), mat(accentColor, { roughness: 0.72 }));
    counter.position.set(0, 0.9, 0);
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.15, 24, 1, false, 0, Math.PI), mat(canopyColor, { roughness: 0.58 }));
    canopy.rotation.z = Math.PI / 2;
    canopy.position.set(0, 2.85, 0);
    stall.add(counter, canopy);
    for (let i = -1; i <= 1; i += 1) {
      const product = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.26, 1),
        mat(i === 0 ? '#f472b6' : i < 0 ? '#facc15' : '#34d399', { roughness: 0.55 }),
      );
      product.position.set(i * 0.75, 1.18, 0);
      stall.add(product);
    }
    scene.add(stall);
  };
  addMarketStall(-11.5, -2.5, 1.1, '#fde68a', '#92400e');
  addMarketStall(12.5, 7.5, -1.05, '#ddd6fe', '#6d28d9');

  // Info board near the fountain with zone directions.
  const infoBoard = new THREE.Group();
  infoBoard.position.set(5.4, 0, 5.4);
  infoBoard.rotation.y = -0.7;
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.7, 8), mat('#92400e', { roughness: 0.8 }));
    leg.position.set(side * 1.1, 0.85, 0);
    infoBoard.add(leg);
  }
  const infoTex = makeTextPanel('BẢN ĐỒ FITWORLD', ['Game Center ← Tây Bắc', 'Board Club → Đông Bắc', 'Fitness ↑ Bắc · Lounge & Shop ↓ Nam'], { bg: '#fffdf7', accent: '#10b981', w: 320, h: 210 });
  const infoPanel = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2, 0.12),
    [mat('#92400e'), mat('#92400e'), mat('#92400e'), mat('#92400e'),
      new THREE.MeshStandardMaterial({ map: infoTex, roughness: 0.6 }),
      mat('#92400e')],
  );
  infoPanel.position.y = 2.1;
  infoBoard.add(infoPanel);
  const infoRoof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 0.7, 4), mat('#10b981', { roughness: 0.55 }));
  infoRoof.position.y = 3.45;
  infoRoof.rotation.y = Math.PI / 4;
  infoBoard.add(infoRoof);
  scene.add(infoBoard);

  // Friendly NPCs (static cute characters with idle animation).
  const npcs = [];
  const addNpc = (x, z, name, avatarCfg, anim) => {
    const npc = createCuteAvatar(avatarCfg, { name, level: 5 });
    npc.position.set(x, 0, z);
    npc.rotation.y = Math.atan2(-x, -z); // face plaza center
    scene.add(npc);
    npcs.push({ mesh: npc, anim });
  };
  addNpc(-14, 6.5, 'Mia · NPC', { skinColor: '#fbd3b3', hairStyle: 'twin', hairColor: '#ec4899', topColor: '#fbbf24', bottomColor: '#8b5cf6', accessory: 'none' }, 'wave');
  addNpc(-12.5, -8.5, 'Leo · NPC', { skinColor: '#c9936d', hairStyle: 'spiky', hairColor: '#1e293b', topColor: '#34d399', bottomColor: '#334155', accessory: 'cap' }, 'cheer');

  // Street lamps along the paths (instanced pole + glowing orb).
  const lampSpots = [[-3, -6], [3, -6], [-6, 4], [6, 4], [-9, -10], [9, -10], [-14, 8], [14, 8], [0, -14], [-3, 11], [3, 11]];
  const lampPoleMat = mat('#475569', { roughness: 0.6 });
  const lampOrbMat = new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#f59e0b', emissiveIntensity: 0.45, roughness: 0.35 });
  lanternMats.push(lampOrbMat);
  const lampPoles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.1, 2.6, 8), lampPoleMat, lampSpots.length);
  const lampOrbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.26, 12, 10), lampOrbMat, lampSpots.length);
  const lampDummy = new THREE.Object3D();
  lampSpots.forEach(([lx, lz], i) => {
    lampDummy.position.set(lx, 1.3, lz);
    lampDummy.rotation.set(0, 0, 0);
    lampDummy.scale.setScalar(1);
    lampDummy.updateMatrix();
    lampPoles.setMatrixAt(i, lampDummy.matrix);
    lampDummy.position.set(lx, 2.75, lz);
    lampDummy.updateMatrix();
    lampOrbs.setMatrixAt(i, lampDummy.matrix);
  });
  scene.add(lampPoles, lampOrbs);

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

  // Strings of festival lanterns over the central plaza, hung on visible wires.
  const lanternMatsLocal = lanternMats;
  const lanternPositions = [[-8, 5.2, 2], [0, 6.0, 1], [8, 5.2, 2], [-6, 5.6, -7], [6, 5.6, -7]];
  const wireMat = mat('#94a3b8', { roughness: 0.6 });
  for (const [x, z] of [[-8, 2], [8, 2], [-6, -7], [6, -7]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 6.4, 8), wireMat);
    pole.position.set(x, 3.2, z);
    scene.add(pole);
  }
  lanternPositions.forEach(([x, y, z], index) => {
    const lm = new THREE.MeshStandardMaterial({ color: index % 2 ? '#fde047' : '#f9a8d4', emissive: index % 2 ? '#ca8a04' : '#db2777', emissiveIntensity: 0.35, roughness: 0.4 });
    lanternMatsLocal.push(lm);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), lm);
    lantern.position.set(x, y, z);
    scene.add(lantern);
  });

  // Rounded benches with armrests and legs, plus flower planters beside them.
  const benchMat = mat('#b45309', { roughness: 0.78 });
  const planterMat = mat('#f8fafc', { roughness: 0.65 });
  for (const [x, z, rot] of [[-5, 7, 0.3], [5, 7, -0.3], [-10, -3, 1.2], [10, -3, -1.2], [-13, 2, 1.9], [13, -8, -2.1]]) {
    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 0.72), benchMat);
    seat.position.y = 0.62;
    seat.castShadow = shadows;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.85, 0.16), benchMat);
    back.position.set(0, 1.06, -0.34);
    bench.add(seat, back);
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.6), mat('#78350f', { roughness: 0.8 }));
      leg.position.set(side * 1.05, 0.28, 0);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.7), benchMat);
      arm.position.set(side * 1.22, 0.86, 0);
      bench.add(leg, arm);
    }
    bench.position.set(x, 0, z);
    bench.rotation.y = rot;
    scene.add(bench);

    // Planter next to each bench
    const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.5, 12), planterMat);
    planter.position.set(x + Math.cos(rot) * 2, 0.25, z - Math.sin(rot) * 2);
    scene.add(planter);
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 1), mat(bushColor(x + z), { roughness: 0.75 }));
    bush.position.set(planter.position.x, 0.65, planter.position.z);
    scene.add(bush);
  }

  function bushColor(n) {
    return ['#f472b6', '#fbbf24', '#a78bfa'][Math.abs(Math.round(n)) % 3];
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

  return { gem, clouds, fountainDrops, fountainRipples, flowerInstances, updateDayNight, stars, starMat, npcs };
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
  worldMode = 'glb',
  onMove,
  onInteract,
}) {
  const mountRef = useRef(null);
  const [webglOk, setWebglOk] = useState(true);
  const [nearby, setNearby] = useState(null);
  const [glbStatus, setGlbStatus] = useState({ state: worldMode === 'glb' ? 'loading' : 'off', progress: 0, error: '' });
  const glbWorldRef = useRef(null);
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
    const camera = new THREE.PerspectiveCamera(58, (container.clientWidth || 800) / Math.max(1, container.clientHeight || 500), 0.1, 220);
    const { gem, clouds, fountainDrops, fountainRipples, flowerInstances, updateDayNight, starMat, npcs } = buildCuteWorld(scene, quality);

    // Lightweight glowing interactive zone beacons (visible in both GLB and procedural modes)
    const beaconGroup = new THREE.Group();
    const beaconMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.45, side: THREE.DoubleSide });
    for (const spot of LANDMARK_INTERACTIONS) {
      if (spot.action === 'npc' || spot.action === 'checkin') continue;
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.75, 24), beaconMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(spot.x, 0.08, spot.z);
      beaconGroup.add(ring);
    }
    scene.add(beaconGroup);

    // Load FitWorld_World.glb asynchronously when worldMode === 'glb'
    const abortController = new AbortController();
    glbWorldRef.current = null;
    if (worldMode === 'glb') {
      setGlbStatus({ state: 'loading', progress: 0, error: '' });
      // Snapshot non-sky/non-light/non-cloud children as procedural fallback group
      const proceduralObjects = scene.children.filter(
        (obj) => !obj.isLight && !obj.isPoints && obj !== beaconGroup && !clouds.includes(obj),
      );
      loadFitWorldGlb({
        url: FITWORLD_WORLD_GLB_URL,
        targetSpan: 112,
        shadows: quality === 'high',
        signal: abortController.signal,
        onProgress: (pct) => setGlbStatus({ state: 'loading', progress: pct, error: '' }),
      })
        .then((loaded) => {
          if (abortController.signal.aborted) {
            loaded.dispose();
            return;
          }
          proceduralObjects.forEach((obj) => { obj.visible = false; });
          scene.add(loaded.group);
          glbWorldRef.current = loaded;
          // Snap local player onto GLB ground height at spawn
          const lp = localPosRef.current;
          lp.y = loaded.sampleGroundY(lp.x, lp.z, 0);
          setGlbStatus({ state: 'ready', progress: 100, error: '' });
        })
        .catch((err) => {
          if (err?.name === 'AbortError') return;
          console.warn('[FitWorldScene] GLB fallback to procedural world:', err);
          setGlbStatus({ state: 'fallback', progress: 0, error: err?.message || 'Không thể tải GLB' });
        });
    } else {
      setGlbStatus({ state: 'off', progress: 0, error: '' });
    }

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
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) e.preventDefault();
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
    let appActive = true;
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
      if (!appActive) {
        raf = 0;
        return;
      }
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

      // Simple circular collision against the central fountain and zone
      // buildings in procedural mode (GLB mode walks freely over city terrain).
      if (!glbWorldRef.current) {
        const fountainRadius = 4.0;
        const distFromFountain = Math.hypot(lp.x, lp.z);
        if (distFromFountain < fountainRadius && distFromFountain > 0.001) {
          const push = fountainRadius / distFromFountain;
          lp.x *= push;
          lp.z *= push;
        }
        const solidSpots = WORLD_COLLIDERS;
        for (const [cx, cz, cr] of solidSpots) {
          const dx = lp.x - cx;
          const dz = lp.z - cz;
          const d = Math.hypot(dx, dz);
          if (d < cr && d > 0.001) {
            const push = cr / d;
            lp.x = cx + dx * push;
            lp.z = cz + dz * push;
          }
        }
      }

      // Gravity & jump (with GLB ground height sampling when active)
      const groundY = glbWorldRef.current
        ? glbWorldRef.current.sampleGroundY(lp.x, lp.z, lp.y)
        : 0;
      if (jumpRequestRef.current && lp.y <= groundY + 0.05) {
        lp.vy = 8.4;
      }
      jumpRequestRef.current = false;
      lp.vy -= 22 * dt;
      lp.y += lp.vy * dt;
      if (lp.y < groundY) {
        lp.y = groundY;
        lp.vy = 0;
      }

      const anim = lp.y > groundY + 0.15 ? 'jump' : running ? 'run' : moving ? 'walk' : 'idle';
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

      // Idle world life: gem float, drifting clouds, NPC animations.
      gem.rotation.y += dt * 1.1;
      gem.position.y = 3.2 + Math.sin(sec * 2.2) * 0.18;
      fountainDrops.forEach((drop, idx) => {
        const phase = (drop.userData.phase + sec * (0.24 + (idx % 4) * 0.018)) % 1;
        const angle = drop.userData.phase * Math.PI * 2 + idx * 0.37;
        const radius = 0.25 + phase * 1.55;
        drop.position.set(
          Math.cos(angle) * radius * (0.75 + phase * 0.25),
          0.78 + Math.sin(phase * Math.PI) * 2.55,
          Math.sin(angle) * radius * (0.75 + phase * 0.25),
        );
        drop.scale.setScalar(0.55 + Math.sin(phase * Math.PI) * 0.75);
      });
      fountainRipples.forEach((ripple) => {
        const phase = (ripple.userData.phase + sec * 0.11) % 1;
        const scale = 1 + phase * 1.25;
        ripple.scale.setScalar(scale);
        ripple.material.opacity = (1 - phase) * 0.42;
      });
      if (flowerInstances) {
        flowerInstances.rotation.y = Math.sin(sec * 0.16) * 0.025;
      }
      clouds.forEach((c, idx) => {
        c.position.x += dt * (0.45 + (idx % 3) * 0.18);
        if (c.position.x > 55) c.position.x = -55;
      });
      for (const npc of npcs) {
        animateCuteAvatar(npc.mesh, npc.anim, sec);
      }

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

      if (appActive) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    let active = true;
    let appStateListener;
    if (Capacitor.isNativePlatform()) {
      CapacitorApp.addListener('appStateChange', ({ isActive }) => {
        appActive = isActive;
        if (!appActive) {
          window.cancelAnimationFrame(raf);
          raf = 0;
          joystickRef.current = { x: 0, y: 0 };
          keysRef.current.clear();
        } else if (!raf) {
          lastTime = performance.now();
          raf = window.requestAnimationFrame(tick);
        }
      }).then((listener) => {
        if (active) appStateListener = listener;
        else void listener.remove();
      }).catch((error) => {
        console.error('[FitWorldScene] Không thể theo dõi trạng thái ứng dụng:', error);
      });
    }

    return () => {
      active = false;
      abortController.abort();
      if (glbWorldRef.current) {
        glbWorldRef.current.dispose();
        glbWorldRef.current = null;
      }
      void appStateListener?.remove();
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
      for (const npc of npcs) {
        scene.remove(npc.mesh);
        disposeAvatar(npc.mesh);
      }
      renderer.dispose();
    };
  }, [quality, worldMode]);

  // Mobile virtual joystick handlers
  const handleJoyEnd = () => {
    joystickRef.current = { x: 0, y: 0 };
  };
  const handlePadStart = (x, y, event) => {
    event.preventDefault();
    if (event.pointerId != null) event.currentTarget.setPointerCapture?.(event.pointerId);
    joystickRef.current = { x, y };
  };
  const handlePadKeyStart = (x, y, event) => {
    if (![' ', 'Enter'].includes(event.key)) return;
    handlePadStart(x, y, event);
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

      {glbStatus.state === 'loading' && (
        <div className="fw-glb-loading" role="status" aria-live="polite">
          <span>Đang tải bản đồ 3D (.glb)… {glbStatus.progress}%</span>
        </div>
      )}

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
      <div className="fw-mobile-controls" aria-label="Điều khiển nhân vật">
        <div className="fw-touch-pad" role="group" aria-label="Giữ nút để di chuyển">
          <button type="button" className="fw-pad-up" aria-label="Di chuyển lên" onPointerDown={(event) => handlePadStart(0, -1, event)} onPointerUp={handleJoyEnd} onPointerCancel={handleJoyEnd} onLostPointerCapture={handleJoyEnd} onKeyDown={(event) => handlePadKeyStart(0, -1, event)} onKeyUp={handleJoyEnd}>↑</button>
          <button type="button" className="fw-pad-left" aria-label="Di chuyển sang trái" onPointerDown={(event) => handlePadStart(-1, 0, event)} onPointerUp={handleJoyEnd} onPointerCancel={handleJoyEnd} onLostPointerCapture={handleJoyEnd} onKeyDown={(event) => handlePadKeyStart(-1, 0, event)} onKeyUp={handleJoyEnd}>←</button>
          <span className="fw-pad-center" aria-hidden="true"><Joystick size={17} /></span>
          <button type="button" className="fw-pad-right" aria-label="Di chuyển sang phải" onPointerDown={(event) => handlePadStart(1, 0, event)} onPointerUp={handleJoyEnd} onPointerCancel={handleJoyEnd} onLostPointerCapture={handleJoyEnd} onKeyDown={(event) => handlePadKeyStart(1, 0, event)} onKeyUp={handleJoyEnd}>→</button>
          <button type="button" className="fw-pad-down" aria-label="Di chuyển xuống" onPointerDown={(event) => handlePadStart(0, 1, event)} onPointerUp={handleJoyEnd} onPointerCancel={handleJoyEnd} onLostPointerCapture={handleJoyEnd} onKeyDown={(event) => handlePadKeyStart(0, 1, event)} onKeyUp={handleJoyEnd}>↓</button>
        </div>
        <div className="fw-mobile-btns">
          <button type="button" className="fw-jump-button" onClick={() => { jumpRequestRef.current = true; }}><span>⤒</span> Nhảy</button>
          {nearby && <button type="button" className="is-primary" onClick={() => onInteract?.(nearby)}><span aria-hidden="true">✦</span> Mở</button>}
        </div>
      </div>

      <div className="fw-controls-hint">
        <span className="fw-controls-hint-title"><Joystick size={14} /> Điều khiển</span>
        <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> di chuyển <i>·</i> <kbd>Shift</kbd> chạy <i>·</i> <kbd>Space</kbd> nhảy</span>
        <span>Kéo để xoay camera <i>·</i> <kbd>E</kbd> tương tác</span>
      </div>
    </div>
  );
}

export default FitWorldScene;
