import { createReadStream, cpSync, existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function unityAvatarAssets() {
  const projectRoot = process.cwd();
  const unityBuildDirectory = resolve(projectRoot, 'UnityAvatar', 'WebGLBuild');
  const outputDirectory = resolve(projectRoot, 'public', 'unity-avatar');
  const contentTypes = {
    '.data': 'application/octet-stream',
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.wasm': 'application/wasm',
  };

  return {
    name: 'fitbody-unity-avatar',
    configureServer(server) {
      server.middlewares.use('/unity-avatar', (request, response, next) => {
        if (!existsSync(unityBuildDirectory)) return next();

        let requestPath;
        try {
          requestPath = decodeURIComponent((request.url || '/').split('?')[0]);
        } catch {
          response.statusCode = 400;
          response.end('Invalid asset path');
          return;
        }

        const requestedFile = resolve(unityBuildDirectory, `.${requestPath}`);
        if (!requestedFile.startsWith(`${unityBuildDirectory}${sep}`) && requestedFile !== resolve(unityBuildDirectory, 'index.html')) {
          response.statusCode = 403;
          response.end('Forbidden');
          return;
        }
        const filePath = existsSync(requestedFile) && statSync(requestedFile).isDirectory()
          ? resolve(requestedFile, 'index.html')
          : requestedFile;
        if (!existsSync(filePath) || !statSync(filePath).isFile()) return next();

        const fileStats = statSync(filePath);
        response.setHeader('Content-Type', contentTypes[extname(filePath)] || 'application/octet-stream');
        response.setHeader('Content-Length', fileStats.size);
        response.setHeader('Cache-Control', 'no-store');
        if (request.method === 'HEAD') {
          response.statusCode = 200;
          response.end();
          return;
        }
        createReadStream(filePath).on('error', next).pipe(response);
      });
    },
    closeBundle() {
      if (!existsSync(resolve(unityBuildDirectory, 'index.html'))) {
        throw new Error('Unity WebGL build is missing. Build UnityAvatar before running the production build.');
      }
      cpSync(unityBuildDirectory, outputDirectory, { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), unityAvatarAssets()],
  publicDir: false,
  build: {
    outDir: 'public',
  },
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3000',
    },
  },
});
