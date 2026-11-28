"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import {
  DIARY_ARCHIVE_ENTRIES,
  DIARY_THEME_LABELS,
  type DiaryEntryRecord,
} from "@/data/diaries-archive";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { BookmarkRibbonGlyph } from "@/components/ui/CustomIcons";
import type { NotebookApi } from "@/hooks/useNotebook";

interface DiariesLedgerTabProps {
  notebook: NotebookApi;
}

export function DiariesLedgerTab({ notebook }: DiariesLedgerTabProps) {
  const [themeFilter, setThemeFilter] = useState<DiaryEntryRecord["theme"] | "semua">("semua");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedId, setSelectedId] = useState<string>(DIARY_ARCHIVE_ENTRIES[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return DIARY_ARCHIVE_ENTRIES.filter((entry) => {
      if (themeFilter !== "semua" && entry.theme !== themeFilter) return false;
      if (!q) return true;
      return (
        entry.dateLabel.toLowerCase().includes(q) ||
        entry.germanIncipit.toLowerCase().includes(q) ||
        entry.indonesianSummary.toLowerCase().includes(q) ||
        entry.relatedWorkTitle.toLowerCase().includes(q) ||
        String(entry.year).includes(q)
      );
    });
  }, [themeFilter, deferredQuery]);

  const activeEntry =
    filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label htmlFor="diary-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Cari tahun (1910 sampai 1923), lokasi, atau tema
          </label>
          <input
            id="diary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="contoh: 1914, renang, Yiddish, Das Urteil, jam"
            className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
          />
        </div>
        <div>
          <label htmlFor="diary-theme" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Fokus catatan buku kuarto ({DIARY_ARCHIVE_ENTRIES.length} entri)
          </label>
          <select
            id="diary-theme"
            value={themeFilter}
            onChange={(e) =>
              setThemeFilter(e.target.value as DiaryEntryRecord["theme"] | "semua")
            }
            className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
          >
            <option value="semua">Semua fokus ({DIARY_ARCHIVE_ENTRIES.length} entri)</option>
            {(Object.keys(DIARY_THEME_LABELS) as DiaryEntryRecord["theme"][]).map((key) => (
              <option key={key} value={key}>
                {DIARY_THEME_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataStateBoundary
        status="idle"
        isEmpty={filtered.length === 0}
        loadingLabel="Membuka dua belas buku kuarto Tagebücher"
        emptyTitle="Tidak ada entri buku harian yang cocok"
        emptyDescription="Coba kata kunci atau rentang tahun antara 1910 dan 1923."
        onResetFilter={() => {
          setThemeFilter("semua");
          setQuery("");
        }}
        resetButtonLabel="Pulihkan semua entri buku harian"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ul className="lg:col-span-5 space-y-1.5 max-h-[500px] overflow-y-auto pr-1" aria-label="Daftar entri Tagebücher">
            {filtered.map((entry) => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(entry.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className="w-full min-h-[54px] text-left px-3.5 py-2.5 border transition-colors"
                    style={{
                      borderColor: isSelected ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: isSelected ? "var(--bg-recessed)" : "transparent",
                    }}
                  >
                    <span className="flex items-center justify-between font-archival-mono text-[10px]" style={{ color: isSelected ? "var(--accent-signal)" : "var(--text-muted)" }}>
                      <span>{entry.dateLabel}</span>
                      <span>{entry.notebookNumber}</span>
                    </span>
                    <span className="block text-sm mt-1 line-clamp-1">{entry.germanIncipit}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-7" aria-live="polite">
            {activeEntry ? (
              <article
                className="p-6 sm:p-8 border space-y-4"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <div>
                    <p className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                      {activeEntry.notebookNumber} / {activeEntry.dateLabel}
                    </p>
                    <p className="font-archival-mono text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                      {activeEntry.location} / {DIARY_THEME_LABELS[activeEntry.theme]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => notebook.toggleSaved(activeEntry.id)}
                    aria-pressed={notebook.isSaved(activeEntry.id)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1 border font-archival-mono text-[11px] uppercase tracking-wider"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <BookmarkRibbonGlyph className="w-3.5 h-3.5" filled={notebook.isSaved(activeEntry.id)} />
                    {notebook.isSaved(activeEntry.id) ? "Tersimpan" : "Simpan"}
                  </button>
                </div>

                <blockquote lang="de" className="font-editorial-serif italic text-lg" style={{ color: "var(--text-secondary)" }}>
                  &ldquo;{activeEntry.germanIncipit}&rdquo;
                </blockquote>
                <p className="font-editorial-serif text-lg leading-relaxed pl-4 border-l-2" style={{ borderColor: "var(--accent-signal)" }}>
                  {activeEntry.indonesianSummary}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {activeEntry.analyticalCommentary}
                </p>
                <p className="font-archival-mono text-[11px] pt-2" style={{ color: "var(--text-muted)" }}>
                  Karya terkait: {activeEntry.relatedWorkTitle}
                </p>
              </article>
            ) : null}
          </div>
        </div>
      </DataStateBoundary>
    </div>
  );
}
