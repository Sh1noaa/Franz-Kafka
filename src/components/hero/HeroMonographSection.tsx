"use client";

import React, { useState } from "react";
import type { ArchiveTheme } from "@/types/archive";
import type { HalftoneMatrixMode } from "@/lib/halftone-engine";
import { HalftoneBustCanvas } from "./HalftoneBustCanvas";
import { HalftoneControlsBar } from "./HalftoneControlsBar";
import {
  ArchivalCalloutMarker,
  type HeroArchivalMarkerData,
} from "./ArchivalCalloutMarker";

interface HeroMonographSectionProps {
  theme: ArchiveTheme;
}

const HERO_MARKERS: HeroArchivalMarkerData[] = [
  {
    id: "marker-zurau",
    metricFigure: "109 Aforisme",
    labelUpper: "CATATAN ZÜRAU 1917",
    targetHref: "#malam-dan-surat",
    tooltipSummary: "Baca koleksi 109 aforisme filosofis yang ditulis Kafka di desa Zürau",
  },
  {
    id: "marker-novels",
    metricFigure: "3 Novel Anumerta",
    labelUpper: "DISELAMATKAN MAX BROD",
    targetHref: "#karya-utama",
    tooltipSummary: "Telusuri Der Process, Das Schloss, dan Der Verschollene yang luput dari pembakaran",
  },
  {
    id: "marker-prague",
    metricFigure: "14 Tahun Hukum",
    labelUpper: "BIROKRASI ASURANSI PRAHA",
    targetHref: "#berkas-hukum",
    tooltipSummary: "Periksa berkas kecelakaan industri Dr. Juris Franz Kafka tahun 1908 sampai 1922",
  },
];

export function HeroMonographSection({ theme }: HeroMonographSectionProps) {
  const [matrixMode, setMatrixMode] = useState<HalftoneMatrixMode>("stipple-klasik");
  const [cellSize, setCellSize] = useState<number>(5);
  const [loupeEnabled, setLoupeEnabled] = useState<boolean>(true);

  return (
    <section
      id="pembuka"
      aria-labelledby="hero-monograph-heading"
      className="relative overflow-hidden border-b paper-grain-surface"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-0">
        {/* Komposisi Poster Utama mengikuti arsitektur Gambar 5 */}
        <div className="relative min-h-[76vh] lg:min-h-[84vh] grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          {/* Kolom Kiri: Tajuk Utama Kiri Atas & Tesis Kiri Bawah */}
          <div className="lg:col-span-4 self-stretch flex flex-col justify-between pb-8 lg:pb-12 z-10">
            <div className="pt-2 lg:pt-12">
              <h1
                id="hero-monograph-heading"
                className="text-[clamp(2.85rem,6.1vw,5.5rem)] font-normal tracking-[-0.04em] leading-[0.96]"
              >
                Tulisan
                <br />
                yang mengadili.
              </h1>
            </div>

            {/* Penanda Koordinat Kiri Bawah-Tengah */}
            <div className="my-6 lg:my-0 lg:pl-10">
              <ArchivalCalloutMarker marker={HERO_MARKERS[2]} />
            </div>

            <div className="space-y-4 max-w-xs">
              <p
                className="text-sm sm:text-[15px] leading-[1.42] font-normal"
                style={{ color: "var(--text-primary)" }}
              >
                Arsip monografi pemikiran eksistensial Franz Kafka.
                Tempat kecemasan birokrasi modern bertemu ketajaman parabel
                Praha, 1883 sampai 1924.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#kehidupan-ganda"
                  className="min-h-[44px] inline-flex items-center px-4 py-2 border font-archival-mono text-xs uppercase tracking-[0.12em] transition-colors hover:opacity-90"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--accent-signal)",
                    color: "var(--accent-signal-ink)",
                  }}
                >
                  Mulai Baca Monografi
                </a>
                <a
                  href="#karya-utama"
                  className="min-h-[44px] inline-flex items-center px-4 py-2 border font-archival-mono text-xs uppercase tracking-[0.12em] transition-colors hover:opacity-85"
                  style={{
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                  }}
                >
                  Buka Kanon 22 Karya
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Tengah: Patung Dada Titik-Titik Franz Kafka (1 Foto Eksklusif) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-end self-end z-10">
            <HalftoneBustCanvas
              theme={theme}
              mode={matrixMode}
              cellSize={cellSize}
              loupeEnabled={loupeEnabled}
            />
          </div>

          {/* Kolom Kanan: Penanda Koordinat Atas & Tengah + Tajuk Kanan Bawah */}
          <div className="lg:col-span-4 self-stretch flex flex-col justify-between items-start lg:items-end pb-8 lg:pb-12 z-10">
            <div className="w-full flex flex-col items-start lg:items-end gap-8 lg:pt-10">
              <ArchivalCalloutMarker marker={HERO_MARKERS[0]} />
              <div className="lg:pr-14">
                <ArchivalCalloutMarker marker={HERO_MARKERS[1]} />
              </div>
            </div>

            <div className="lg:text-right pt-6 lg:pt-0">
              <p
                aria-hidden="true"
                className="text-[clamp(2.65rem,5.5vw,5.1rem)] font-normal tracking-[-0.04em] leading-[0.96]"
              >
                Kesadaran
                <br />
                untuk bertahan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bilah Kalibrasi Halftone di kaki Hero */}
      <div
        className="border-t"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3">
          <HalftoneControlsBar
            mode={matrixMode}
            onModeChange={setMatrixMode}
            cellSize={cellSize}
            onCellSizeChange={setCellSize}
            loupeEnabled={loupeEnabled}
            onToggleLoupe={() => setLoupeEnabled((prev) => !prev)}
          />
        </div>
      </div>
    </section>
  );
}
