import type { ZurauAphorism } from "@/types/archive";
import { ZURAU_APHORISMS_PART_1 } from "./zurau-aphorisms-part1";
import { ZURAU_APHORISMS_PART_2 } from "./zurau-aphorisms-part2";

export const ZURAU_THEME_LABELS: Record<ZurauAphorism["theme"], string> = {
  "kesabaran-dan-dosa": "Kesabaran & Dosa Asal",
  "jalan-dan-tujuan": "Jalan & Tujuan",
  "kebenaran-dan-kebohongan": "Kebenaran & Tipuan",
  "keterasingan-dan-dunia": "Keterasingan & Dunia",
  "waktu-dan-keabadian": "Waktu & Keabadian",
  "iman-dan-ketidakpastian": "Iman & Yang Tak Terhancurkan",
};

export const ALL_ZURAU_APHORISMS: ZurauAphorism[] = [
  ...ZURAU_APHORISMS_PART_1,
  ...ZURAU_APHORISMS_PART_2,
].sort((a, b) => a.numericOrder - b.numericOrder);
