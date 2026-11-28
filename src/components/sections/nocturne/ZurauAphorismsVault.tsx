"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import { ALL_ZURAU_APHORISMS, ZURAU_THEME_LABELS } from "@/data/zurau-index";
import type { ZurauAphorism } from "@/types/archive";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { BookmarkRibbonGlyph } from "@/components/ui/CustomIcons";
import type { NotebookApi } from "@/hooks/useNotebook";

const PAGE_SIZE = 9;

interface ZurauAphorismsVaultProps {
  notebook: NotebookApi;
}

export function ZurauAphorismsVault({ notebook }: ZurauAphorismsVaultProps) {
  const [themeFilter, setThemeFilter] = useState<ZurauAphorism["theme"] | "semua">("semua");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [page, setPage] = useState(1);
  const [focusedNumber, setFocusedNumber] = useState<string>(ALL_ZURAU_APHORISMS[0]?.number ?? "1");

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return ALL_ZURAU_APHORISMS.filter((aph) => {
      if (themeFilter !== "semua" && aph.theme !== themeFilter) return false;
      if (!q) return true;
      return (
        aph.number.toLowerCase().includes(q) ||
        aph.germanText.toLowerCase().includes(q) ||
        aph.indonesianText.toLowerCase().includes(q) ||
        aph.commentary.toLowerCase().includes(q)
      );
    });
  }, [themeFilter, deferredQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const focusedAphorism =
    filtered.find((a) => a.number === focusedNumber) ?? pagedItems[0] ?? null;

  const resetAll = () => {
    setThemeFilter("semua");
    setQuery("");
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-6">
          <label htmlFor="zurau-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Cari nomor (#1 sampai #109) atau kata kunci
          </label>
          <input
            id="zurau-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="contoh: 109, Firdaus, ketidaksabaran, sangkar"
            className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
          />
        </div>
        <div className="md:col-span-6">
          <label htmlFor="zurau-theme" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Tema filosofis Zürau ({ALL_ZURAU_APHORISMS.length} lembar bernomor)
          </label>
          <select
            id="zurau-theme"
            value={themeFilter}
            onChange={(e) => {
              setThemeFilter(e.target.value as ZurauAphorism["theme"] | "semua");
              setPage(1);
            }}
            className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
          >
            <option value="semua">Semua tema ({ALL_ZURAU_APHORISMS.length} aforisme)</option>
            {(Object.keys(ZURAU_THEME_LABELS) as ZurauAphorism["theme"][]).map((k) => (
              <option key={k} value={k}>
                {ZURAU_THEME_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataStateBoundary
        status="idle"
        isEmpty={filtered.length === 0}
        loadingLabel="Membuka lemari 109 lembar Aforisme Zürau"
        emptyTitle="Aforisme tidak ditemukan"
        emptyDescription="Tidak ada lembar Zürau yang cocok dengan kata kunci atau tema yang dipilih."
        onResetFilter={resetAll}
        resetButtonLabel="Pulihkan semua lembar Zürau"
      >
        {/* Lembar aktif utama */}
        {focusedAphorism ? (
          <article
            aria-live="polite"
            className="p-6 sm:p-8 border"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-recessed)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="font-archival-mono text-xs tracking-[0.14em] uppercase" style={{ color: "var(--accent-signal)" }}>
                LEMBAR ZÜRAU NO. {focusedAphorism.number} / {ZURAU_THEME_LABELS[focusedAphorism.theme]}
              </span>
              <button
                type="button"
                onClick={() => notebook.toggleSaved(`zurau-${focusedAphorism.number}`)}
                aria-pressed={notebook.isSaved(`zurau-${focusedAphorism.number}`)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1 border font-archival-mono text-[11px] uppercase tracking-wider"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <BookmarkRibbonGlyph
                  className="w-3.5 h-3.5"
                  filled={notebook.isSaved(`zurau-${focusedAphorism.number}`)}
                />
                {notebook.isSaved(`zurau-${focusedAphorism.number}`) ? "Tersimpan" : "Simpan"}
              </button>
            </div>

            <p lang="de" className="font-editorial-serif italic text-base mb-3" style={{ color: "var(--text-muted)" }}>
              {focusedAphorism.germanText}
            </p>
            <blockquote className="font-editorial-serif text-xl sm:text-2xl leading-relaxed mb-5">
              {focusedAphorism.indonesianText}
            </blockquote>
            <p className="text-sm sm:text-base leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
              {focusedAphorism.commentary}
            </p>
            <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
              Rujukan silang: {focusedAphorism.crossReference}
            </p>
          </article>
        ) : null}

        {/* Indeks lembar per halaman (9 lembar) */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-3" aria-label="Daftar lembar Aforisme Zürau">
          {pagedItems.map((aph) => {
            const active = focusedAphorism?.number === aph.number;
            return (
              <li key={aph.number}>
                <button
                  type="button"
                  onClick={() => setFocusedNumber(aph.number)}
                  aria-pressed={active}
                  className="w-full h-full min-h-[120px] text-left p-4 border flex flex-col justify-between transition-colors"
                  style={{
                    borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--bg-surface)" : "transparent",
                  }}
                >
                  <span className="font-archival-mono text-[11px] tracking-wider" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                    #{aph.number} / {ZURAU_THEME_LABELS[aph.theme]}
                  </span>
                  <span className="font-editorial-serif text-sm leading-relaxed mt-2 line-clamp-3">
                    {aph.indonesianText}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Kontrol halaman */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
            Menampilkan {(safePage - 1) * PAGE_SIZE + 1} sampai{" "}
            {Math.min(safePage * PAGE_SIZE, filtered.length)} dari {filtered.length} lembar
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="min-h-[44px] px-4 border font-archival-mono text-xs uppercase tracking-wider disabled:opacity-40"
              style={{ borderColor: "var(--border-strong)" }}
            >
              Sebelumnya
            </button>
            <span className="font-archival-mono text-xs px-2">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="min-h-[44px] px-4 border font-archival-mono text-xs uppercase tracking-wider disabled:opacity-40"
              style={{ borderColor: "var(--border-strong)" }}
            >
              Berikutnya
            </button>
          </div>
        </div>
      </DataStateBoundary>
    </div>
  );
}
