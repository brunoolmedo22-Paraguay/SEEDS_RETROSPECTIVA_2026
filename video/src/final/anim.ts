// Utilitários de animação do filme (determinísticos por frame).
import { Easing } from "remotion";

const EZ = Easing.bezier(0.45, 0, 0.2, 1);

/** Posição ao longo de pontos-chave [frame, x, y], com aceleração suave entre eles. */
export const along = (f: number, keys: [number, number, number][]): [number, number] => {
  if (f <= keys[0][0]) return [keys[0][1], keys[0][2]];
  for (let i = 0; i < keys.length - 1; i++) {
    const [f0, x0, y0] = keys[i], [f1, x1, y1] = keys[i + 1];
    if (f < f1) { const t = EZ((f - f0) / (f1 - f0)); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; }
  }
  const k = keys[keys.length - 1]; return [k[1], k[2]];
};

/** Pressão de clique (0…1) em torno de cada frame de clique. */
export const press = (f: number, clicks: number[]) =>
  Math.max(0, ...clicks.map((c) => (f < c - 4 || f > c + 6 ? 0 : f <= c ? (f - (c - 4)) / 4 : 1 - (f - c) / 6)));

/** Contagem progressiva de um valor já formatado em pt-BR ("R$ 1.038,31", "14,5 s", "1.540"). t = 1 → texto original. */
export const countStr = (s: string, t: number) => {
  if (t >= 1) return s;
  const m = s.match(/\d[\d.]*(,\d+)?/);
  if (!m) return s;
  const dec = m[1] ? m[1].length - 1 : 0;
  const v = parseFloat(m[0].replace(/\./g, "").replace(",", "."));
  const cur = (v * t).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return s.slice(0, m.index) + cur + s.slice(m.index! + m[0].length);
};
