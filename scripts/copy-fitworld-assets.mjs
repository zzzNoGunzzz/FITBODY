// Copies FitWorld GLB 3D assets from artifacts/FitWorld into public/fitworld/
// so both Vite dev server and Express production server serve them from `/fitworld/`.
import { cp, mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(projectRoot, 'artifacts/FitWorld/FitWorld_World.glb');
const targetDir = resolve(projectRoot, 'public/fitworld');
const target = resolve(targetDir, 'FitWorld_World.glb');

export async function copyFitWorldAssets() {
  try {
    const srcStat = await stat(source);
    await mkdir(targetDir, { recursive: true });
    let needsCopy = true;
    try {
      const dstStat = await stat(target);
      if (dstStat.size === srcStat.size && dstStat.mtimeMs >= srcStat.mtimeMs) {
        needsCopy = false;
      }
    } catch {
      needsCopy = true;
    }
    if (needsCopy) {
      await cp(source, target);
      console.log(`[fitworld-assets] copied FitWorld_World.glb -> ${target}`);
    }
  } catch (err) {
    console.warn('[fitworld-assets] FitWorld_World.glb not found, skipping copy:', err.message);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await copyFitWorldAssets();
}
