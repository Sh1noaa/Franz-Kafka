"use client";

import { useCallback, useEffect, useState } from "react";
import type { StudyNoteItem } from "@/types/archive";
import {
  addStudyNote,
  deleteStudyNote,
  readNotebookStorage,
  toggleBookmarkId,
} from "@/lib/notebook-storage";

/**
 * Status buku catatan pembaca yang dibagikan antar seksi.
 * Disimpan di localStorage dengan skema berversi (client-localstorage-schema).
 */
export function useNotebook() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [notes, setNotes] = useState<StudyNoteItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readNotebookStorage();
    setSavedIds(stored.savedIds);
    setNotes(stored.notes);
    setHydrated(true);
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds(toggleBookmarkId(id));
  }, []);

  const addNote = useCallback((draft: Omit<StudyNoteItem, "id" | "createdAtIso">) => {
    setNotes(addStudyNote(draft));
  }, []);

  const removeNote = useCallback((noteId: string) => {
    setNotes(deleteStudyNote(noteId));
  }, []);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  return { savedIds, notes, hydrated, toggleSaved, addNote, removeNote, isSaved };
}

export type NotebookApi = ReturnType<typeof useNotebook>;
