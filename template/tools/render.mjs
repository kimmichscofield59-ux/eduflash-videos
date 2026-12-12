// EduFlash : rendu Remotion.
// node tools/render.mjs stills  -> images de contrôle (milieu + fin de chaque scène) dans out/stills
// node tools/render.mjs video [cours-h ...] -> MP4 dans out/
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell';
const mode = process.argv[2] || 'stills';
const only = process.argv.slice(3);
const variants = only.length ? only : ['cours-h', 'cours-v', 'exercice-h', 'exercice-v'];
fs.mkdirSync(path.join(root, 'out/stills'), { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public') });
for (const v of variants) {
  const inputProps = { data: `day/${v}.json` };
  const comp = await selectComposition({ serveUrl, id: 'EduFlash', inputProps, browserExecutable });
  const day = JSON.parse(fs.readFileSync(path.join(root, 'public/day', `${v}.json`), 'utf8'));
  if (mode === 'stills') {
    for (const sc of day.scenes) {
      for (const [tag, tt] of [['mid', (sc.start + sc.end) / 2], ['end', sc.end - 0.3]]) {
        const frame = Math.min(comp.durationInFrames - 1, Math.round(tt * 30));
        const output = path.join(root, 'out/stills', `${v}-${sc.id}-${tag}.png`);
        await renderStill({ composition: comp, serveUrl, inputProps, frame, output, browserExecutable, scale: 0.5 });
      }
    }
    console.log('stills', v);
  } else {
    const output = path.join(root, 'out', `${v}.mp4`);
    await renderMedia({
      composition: comp, serveUrl, codec: 'h264', inputProps, outputLocation: output, browserExecutable,
      concurrency: 4, crf: 20, audioCodec: 'aac', audioBitrate: '192k',
      onProgress: ({ progress }) => { if (Math.round(progress * 100) % 20 === 0) process.stdout.write(`${v} ${Math.round(progress * 100)}%\n`); },
    });
    console.log('rendu', output);
  }
}
