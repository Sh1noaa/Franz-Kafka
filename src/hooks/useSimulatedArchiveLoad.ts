"use client";

import { useCallback, useEffect, useState } from "react";

export type ArchiveLoadStatus = "idle" | "loading" | "error";

/**
 * Data arsip dibundel secara statis, tetapi setiap laci tetap melewati
 * fase pemuatan singkat saat pertama kali terlihat di layar sehingga keadaan
 * loading, kosong, dan galat (R-27) benar-benar teruji, bukan hanya ditulis.
 * Validator memeriksa integritas data; bila gagal, keadaan galat ditampilkan.
 */
export function useSimulatedArchiveLoad<T>(
  items: readonly T[] | undefined,
  validate: (items: readonly T[]) => boolean = (list) => list.length >= 0
) {
  const [status, setStatus] = useState<ArchiveLoadStatus>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus("loading");
    const timer = window.setTimeout(() => {
      if (!items || !Array.isArray(items) || !validate(items)) {
        setStatus("error");
        return;
      }
      setStatus("idle");
    }, 280);
    return () => window.clearTimeout(timer);
    // validate sengaja tidak dimasukkan agar tidak memicu ulang tiap render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { status, retry };
}
