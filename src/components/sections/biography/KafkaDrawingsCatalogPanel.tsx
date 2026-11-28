"use client";

import React, { useState } from "react";
import {
  KAFKA_DRAWINGS_CATALOG,
  type KafkaDrawingCatalogItem,
} from "@/data/kafka-drawings-catalog";

/**
 * Ilustrasi skematik geometris kecil yang melambangkan komposisi gestur sketsa tinta Kafka
 * (dinyatakan jelas sebagai diagram gestur kuratorial, bukan reproduksi foto asli).
 */
function SketchGestureDiagram({ kind }: { kind: KafkaDrawingCatalogItem["symbolicVectorKind"] }) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      className="w-28 h-20 shrink-0"
    >
      <rect x="2" y="2" width="116" height="76" strokeOpacity="0.28" strokeWidth="1" />
      {kind === "thinker-desk" ? (
        <>
          <line x1="22" y1="58" x2="96" y2="58" />
          <line x1="34" y1="58" x2="34" y2="72" />
          <line x1="84" y1="58" x2="84" y2="72" />
          <circle cx="52" cy="30" r="5" />
          <path d="M52 35 L42 52 L60 52 L56 42 L68 42" />
        </>
      ) : kind === "runners" ? (
        <>
          <circle cx="42" cy="24" r="4" />
          <path d="M40 28 L34 46 L22 64 M34 46 L50 62 M38 34 L54 32" />
          <circle cx="82" cy="26" r="4" />
          <path d="M80 30 L74 48 L62 64 M74 48 L92 60 M78 36 L94 34" />
        </>
      ) : kind === "three-hats" ? (
        <>
          {[32, 60, 88].map((x) => (
            <g key={x}>
              <line x1={x - 9} y1="24" x2={x + 9} y2="24" />
              <rect x={x - 5} y="16" width="10" height="8" />
              <circle cx={x} cy="30" r="3.5" />
              <line x1={x} y1="34" x2={x} y2="66" />
            </g>
          ))}
        </>
      ) : kind === "fencer" ? (
        <>
          <circle cx="38" cy="26" r="4.5" />
          <path d="M38 31 L34 50 L20 68 M34 50 L50 68 M36 38 L98 26" />
        </>
      ) : kind === "rider" ? (
        <>
          <path d="M24 56 Q56 38 94 46" />
          <line x1="34" y1="53" x2="26" y2="70" />
          <line x1="82" y1="47" x2="94" y2="68" />
          <circle cx="62" cy="26" r="4" />
          <path d="M62 30 L56 44 L70 42" />
        </>
      ) : (
        <>
          <circle cx="72" cy="34" r="4.5" />
          <path d="M42 68 L42 42 Q44 30 66 34 M56 34 L70 50" />
        </>
      )}
    </svg>
  );
}

export function KafkaDrawingsCatalogPanel() {
  const [selectedId, setSelectedId] = useState(KAFKA_DRAWINGS_CATALOG[0]?.id ?? "");
  const active =
    KAFKA_DRAWINGS_CATALOG.find((d) => d.id === selectedId) ??
    KAFKA_DRAWINGS_CATALOG[0];

  return (
    <div className="mt-16 pt-14 border-t space-y-6" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            KATALOG SKETSA TINTA (DIE ZEICHNUNGEN)
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Sisi visual Kafka: dua belas catatan sketsa gambarnya sendiri
          </h3>
        </div>
        <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
          KOLEKSI ARSIP MAX BROD / NLI YERUSALEM & OXFORD
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5 max-h-[400px] overflow-y-auto pr-1">
          {KAFKA_DRAWINGS_CATALOG.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(item.id)}
                className="min-h-[60px] text-left p-3 border transition-colors"
                style={{
                  borderColor: isSelected ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: isSelected ? "var(--bg-recessed)" : "var(--bg-surface)",
                }}
              >
                <span className="block font-archival-mono text-[10px]" style={{ color: isSelected ? "var(--accent-signal)" : "var(--text-muted)" }}>
                  {item.catalogNumber}
                </span>
                <span className="block text-xs mt-1 leading-snug line-clamp-2">
                  {item.titleIndonesian}
                </span>
              </button>
            );
          })}
        </div>

        <article
          aria-live="polite"
          className="lg:col-span-7 p-6 sm:p-8 border space-y-5"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="space-y-1">
              <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                {active.catalogNumber} / {active.estimatedPeriod}
              </p>
              <h4 className="text-2xl font-normal tracking-tight">
                {active.titleIndonesian}
              </h4>
              <p lang="de" className="font-editorial-serif italic text-sm" style={{ color: "var(--text-muted)" }}>
                {active.germanArchivalTitle}
              </p>
            </div>
            <div className="text-right space-y-1">
              <SketchGestureDiagram kind={active.symbolicVectorKind} />
              <p className="font-archival-mono text-[9px]" style={{ color: "var(--text-muted)" }}>
                Diagram gestur skematik
              </p>
            </div>
          </div>

          <p className="font-editorial-serif text-base leading-relaxed">
            {active.visualDescription}
          </p>
          <p className="text-sm leading-relaxed p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}>
            <strong className="font-medium">Hubungan dengan tulisan: </strong>
            {active.connectionToWriting}
          </p>
          <div className="flex flex-wrap justify-between gap-2 font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
            <span>Medium: {active.medium}</span>
            <span>Penyimpanan: {active.archivalRepository}</span>
          </div>
        </article>
      </div>
    </div>
  );
}
