"use client";

import React, { useState } from "react";
import type { PhotoHotspot } from "@/types/archive";

export type PlateTreatment = "museum-sepia" | "dossier-gelatin" | "night-chiaroscuro" | "window-oil";

interface HotspotPhotoPlateProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  treatment: PlateTreatment;
  hotspots: PhotoHotspot[];
  plateCaption: string;
  plateCode: string;
  /** Hanya untuk perlakuan chiaroscuro: posisi lampu dalam persen */
  lampPosition?: { x: number; y: number };
  lampIntensity?: number;
}

/**
 * Empat foto non-halftone ditampilkan dengan perlakuan kuratorial yang berbeda.
 * R-22: setiap perlakuan terhubung langsung ke isi seksi (pelat museum, berkas hukum,
 * lampu meja malam, jendela Praha), bukan dekorasi umum.
 */
const TREATMENT_FILTERS: Record<PlateTreatment, string> = {
  "museum-sepia": "sepia(0.55) contrast(1.08) brightness(0.98)",
  "dossier-gelatin": "grayscale(1) contrast(1.18) brightness(1.02)",
  "night-chiaroscuro": "contrast(1.12) saturate(0.9)",
  "window-oil": "saturate(0.92) contrast(1.04)",
};

export function HotspotPhotoPlate({
  src,
  alt,
  width,
  height,
  treatment,
  hotspots,
  plateCaption,
  plateCode,
  lampPosition,
  lampIntensity = 0.6,
}: HotspotPhotoPlateProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = hotspots.find((h) => h.id === activeId) ?? null;

  const chiaroscuroMask =
    treatment === "night-chiaroscuro" && lampPosition
      ? `radial-gradient(circle at ${lampPosition.x}% ${lampPosition.y}%, rgba(0,0,0,0) ${Math.round(
          18 + lampIntensity * 30
        )}%, rgba(12,4,4,${(0.86 - lampIntensity * 0.45).toFixed(2)}) ${Math.round(
          52 + lampIntensity * 30
        )}%)`
      : undefined;

  return (
    <figure className="w-full">
      <div
        className={
          treatment === "museum-sepia"
            ? "p-3 sm:p-5 border"
            : treatment === "dossier-gelatin"
              ? "p-2 border rotate-[-0.6deg]"
              : "border"
        }
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor:
            treatment === "museum-sepia" ? "var(--text-primary)" : "var(--bg-recessed)",
        }}
      >
        <div className="relative overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: TREATMENT_FILTERS[treatment] }}
          />

          {chiaroscuroMask ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-[background] duration-300"
              style={{ background: chiaroscuroMask }}
            />
          ) : null}

          {hotspots.map((spot, index) => {
            const isActive = spot.id === activeId;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveId(isActive ? null : spot.id)}
                aria-pressed={isActive}
                aria-label={`Detail arsip ${index + 1}: ${spot.label}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center group"
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              >
                <span
                  className="inline-flex items-center justify-center w-6 h-6 border font-archival-mono text-[10px] font-semibold transition-transform group-hover:scale-110 group-active:scale-95"
                  style={{
                    backgroundColor: isActive ? "var(--accent-signal)" : "rgba(20,6,6,0.72)",
                    borderColor: isActive ? "var(--accent-signal)" : "#F7F0E2",
                    color: isActive ? "var(--accent-signal-ink)" : "#F7F0E2",
                  }}
                >
                  {index + 1}
                </span>
              </button>
            );
          })}
        </div>

        {treatment === "museum-sepia" ? (
          <div className="pt-3 flex items-baseline justify-between gap-3" style={{ color: "var(--text-inverse)" }}>
            <span className="font-editorial-serif italic text-sm">{plateCaption}</span>
            <span className="font-archival-mono text-[10px] tracking-wider">{plateCode}</span>
          </div>
        ) : null}
      </div>

      {treatment !== "museum-sepia" ? (
        <figcaption className="mt-3 flex items-baseline justify-between gap-3">
          <span className="font-editorial-serif italic text-sm" style={{ color: "var(--text-secondary)" }}>
            {plateCaption}
          </span>
          <span className="font-archival-mono text-[10px] tracking-wider" style={{ color: "var(--text-muted)" }}>
            {plateCode}
          </span>
        </figcaption>
      ) : null}

      <div aria-live="polite" className="mt-3 min-h-[88px]">
        {active ? (
          <div
            className="p-3.5 border"
            style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-sm font-medium">{active.label}</span>
              <span className="font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                {active.archiveCode}
              </span>
            </div>
            <p className="font-editorial-serif text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {active.detail}
            </p>
          </div>
        ) : (
          <p className="font-archival-mono text-[11px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {hotspots.length > 0
              ? `Pilih salah satu dari ${hotspots.length} penanda bernomor pada gambar untuk membaca catatan arsipnya.`
              : "Catatan penanda gambar belum tersedia untuk pelat ini."}
          </p>
        )}
      </div>
    </figure>
  );
}
