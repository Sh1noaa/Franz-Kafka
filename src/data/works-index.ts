import type {
  LiteraryPeriod,
  LiteraryWork,
  WorkCategory,
} from "@/types/archive";
import { KAFKA_NOVELS_AND_MAJOR } from "./works-novels";
import { KAFKA_STORIES } from "./works-stories";
import { KAFKA_PARABLES_AND_ESSAYS } from "./works-parables-essays";

export const WORK_CATEGORY_LABELS: Record<WorkCategory, string> = {
  "novel-anumerta": "Novel Anumerta",
  novela: "Novela",
  cerpen: "Cerita Pendek",
  parabel: "Parabel & Fragmen",
  "surat-otobiografi": "Surat Otobiografis",
  "esai-hukum": "Esai & Sketsa",
};

export const LITERARY_PERIOD_LABELS: Record<LiteraryPeriod, string> = {
  "awal-praha-1904-1911": "Awal Praha (1904 sampai 1911)",
  "terobosan-1912-1915": "Terobosan Kreatif (1912 sampai 1915)",
  "masa-perang-zurau-1916-1919": "Perang & Zürau (1916 sampai 1919)",
  "tahun-akhir-1920-1924": "Tahun-Tahun Akhir (1920 sampai 1924)",
};

export const ALL_LITERARY_WORKS: LiteraryWork[] = [
  ...KAFKA_NOVELS_AND_MAJOR,
  ...KAFKA_STORIES,
  ...KAFKA_PARABLES_AND_ESSAYS,
];

const WORK_BY_ID_MAP = new Map<string, LiteraryWork>(
  ALL_LITERARY_WORKS.map((work) => [work.id, work])
);

export function getWorkById(id: string): LiteraryWork | undefined {
  return WORK_BY_ID_MAP.get(id);
}
