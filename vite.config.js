import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cp, mkdir, stat } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import mockApiPlugin from './vite.mock-plugin.mjs';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const wasmSource = resolve(projectRoot, 'node_modules/@mediapipe/tasks-vision/wasm');
const wasmTarget = resolve(projectRoot, 'public/mediapipe-wasm');
const glbSource = resolve(projectRoot, 'artifacts/FitWorld/FitWorld_World.glb');
const glbTarget = resolve(projectRoot, 'public/fitworld/FitWorld_World.glb');

async function copyMediaPipeWasm() {
  await mkdir(wasmTarget, { recursive: true });
  await cp(wasmSource, wasmTarget, { recursive: true });
}

async function copyFitWorldGlb() {
  try {
    const srcStat = await stat(glbSource);
    await mkdir(resolve(projectRoot, 'public/fitworld'), { recursive: true });
    let needsCopy = true;
    try {
      const dstStat = await stat(glbTarget);
      if (dstStat.size === srcStat.size && dstStat.mtimeMs >= srcStat.mtimeMs) {
        needsCopy = false;
      }
    } catch {
      needsCopy = true;
    }
    if (needsCopy) {
      await cp(glbSource, glbTarget);
    }
  } catch {
    /* optional if GLB not present */
  }
}

// The build output directory is `public/`, so Vite cannot use it as `publicDir`.
// This plugin copies the MediaPipe WASM runtime and FitWorld GLB both for dev and after build.
function mediapipeWasmPlugin() {
  return {
    name: 'fitbody-mediapipe-wasm',
    async buildStart() {
      await Promise.all([copyMediaPipeWasm(), copyFitWorldGlb()]);
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.startsWith('/mediapipe-wasm/')) {
          await copyMediaPipeWasm();
        } else if (request.url?.startsWith('/fitworld/')) {
          await copyFitWorldGlb();
        }
        next();
      });
    },
    async closeBundle() {
      await Promise.all([copyMediaPipeWasm(), copyFitWorldGlb()]);
    },
  };
}

export default defineConfig({
  plugins: [react(), mediapipeWasmPlugin(), ...(process.env.FW_MOCK_API ? [mockApiPlugin()] : [])],
  publicDir: false,
  build: {
    outDir: 'public',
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
