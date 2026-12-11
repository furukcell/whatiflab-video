// usage: node render_stills.mjs outdir f1 f2 f3 ...   (bir kez bundle eder, birden çok kare basar)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path'; import fs from 'fs';
const [outdir, ...frames] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), onProgress: () => {} });
const browserExecutable = process.env.REMOTION_BROWSER || undefined;
const comp = await selectComposition({ serveUrl, id: 'Main', browserExecutable, chromiumOptions: { gl: 'swangle' } });
for (const f of frames) {
  await renderStill({ composition: comp, serveUrl, frame: Number(f), output: path.join(outdir, `f${String(f).padStart(5, '0')}.png`), browserExecutable, chromiumOptions: { gl: 'swangle' }, scale: 0.4 });
  console.log('ok', f);
}
