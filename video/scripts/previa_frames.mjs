// Prévia rápida: renderiza vários frames do filme com um único bundle.
// Uso (a partir de video/): node scripts/previa_frames.mjs <saida_dir> <escala> <frame> [frame…]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const [out, scale, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_BROWSER || null;
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "Filme", browserExecutable });
for (const fr of frames) {
  await renderStill({ composition, serveUrl, output: `${out}/f${String(fr).padStart(5, "0")}.png`, frame: Number(fr), scale: Number(scale), browserExecutable });
  console.log("ok", fr);
}
