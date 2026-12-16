import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

let loaded: Promise<unknown> | null = null;
export const ensureFonts = () => {
  if (!loaded) {
    loaded = Promise.all([
      loadFont({ family: "Inter", url: staticFile("fonts/Inter-Variable-latin.woff2"), weight: "100 900" }),
      loadFont({ family: "Manrope", url: staticFile("fonts/Manrope-Variable-latin.woff2"), weight: "200 800" }),
      loadFont({ family: "Plus Jakarta Sans", url: staticFile("fonts/PlusJakartaSans-Variable-latin.woff2"), weight: "200 800" }),
      loadFont({ family: "JetBrains Mono", url: staticFile("fonts/JetBrainsMono-Variable-latin.woff2"), weight: "100 800" }),
    ]);
  }
  return loaded;
};
