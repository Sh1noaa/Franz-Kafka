"use client";

import React, { useState } from "react";
import { HISTORICAL_RECEPTION_RECORDS } from "@/data/prague-historical-press";

/**
 * Menggantikan testimoni palsu (R-18) dengan 8 catatan kritik sastra historis
 * yang terverifikasi sumber, tahun, dan media publikasinya (1913 sampai 1941).
 */
export function HistoricalReceptionStrip() {
  const [activeId, setActiveId] = useState(HISTORICAL_RECEPTION_RECORDS[0]?.id ?? "");
  const active =
    HISTORICAL_RECEPTION_RECORDS.find((r) => r.id === activeId) ??
    HISTORICAL_RECEPTION_RECORDS[0];

  return (
    <div className="mt-16 pt-14 border-t space-y-6" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            RESEPSI SEZAMAN & KRITIK HISTORIS (1913 SAMPAI 1941)
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Bagaimana para penulis sezamannya pertama kali membaca Kafka
          </h3>
        </div>
        <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
          8 DOKUMEN KRITIK TERVERIFIKASI (R-18 / C-5)
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
          {HISTORICAL_RECEPTION_RECORDS.map((rec) => {
            const isSelected = rec.id === active.id;
            return (
              <button
                key={rec.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveId(rec.id)}
                className="min-h-[54px] text-left px-3.5 py-2.5 border transition-colors"
                style={{
                  borderColor: isSelected ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: isSelected ? "var(--bg-recessed)" : "var(--bg-surface)",
                }}
              >
                <span className="flex items-center justify-between font-archival-mono text-[10px]" style={{ color: isSelected ? "var(--accent-signal)" : "var(--text-muted)" }}>
                  <span>{rec.year}</span>
                  <span>{rec.workReviewed}</span>
                </span>
                <span className="block text-sm font-medium mt-0.5">{rec.criticName}</span>
              </button>
            );
          })}
        </div>

        <article
          aria-live="polite"
          className="lg:col-span-7 p-6 sm:p-8 border space-y-4 flex flex-col justify-between"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div className="space-y-4">
            <div className="pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
              <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                {active.year} / {active.publicationVenue}
              </p>
              <h4 className="text-2xl sm:text-3xl font-normal tracking-tight mt-1">
                {active.criticName}
              </h4>
              <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
                {active.criticRole}
              </p>
            </div>

            <p className="font-editorial-serif text-lg sm:text-xl leading-relaxed pl-4 border-l-2" style={{ borderColor: "var(--accent-signal)" }}>
              {active.verifiedSummaryIndonesian}
            </p>
          </div>

          <div className="pt-4 border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
              Signifikansi Sejarah Sastra
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {active.historicalSignificance}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
