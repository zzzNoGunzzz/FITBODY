import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { cp, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import mockApiPlugin from './vite.mock-plugin.mjs';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const wasmSource = resolve(projectRoot, 'node_modules/@mediapipe/tasks-vision/wasm');
const wasmTarget = resolve(projectRoot, 'public/mediapipe-wasm');

async function copyMediaPipeWasm() {
  await mkdir(wasmTarget, { recursive: true });
  await cp(wasmSource, wasmTarget, { recursive: true });
}

// The build output directory is `public/`, so Vite cannot use it as `publicDir`.
// This plugin copies the MediaPipe WASM runtime both for dev and after build.
function mediapipeWasmPlugin() {
  return {
    name: 'fitbody-mediapipe-wasm',
    async buildStart() {
      await copyMediaPipeWasm();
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
      await copyMediaPipeWasm();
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
