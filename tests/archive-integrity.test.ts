import { describe, expect, it } from "vitest";
import { ALL_LITERARY_WORKS } from "@/data/works-index";
import { ALL_ZURAU_APHORISMS } from "@/data/zurau-index";
import { ARCHIVAL_LETTERS } from "@/data/correspondence-archive";
import { PHILOSOPHICAL_CONCEPTS } from "@/data/philosophy-concepts";
import { THINKER_DIALOGUES } from "@/data/philosopher-dialogues";
import {
  BIOGRAPHY_CHAPTERS,
  CIRCADIAN_SLOTS,
  COLUMN_SUIT_HOTSPOTS,
  NIGHT_CUP_HOTSPOTS,
  PRAGUE_WINDOW_HOTSPOTS,
  YOUNG_ATELIER_HOTSPOTS,
} from "@/data/biography-circadian";
import { BUREAUCRACY_DOSSIERS } from "@/data/bureaucracy-dossiers";
import { PRAGUE_LANDMARKS } from "@/data/prague-landmarks";
import {
  CHRONOLOGY_MILESTONES,
  MAX_BROD_TESTAMENT_EXHIBITS,
} from "@/data/chronology-events";
import { GERMAN_LEXICON_ENTRIES } from "@/data/german-lexicon";
import { SCHOLARLY_QUESTIONS } from "@/data/scholarly-questions";

describe("Integritas Basis Data Monografi Franz Kafka", () => {
  it("memuat 22 karya sastra unik beserta kutipan dwibahasa dan struktur bab", () => {
    expect(ALL_LITERARY_WORKS.length).toBe(22);
    const ids = new Set(ALL_LITERARY_WORKS.map((w) => w.id));
    expect(ids.size).toBe(22);

    for (const work of ALL_LITERARY_WORKS) {
      expect(work.philosophicalExegesis.length).toBeGreaterThanOrEqual(3);
      expect(work.structuralAnatomy.length).toBeGreaterThanOrEqual(3);
      expect(work.excerpts.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("memuat rangkaian Aforisme Zürau #1 sampai #109 berurutan", () => {
    expect(ALL_ZURAU_APHORISMS.length).toBeGreaterThanOrEqual(105);
    expect(ALL_ZURAU_APHORISMS[0].numericOrder).toBe(1);
    expect(ALL_ZURAU_APHORISMS[ALL_ZURAU_APHORISMS.length - 1].numericOrder).toBe(109);
  });

  it("memuat 28 surat historis antara 1902 hingga 1924", () => {
    expect(ARCHIVAL_LETTERS.length).toBe(28);
    for (const letter of ARCHIVAL_LETTERS) {
      expect(letter.year).toBeGreaterThanOrEqual(1902);
      expect(letter.year).toBeLessThanOrEqual(1924);
    }
  });

  it("memuat 16 konsep filsafat dengan tautan graf yang seluruhnya valid", () => {
    expect(PHILOSOPHICAL_CONCEPTS.length).toBe(16);
    const validIds = new Set(PHILOSOPHICAL_CONCEPTS.map((c) => c.id));
    for (const concept of PHILOSOPHICAL_CONCEPTS) {
      expect(concept.coordinates.x).toBeGreaterThanOrEqual(40);
      expect(concept.coordinates.x).toBeLessThanOrEqual(960);
      for (const rel of concept.relatedConceptIds) {
        expect(validIds.has(rel)).toBe(true);
      }
    }
  });

  it("memuat 12 dialog pemikir, 12 slot sirkadian, 8 bab biografi, dan 4 set hotspot foto", () => {
    expect(THINKER_DIALOGUES.length).toBe(12);
    expect(CIRCADIAN_SLOTS.length).toBe(12);
    expect(BIOGRAPHY_CHAPTERS.length).toBe(8);
    expect(COLUMN_SUIT_HOTSPOTS.length).toBe(4);
    expect(YOUNG_ATELIER_HOTSPOTS.length).toBe(4);
    expect(NIGHT_CUP_HOTSPOTS.length).toBe(4);
    expect(PRAGUE_WINDOW_HOTSPOTS.length).toBe(4);
  });

  it("memuat berkas hukum, 20 lokasi Praha, kronologi lengkap, glosarium, dan 18 pertanyaan", () => {
    expect(BUREAUCRACY_DOSSIERS.length).toBeGreaterThanOrEqual(12);
    expect(PRAGUE_LANDMARKS.length).toBe(20);
    expect(CHRONOLOGY_MILESTONES.length).toBeGreaterThanOrEqual(60);
    expect(MAX_BROD_TESTAMENT_EXHIBITS.length).toBe(3);
    expect(GERMAN_LEXICON_ENTRIES.length).toBe(36);
    expect(SCHOLARLY_QUESTIONS.length).toBe(18);
  });
});
