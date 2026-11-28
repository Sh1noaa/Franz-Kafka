"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import type { SearchResultEntry } from "@/types/archive";
import { getArchiveIndexStats, searchFullArchive } from "@/lib/search-engine";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import type { NotebookApi } from "@/hooks/useNotebook";

const KIND_LABELS: Record<SearchResultEntry["kind"] | "semua", string> = {
  semua: "Semua Arsip",
  karya: "Karya",
  aforisme: "Zürau",
  surat: "Surat",
  konsep: "Filsafat",
  lokasi: "Praha",
  kronologi: "Kronologi",
  istilah: "Glosarium",
};

interface ArchiveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  notebook: NotebookApi;
}

export function ArchiveSearchModal({
  isOpen,
  onClose,
  notebook,
}: ArchiveSearchModalProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [kindFilter, setKindFilter] = useState<SearchResultEntry["kind"] | "semua">("semua");
  const [viewMode, setViewMode] = useState<"cari" | "simpanan">("cari");

  const stats = useMemo(() => getArchiveIndexStats(), []);
  const results = useMemo(
    () => searchFullArchive(deferredQuery, kindFilter, 28),
    [deferredQuery, kindFilter]
  );

  return (
    <AccessibleDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Indeks & Pencarian Seluruh Arsip"
      subtitle={`${stats.totalDocuments} ENTRI TERINDEKS / TEKAN ESC UNTUK MENUTUP`}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
          <button
            type="button"
            aria-pressed={viewMode === "cari"}
            onClick={() => setViewMode("cari")}
            className="min-h-[42px] px-4 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: viewMode === "cari" ? "var(--accent-signal)" : "transparent",
              color: viewMode === "cari" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            Cari Seluruh Arsip ({stats.totalDocuments})
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "simpanan"}
            onClick={() => setViewMode("simpanan")}
            className="min-h-[42px] px-4 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: viewMode === "simpanan" ? "var(--accent-signal)" : "transparent",
              color: viewMode === "simpanan" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            Tanda Baca & Catatan ({notebook.savedIds.length + notebook.notes.length})
          </button>
        </div>

        {viewMode === "cari" ? (
          <>
            <div className="space-y-3">
              <div>
                <label htmlFor="global-archive-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                  Kata kunci lintas seksi (karya, aforisme, surat, istilah Jerman, lokasi Praha)
                </label>
                <input
                  id="global-archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="contoh: Schuld, Milena, 1917, Odradek, Lorong Emas, Firdaus"
                  className="w-full min-h-[46px] px-3.5 py-2 border bg-transparent font-editorial-serif text-base"
                  style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
                />
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Saring jenis arsip">
                {(Object.keys(KIND_LABELS) as (SearchResultEntry["kind"] | "semua")[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={kindFilter === kind}
                    onClick={() => setKindFilter(kind)}
                    className="min-h-[36px] px-2.5 border font-archival-mono text-[10px] uppercase tracking-wider"
                    style={{
                      borderColor: kindFilter === kind ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: kindFilter === kind ? "var(--bg-recessed)" : "transparent",
                    }}
                  >
                    {KIND_LABELS[kind]}
                  </button>
                ))}
              </div>
            </div>

            <DataStateBoundary
              status="idle"
              isEmpty={results.length === 0}
              loadingLabel="Mencari seluruh indeks arsip"
              emptyTitle="Tidak ada kecocokan ditemukan"
              emptyDescription="Coba kata kunci yang lebih singkat atau pilih kategori 'Semua Arsip' untuk memperluas pencarian."
              onResetFilter={() => {
                setQuery("");
                setKindFilter("semua");
              }}
              resetButtonLabel="Bersihkan pencarian"
            >
              <ul className="divide-y max-h-[46vh] overflow-y-auto pr-1" style={{ borderColor: "var(--border-subtle)" }}>
                {results.map((entry) => (
                  <li key={entry.id} className="py-3">
                    <a
                      href={entry.sectionHref}
                      onClick={onClose}
                      className="block p-3 border transition-colors hover:opacity-90"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="font-archival-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                          {KIND_LABELS[entry.kind]} / {entry.code}
                        </span>
                        <span className="font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                          {entry.subtitle}
                        </span>
                      </div>
                      <p className="text-base font-medium">{entry.title}</p>
                      <p className="font-editorial-serif text-sm mt-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                        {entry.snippet}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </DataStateBoundary>
          </>
        ) : (
          <div className="space-y-4">
            <p className="font-editorial-serif text-base" style={{ color: "var(--text-secondary)" }}>
              Item yang Anda tandai dengan pita simpanan dan catatan studi pribadi tersimpan di peramban lokal.
            </p>
            {notebook.savedIds.length === 0 && notebook.notes.length === 0 ? (
              <div className="p-6 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                <p className="font-medium mb-1">Belum ada item yang ditandai</p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  Klik tombol &ldquo;Simpan&rdquo; pada karya, berkas hukum, konsep, surat, atau Aforisme Zürau untuk mengumpulkannya di sini.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {notebook.savedIds.length > 0 ? (
                  <div>
                    <h3 className="font-archival-mono text-xs uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                      Penanda Tersimpan ({notebook.savedIds.length})
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {notebook.savedIds.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => notebook.toggleSaved(id)}
                          className="min-h-[38px] px-3 border font-archival-mono text-xs"
                          style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}
                          title="Klik untuk menghapus tanda"
                        >
                          {id} (Hapus)
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {notebook.notes.length > 0 ? (
                  <div>
                    <h3 className="font-archival-mono text-xs uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                      Catatan Pribadi ({notebook.notes.length})
                    </h3>
                    <ul className="space-y-2">
                      {notebook.notes.map((n) => (
                        <li key={n.id} className="p-3 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                          <p className="font-medium text-sm">{n.referenceTitle}</p>
                          <p className="font-editorial-serif text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                            {n.personalReflection}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}
      </div>
    </AccessibleDialog>
  );
}
