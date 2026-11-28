/**
 * Penyimpanan Buku Catatan Studi Pembaca & Generator Kutipan Ilmiah
 * Mengikuti aturan client-localstorage-schema (versi eksplisit & validasi aman).
 */

import type { StudyNoteItem } from "@/types/archive";

const STORAGE_KEY = "franz_kafka_monograph_notes_v1";

interface StoredNotebookPayload {
  schemaVersion: 1;
  savedIds: string[];
  notes: StudyNoteItem[];
}

let memoryCache: StoredNotebookPayload | null = null;

function createDefaultPayload(): StoredNotebookPayload {
  return {
    schemaVersion: 1,
    savedIds: [],
    notes: [],
  };
}

export function readNotebookStorage(): StoredNotebookPayload {
  if (typeof window === "undefined") {
    return createDefaultPayload();
  }
  if (memoryCache) {
    return memoryCache;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryCache = createDefaultPayload();
      return memoryCache;
    }
    const parsed = JSON.parse(raw) as Partial<StoredNotebookPayload>;
    if (
      parsed.schemaVersion !== 1 ||
      !Array.isArray(parsed.savedIds) ||
      !Array.isArray(parsed.notes)
    ) {
      memoryCache = createDefaultPayload();
      return memoryCache;
    }
    memoryCache = {
      schemaVersion: 1,
      savedIds: parsed.savedIds.filter((item): item is string => typeof item === "string"),
      notes: parsed.notes.filter(
        (n): n is StudyNoteItem =>
          Boolean(n && typeof n.id === "string" && typeof n.personalReflection === "string")
      ),
    };
    return memoryCache;
  } catch {
    memoryCache = createDefaultPayload();
    return memoryCache;
  }
}

function commitNotebookStorage(payload: StoredNotebookPayload): void {
  memoryCache = payload;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Tetap simpan di memori sesi bila kuota penyimpanan penuh
  }
}

export function toggleBookmarkId(itemId: string): string[] {
  const current = readNotebookStorage();
  const exists = current.savedIds.includes(itemId);
  const nextIds = exists
    ? current.savedIds.filter((id) => id !== itemId)
    : [...current.savedIds, itemId];

  commitNotebookStorage({
    ...current,
    savedIds: nextIds,
  });
  return nextIds;
}

export function addStudyNote(
  draft: Omit<StudyNoteItem, "id" | "createdAtIso">
): StudyNoteItem[] {
  const cleanedReflection = draft.personalReflection.replace(/\u2014/g, ":").trim();
  const current = readNotebookStorage();
  const newItem: StudyNoteItem = {
    ...draft,
    personalReflection: cleanedReflection,
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAtIso: new Date().toISOString(),
  };
  const nextNotes = [newItem, ...current.notes];
  commitNotebookStorage({
    ...current,
    notes: nextNotes,
  });
  return nextNotes;
}

export function deleteStudyNote(noteId: string): StudyNoteItem[] {
  const current = readNotebookStorage();
  const nextNotes = current.notes.filter((n) => n.id !== noteId);
  commitNotebookStorage({
    ...current,
    notes: nextNotes,
  });
  return nextNotes;
}

export function clearNotebookCacheForTest(): void {
  memoryCache = null;
}

export type CitationStyle = "apa" | "mla" | "chicago" | "catatan-kaki-id";

export function formatAcademicCitation(
  style: CitationStyle,
  params: {
    germanTitle: string;
    indonesianTitle: string;
    yearPublished: string;
    publisher: string;
  }
): string {
  const { germanTitle, indonesianTitle, yearPublished, publisher } = params;
  switch (style) {
    case "apa":
      return `Kafka, F. (${yearPublished}). ${germanTitle} [${indonesianTitle}]. ${publisher}.`;
    case "mla":
      return `Kafka, Franz. ${germanTitle} (${indonesianTitle}). ${publisher}, ${yearPublished}.`;
    case "chicago":
      return `Kafka, Franz. ${germanTitle}: ${indonesianTitle}. ${publisher}, ${yearPublished}.`;
    case "catatan-kaki-id":
      return `Franz Kafka, ${indonesianTitle} (${germanTitle}), (${publisher}, ${yearPublished}).`;
  }
}

export function serializeNotesToMarkdown(notes: StudyNoteItem[]): string {
  const lines: string[] = [
    "# Catatan Studi Monografi Franz Kafka",
    "",
    `Jumlah catatan tersimpan: ${notes.length}`,
    "",
  ];

  for (const item of notes) {
    lines.push(`## [${item.referenceCode}] ${item.referenceTitle}`);
    lines.push(`- Kategori: ${item.tag}`);
    lines.push(`- Tautan Seksi: ${item.sectionAnchor}`);
    lines.push(`- Waktu Catat: ${item.createdAtIso}`);
    lines.push("");
    lines.push(item.personalReflection);
    lines.push("");
  }

  return lines.join("\n");
}
