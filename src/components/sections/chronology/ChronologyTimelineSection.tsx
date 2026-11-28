"use client";

import React, { useMemo, useState } from "react";
import {
  CHRONOLOGY_ERA_LABELS,
  CHRONOLOGY_MILESTONES,
} from "@/data/chronology-events";
import type { ChronologyMilestone } from "@/types/archive";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { MaxBrodTestamentTribunal } from "./MaxBrodTestamentTribunal";
import { HistoricalReceptionStrip } from "./HistoricalReceptionStrip";

const CATEGORY_LABELS: Record<ChronologyMilestone["category"], string> = {
  biografi: "Biografi",
  naskah: "Naskah & Terbitan",
  hukum: "Hukum & Asuransi",
  kesehatan: "Kesehatan",
  "sejarah-arsip": "Sejarah Arsip",
};

/**
 * BAB VIII: Rel Kronologi Vertikal 1883 sampai 2019 + Sidang Wasiat Max Brod.
 */
export function ChronologyTimelineSection() {
  const [era, setEra] = useState<ChronologyMilestone["era"] | "semua">("semua");
  const [category, setCategory] = useState<ChronologyMilestone["category"] | "semua">("semua");

  const filtered = useMemo(() => {
    return CHRONOLOGY_MILESTONES.filter((item) => {
      if (era !== "semua" && item.era !== era) return false;
      if (category !== "semua" && item.category !== category) return false;
      return true;
    });
  }, [era, category]);

  return (
    <section
      id="kronologi"
      aria-labelledby="kronologi-title"
      className="py-20 sm:py-28 border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="VIII"
          catalogLabel="KRONOLOGI 1883 SAMPAI ABAD KE-21"
          title="Empat puluh tahun hidup di Praha, satu abad perjalanan naskah."
          leadThesis="Telusuri enam babak kronologi historis mulai dari akta kelahiran 3 Juli 1883 hingga pelarian koper Max Brod tahun 1939 dan digitalisasi terbuka Perpustakaan Nasional Israel."
          rightAnnotation={`${CHRONOLOGY_MILESTONES.length} TONGGAK TERVERIFIKASI`}
        />
        <h2 id="kronologi-title" className="sr-only">
          Kronologi Franz Kafka 1883 sampai 2019
        </h2>

        {/* Filter Era & Kategori */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih era kronologi">
            <button
              type="button"
              aria-pressed={era === "semua"}
              onClick={() => setEra("semua")}
              className="min-h-[42px] px-3 py-1.5 border font-archival-mono text-[11px] uppercase tracking-wider"
              style={{
                borderColor: era === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: era === "semua" ? "var(--accent-signal)" : "var(--bg-surface)",
                color: era === "semua" ? "var(--accent-signal-ink)" : "var(--text-primary)",
              }}
            >
              Semua Era ({CHRONOLOGY_MILESTONES.length})
            </button>
            {(Object.keys(CHRONOLOGY_ERA_LABELS) as ChronologyMilestone["era"][]).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={era === key}
                onClick={() => setEra(key)}
                className="min-h-[42px] px-3 py-1.5 border font-archival-mono text-[11px] tracking-wider"
                style={{
                  borderColor: era === key ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: era === key ? "var(--accent-signal)" : "var(--bg-surface)",
                  color: era === key ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                {CHRONOLOGY_ERA_LABELS[key]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Saring jenis peristiwa">
            <span className="font-archival-mono text-[11px] uppercase tracking-wider mr-1" style={{ color: "var(--text-muted)" }}>
              Fokus:
            </span>
            <button
              type="button"
              aria-pressed={category === "semua"}
              onClick={() => setCategory("semua")}
              className="min-h-[36px] px-3 border font-archival-mono text-[11px]"
              style={{
                borderColor: category === "semua" ? "var(--border-strong)" : "var(--border-subtle)",
                backgroundColor: category === "semua" ? "var(--bg-recessed)" : "transparent",
              }}
            >
              Semua
            </button>
            {(Object.keys(CATEGORY_LABELS) as ChronologyMilestone["category"][]).map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className="min-h-[36px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: category === cat ? "var(--border-strong)" : "var(--border-subtle)",
                  backgroundColor: category === cat ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        <DataStateBoundary
          status="idle"
          isEmpty={filtered.length === 0}
          loadingLabel="Menyusun rel kronologi"
          emptyTitle="Tidak ada peristiwa pada kombinasi ini"
          emptyDescription="Kombinasi era dan kategori fokus tersebut belum memiliki entri. Pulihkan filter untuk melihat seluruh lini masa."
          onResetFilter={() => {
            setEra("semua");
            setCategory("semua");
          }}
          resetButtonLabel="Tampilkan seluruh lini masa"
        >
          <ol className="border-t max-h-[680px] overflow-y-auto pr-2" style={{ borderColor: "var(--border-strong)" }}>
            {filtered.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 border-b items-baseline"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="md:col-span-3">
                  <p className="font-archival-mono text-xs font-semibold" style={{ color: "var(--accent-signal)" }}>
                    {item.dateLabel}
                  </p>
                  <p className="font-archival-mono text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>
                    {item.location}
                  </p>
                </div>
                <div className="md:col-span-6 space-y-1.5">
                  <h3 className="text-lg font-medium tracking-tight">{item.headline}</h3>
                  <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item.detail}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right space-y-1">
                  <span
                    className="inline-block px-2 py-0.5 border font-archival-mono text-[10px] uppercase tracking-wider"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <p className="font-archival-mono text-[10px] leading-snug" style={{ color: "var(--text-muted)" }}>
                    {item.primaryDocument}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </DataStateBoundary>

        <MaxBrodTestamentTribunal />
        <HistoricalReceptionStrip />
      </div>
    </section>
  );
}
