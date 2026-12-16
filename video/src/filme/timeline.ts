import TL from "./timeline.json";

export type Hit = { f: number; tipo: string; ate?: number };
export type Cena = { id: string; still: string | null; dur: number; saida: "apple" | "cross" | null; trans?: number; drift: number; hits: Hit[] };
export const CENAS = TL.cenas as Cena[];
export const transDe = (c: Cena) => (c.saida ? c.trans ?? TL.trans : 0);
/** Início absoluto de cada cena (as transições se sobrepõem às cenas vizinhas). */
export const INICIOS = CENAS.reduce<number[]>((a, c, i) => (i === 0 ? [0] : [...a, a[i - 1] + CENAS[i - 1].dur - transDe(CENAS[i - 1])]), []);
export const TOTAL = INICIOS[CENAS.length - 1] + CENAS[CENAS.length - 1].dur;
export const durDoStill = (still: string) => CENAS.find((c) => c.still === still)?.dur ?? 120;
