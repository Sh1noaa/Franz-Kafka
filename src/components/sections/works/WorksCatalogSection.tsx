"use client";

import React, { useDeferredValue, useMemo, useRef, useState } from "react";
import { ALL_LITERARY_WORKS, WORK_CATEGORY_LABELS, LITERARY_PERIOD_LABELS } from "@/data/works-index";
import type { LiteraryWork, WorkCategory, LiteraryPeriod } from "@/types/archive";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { ArchivalScrollRail } from "@/components/ui/ArchivalScrollRail";
import { useSimulatedArchiveLoad } from "@/hooks/useSimulatedArchiveLoad";
import type { NotebookApi } from "@/hooks/useNotebook";
import { WorkReaderPanel } from "./WorkReaderPanel";
import { ParableGateExplorer } from "./ParableGateExplorer";
import { MotifMatrixAndEditionsPanel } from "./MotifMatrixAndEditionsPanel";

interface WorksCatalogSectionProps {
  notebook: NotebookApi;
}

type SortMode = "tahun-tulis" | "judul" | "status";

/**
 * BAB IV: Rak katalog. Punggung buku vertikal (tinggi berbeda menurut kategori)
 * di atas, pembaca naskah dwibahasa di bawah. Bentuk punggung buku dipilih karena
 * bab ini memang tentang benda cetak dan nasib naskah (R-31).
 */
const SPINE_HEIGHT: Record<WorkCategory, string> = {
  "novel-anumerta": "h-64 sm:h-72",
  novela: "h-56 sm:h-64",
  cerpen: "h-48 sm:h-56",
  parabel: "h-40 sm:h-48",
  "surat-otobiografi": "h-52 sm:h-60",
  "esai-hukum": "h-44 sm:h-52",
};

function firstYear(value: string): number {
  const match = value.match(/\d{4}/);
  return match ? Number(match[0]) : 9999;
}

export function WorksCatalogSection({ notebook }: WorksCatalogSectionProps) {
  const { status, retry } = useSimulatedArchiveLoad(ALL_LITERARY_WORKS, (l) => l.length > 0);
  const [category, setCategory] = useState<WorkCategory | "semua">("semua");
  const [period, setPeriod] = useState<LiteraryPeriod | "semua">("semua");
  const [sortMode, setSortMode] = useState<SortMode>("tahun-tulis");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const shelfRef = useRef<HTMLUListElement>(null);

  const categoryOptions = useMemo(() => {
    const present = new Set(ALL_LITERARY_WORKS.map((w) => w.category));
    return (Object.keys(WORK_CATEGORY_LABELS) as WorkCategory[]).filter((c) => present.has(c));
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list = ALL_LITERARY_WORKS.filter((w) => {
      if (category !== "semua" && w.category !== category) return false;
      if (period !== "semua" && w.period !== period) return false;
      if (!q) return true;
      return (
        w.germanTitle.toLowerCase().includes(q) ||
        w.indonesianTitle.toLowerCase().includes(q) ||
        w.synopsis.toLowerCase().includes(q) ||
        w.keyMotifs.some((m) => m.motif.toLowerCase().includes(q))
      );
    });
    const sorted = [...list];
    if (sortMode === "tahun-tulis") sorted.sort((a, b) => firstYear(a.yearWritten) - firstYear(b.yearWritten));
    if (sortMode === "judul") sorted.sort((a, b) => a.germanTitle.localeCompare(b.germanTitle, "de"));
    if (sortMode === "status")
      sorted.sort((a, b) => a.publicationStatus.localeCompare(b.publicationStatus) || firstYear(a.yearWritten) - firstYear(b.yearWritten));
    return sorted;
  }, [category, period, sortMode, deferredQuery]);

  const selected: LiteraryWork | null =
    filtered.find((w) => w.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setCategory("semua");
    setPeriod("semua");
    setQuery("");
  };

  const posthumousCount = ALL_LITERARY_WORKS.filter((w) => w.publicationStatus === "Anumerta oleh Max Brod").length;

  return (
    <section id="karya-utama" aria-labelledby="karya-utama-title" className="py-20 sm:py-28 border-b" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="IV"
          catalogLabel="KANON KARYA"
          title={`${ALL_LITERARY_WORKS.length} naskah, sebagian besar tidak pernah ingin ia terbitkan.`}
          leadThesis={`Dari ${ALL_LITERARY_WORKS.length} karya di rak ini, ${posthumousCount} baru terbit setelah Kafka wafat karena Max Brod menolak membakarnya. Pilih punggung buku untuk membuka anatomi cerita, tokoh, motif, dan kutipan Jerman dengan terjemahan Indonesia.`}
          rightAnnotation="KURT WOLFF / DIE SCHMIEDE / S. FISCHER"
        />
        <h2 id="karya-utama-title" className="sr-only">Kanon karya Franz Kafka</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mb-8">
          <div>
            <label htmlFor="works-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Cari judul atau motif
            </label>
            <input
              id="works-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="contoh: serangga, gerbang, ayah"
              className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
              style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
            />
          </div>
          <div>
            <label htmlFor="works-category" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Bentuk
            </label>
            <select
              id="works-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as WorkCategory | "semua")}
              className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
            >
              <option value="semua">Semua bentuk</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>{WORK_CATEGORY_LABELS[c]}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="works-period" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Periode
            </label>
            <select
              id="works-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value as LiteraryPeriod | "semua")}
              className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
            >
              <option value="semua">Semua periode</option>
              {(Object.keys(LITERARY_PERIOD_LABELS) as LiteraryPeriod[]).map((p) => (
                <option key={p} value={p}>{LITERARY_PERIOD_LABELS[p]}</option>
              ))}
            </select>
          </div>
          <fieldset>
            <legend className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Urutkan
            </legend>
            <div className="flex gap-1.5" role="group">
              {([
                ["tahun-tulis", "Tahun"],
                ["judul", "Judul"],
                ["status", "Status"],
              ] as [SortMode, string][]).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={sortMode === value}
                  onClick={() => setSortMode(value)}
                  className="flex-1 min-h-[44px] px-2 border font-archival-mono text-[11px] uppercase tracking-wider"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: sortMode === value ? "var(--accent-signal)" : "transparent",
                    color: sortMode === value ? "var(--accent-signal-ink)" : "var(--text-primary)",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <DataStateBoundary
          status={status}
          isEmpty={filtered.length === 0}
          loadingLabel="Menata punggung buku di rak katalog"
          emptyTitle="Rak kosong untuk pilihan ini"
          emptyDescription="Kombinasi bentuk, periode, dan kata kunci ini tidak cocok dengan karya mana pun. Kafka menulis sebagian besar cerpennya pada 1912 sampai 1922; coba longgarkan filter."
          onResetFilter={resetFilters}
          resetButtonLabel="Tampilkan seluruh rak"
          onRetryError={retry}
        >
          {/* Rak punggung buku dengan rel gulir mistar arsip kustom */}
          <div className="relative mb-12">
            <ul
              ref={shelfRef}
              className="flex items-end gap-1.5 overflow-x-auto archival-scroll-hidden pb-3 pt-4 border-b-4"
              style={{ borderColor: "var(--text-primary)" }}
              aria-label="Rak punggung buku karya Kafka"
            >
              {filtered.map((w) => {
                const active = selected?.id === w.id;
                return (
                  <li key={w.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedId(w.id)}
                      aria-pressed={active}
                      aria-label={`${w.germanTitle} (${w.indonesianTitle}), ditulis ${w.yearWritten}`}
                      className={`${SPINE_HEIGHT[w.category]} w-12 sm:w-14 flex flex-col items-center justify-between py-3 border transition-transform hover:-translate-y-1.5 active:translate-y-0`}
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: active
                          ? "var(--accent-signal)"
                          : w.publicationStatus === "Anumerta oleh Max Brod"
                            ? "var(--bg-recessed)"
                            : "var(--bg-surface)",
                        color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
                        transform: active ? "translateY(-10px)" : undefined,
                      }}
                    >
                      <span className="font-archival-mono text-[9px] tracking-wider">{w.catalogCode}</span>
                      <span
                        className="font-editorial-serif text-[13px] sm:text-sm whitespace-nowrap overflow-hidden text-ellipsis max-h-[75%]"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        {w.germanTitle}
                      </span>
                      <span className="font-archival-mono text-[9px]">{firstYear(w.yearWritten)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <ArchivalScrollRail
              scrollContainerRef={shelfRef}
              itemCount={filtered.length}
              label="Mistar navigasi rak punggung buku karya Franz Kafka"
            />
            <div className="mt-3 flex flex-wrap gap-5 font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="inline-block w-3 h-3 border" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-strong)" }} />
                Terbit semasa hidup
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="inline-block w-3 h-3 border" style={{ backgroundColor: "var(--bg-recessed)", borderColor: "var(--border-strong)" }} />
                Anumerta oleh Max Brod
              </span>
              <span>Tinggi punggung mengikuti bentuk karya</span>
            </div>
          </div>

          {selected ? <WorkReaderPanel key={selected.id} work={selected} notebook={notebook} /> : null}
        </DataStateBoundary>

        <ParableGateExplorer />
        <MotifMatrixAndEditionsPanel />
      </div>
    </section>
  );
}
