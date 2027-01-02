import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cp, mkdir, stat } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import mockApiPlugin from './vite.mock-plugin.mjs';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const wasmSource = resolve(projectRoot, 'node_modules/@mediapipe/tasks-vision/wasm');
const wasmTarget = resolve(projectRoot, 'public/mediapipe-wasm');
const unitySource = resolve(projectRoot, 'artifacts/FitWorld/WebGLBuild');
const unityTarget = resolve(projectRoot, 'public/fitworld/unity');

async function copyMediaPipeWasm() {
  await mkdir(wasmTarget, { recursive: true });
  await cp(wasmSource, wasmTarget, { recursive: true });
}

async function copyFitWorldUnityBuild() {
  try {
    await stat(resolve(unitySource, 'index.html'));
    await mkdir(resolve(projectRoot, 'public/fitworld'), { recursive: true });
    await cp(unitySource, unityTarget, { recursive: true, force: true });
  } catch (error) {
    console.warn('[fitworld-unity] WebGL build missing; Unity gameplay will not be bundled:', error.message);
  }
}

// The build output directory is `public/`, so Vite cannot use it as `publicDir`.
// This plugin copies the MediaPipe WASM runtime and Unity WebGL build for dev and after build.
function mediapipeWasmPlugin() {
  return {
    name: 'fitbody-mediapipe-wasm',
    async buildStart() {
      await Promise.all([copyMediaPipeWasm(), copyFitWorldUnityBuild()]);
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.startsWith('/mediapipe-wasm/')) {
          await copyMediaPipeWasm();
        }
        next();
      });
    },
    async closeBundle() {
      await Promise.all([copyMediaPipeWasm(), copyFitWorldUnityBuild()]);
    },
  };
}

export default defineConfig({
  plugins: [react(), mediapipeWasmPlugin(), ...(process.env.FW_MOCK_API ? [mockApiPlugin()] : [])],
  publicDir: false,
  build: {
    outDir: 'public',
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replaceAll('\\', '/');
          if (normalizedId.includes('/node_modules/react/') || normalizedId.includes('/node_modules/react-dom/') || normalizedId.includes('/node_modules/scheduler/')) {
            return 'react-vendor';
          }
          if (normalizedId.includes('/node_modules/firebase/firestore/') || normalizedId.includes('/node_modules/@firebase/firestore/')) {
            return 'firebase-firestore-vendor';
          }
          if (normalizedId.includes('/node_modules/firebase/auth/') || normalizedId.includes('/node_modules/@firebase/auth/')) {
            return 'firebase-auth-vendor';
          }
          if (normalizedId.includes('/node_modules/firebase/') || normalizedId.includes('/node_modules/@firebase/')) {
            return 'firebase-shared-vendor';
          }
          if (normalizedId.includes('/node_modules/lucide-react/')) {
            return 'icons-vendor';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    host: '127.0.0.1',
    proxy: process.env.FW_MOCK_API ? {} : {
      '/api': 'http://127.0.0.1:3000',
      '/ws': {
        target: 'ws://127.0.0.1:3000',
        ws: true,
      },
    },
  },
  optimizeDeps: {
    exclude: ['@mediapipe/tasks-vision'],
  },
});
