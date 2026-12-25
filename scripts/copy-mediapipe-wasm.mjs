// Copies the MediaPipe vision WASM runtime into public/ so the app serves it
// from the same origin. This avoids relying on a third-party CDN (and the
// Content-Security-Policy / network failures that come with it).
import { cp, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(projectRoot, 'node_modules/@mediapipe/tasks-vision/wasm');
const target = resolve(projectRoot, 'public/mediapipe-wasm');

await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
console.log(`[mediapipe-wasm] copied runtime into ${target}`);
