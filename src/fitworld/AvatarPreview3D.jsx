// Rotating 3D avatar preview for the FitWorld Avatar Shop.
// Renders the same procedural cute avatar used in the world, in a small
// dedicated scene with a soft studio-light look. Drag to rotate.

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createCuteAvatar, animateCuteAvatar, disposeAvatar } from './createCuteAvatar.js';

export default function AvatarPreview3D({ avatar, height = 340 }) {
  const mountRef = useRef(null);
  const avatarRef = useRef(avatar);
  avatarRef.current = avatar;

  // Rebuild mesh when the avatar config changes (live preview).
  useEffect(() => {
    const entry = mountRef.current;
    if (!entry?._fw) return;
    const { scene, meshHolder } = entry._fw;
    if (!meshHolder) return;
    const prevRot = meshHolder.rotation.y;
    meshHolder.clear();
    const mesh = createCuteAvatar(avatarRef.current, { name: '', level: 1, isSelf: true });
    // Hide the nameplate for the shop preview (no name shown here).
    mesh.traverse((o) => { if (o.isSprite) o.visible = false; });
    meshHolder.add(mesh);
    meshHolder.rotation.y = prevRot;
    entry._fw.mesh = mesh;
  }, [avatar]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    const w = container.clientWidth || 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / height, 0.1, 30);
    camera.position.set(0, 2.1, 5.4);
    camera.lookAt(0, 1.5, 0);

    scene.add(new THREE.HemisphereLight('#ffffff', '#bae6fd', 1.35));
    const key = new THREE.DirectionalLight('#fff7ed', 1.5);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight('#a5f3fc', 0.7);
    rim.position.set(-4, 3, -3);
    scene.add(rim);

    // Soft pedestal disc
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 1.7, 0.24, 28),
      new THREE.MeshStandardMaterial({ color: '#e0f2fe', roughness: 0.6 }),
    );
    pedestal.position.y = -0.12;
    scene.add(pedestal);

    const meshHolder = new THREE.Group();
    scene.add(meshHolder);
    const mesh = createCuteAvatar(avatarRef.current, { name: '', level: 1, isSelf: true });
    mesh.traverse((o) => { if (o.isSprite) o.visible = false; });
    meshHolder.add(mesh);

    container._fw = { scene, meshHolder, mesh };

    // Drag to rotate + gentle auto-spin when idle
    let dragging = false;
    let lastX = 0;
    let idleSpin = true;
    const onDown = (e) => { dragging = true; idleSpin = false; lastX = e.clientX; };
    const onMove = (e) => {
      if (!dragging) return;
      meshHolder.rotation.y += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const onUp = () => { dragging = false; };
    container.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const sec = (now - start) / 1000;
      if (idleSpin) meshHolder.rotation.y += 0.006;
      animateCuteAvatar(mesh, 'idle', sec);
      mesh.position.y = Math.sin(sec * 1.6) * 0.045;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      container.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposeAvatar(mesh);
      pedestal.geometry.dispose();
      pedestal.material.dispose();
      renderer.dispose();
      if (container._fw) delete container._fw;
    };
  }, [height]);

  return (
    <div className="fw-avatar-preview" style={{ height }}>
      <div ref={mountRef} className="fw-avatar-preview-canvas" />
      <span className="fw-avatar-preview-hint">Kéo để xoay nhân vật</span>
    </div>
  );
}