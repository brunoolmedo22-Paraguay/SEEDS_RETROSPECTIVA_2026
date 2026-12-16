import { Config } from "@remotion/cli/config";

// 16:9 · 1920×1080 · 30 fps. H.264 de alta qualidade para revisão.
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setCodec("h264");
Config.setCrf(18);
Config.setPixelFormat("yuv420p");
Config.setConcurrency(4);
// Em ambiente sem download do Chrome Headless Shell, aponte para um Chromium local:
//   REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell npx remotion render …
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
