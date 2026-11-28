"use client";

import React, { useState } from "react";
import { DEEP_THEMATIC_ESSAYS } from "@/data/kafka-essays-deep";
import { estimateReadingMinutes } from "@/lib/wcag-contrast";

export function DeepThematicEssaysPanel() {
  const [selectedId, setSelectedId] = useState(DEEP_THEMATIC_ESSAYS[0]?.id ?? "");
  const essay =
    DEEP_THEMATIC_ESSAYS.find((e) => e.id === selectedId) ??
    DEEP_THEMATIC_ESSAYS[0];

  const allParagraphs = essay.sections.flatMap((s) => s.paragraphs);
  const readingMinutes = estimateReadingMinutes([essay.abstract, ...allParagraphs]);

  return (
    <div className="pt-14 border-t space-y-8" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            MONOGRAFI TEMATIK PANJANG
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Lima esai mendalam membaca Franz Kafka hari ini
          </h3>
        </div>
        <p className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
          Estimasi baca esai aktif: {readingMinutes} menit
        </p>
      </div>

      <div role="tablist" aria-label="Pilih esai tematik" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        {DEEP_THEMATIC_ESSAYS.map((item) => {
          const active = item.id === essay.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className="min-h-[72px] text-left p-3.5 border flex flex-col justify-between transition-colors"
              style={{
                borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-primary)",
              }}
            >
              <span className="font-archival-mono text-[10px] tracking-wider" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                {item.essayNumber}
              </span>
              <span className="text-xs sm:text-sm leading-snug mt-1 line-clamp-2">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      <article
        aria-live="polite"
        className="p-6 sm:p-10 border space-y-6"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-primary)",
        }}
      >
        <header className="pb-6 border-b space-y-3" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
              {essay.essayNumber}
            </span>
            {essay.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2 py-0.5 border font-archival-mono text-[10px]"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
              >
                {kw}
              </span>
            ))}
          </div>
          <h4 className="text-2xl sm:text-4xl font-normal tracking-tight leading-tight">
            {essay.title}
          </h4>
          <p className="font-editorial-serif italic text-lg" style={{ color: "var(--text-secondary)" }}>
            {essay.subtitle}
          </p>
          <p className="font-editorial-serif text-base leading-relaxed pt-2 max-w-3xl">
            {essay.abstract}
          </p>
        </header>

        <div className="space-y-8">
          {essay.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h5 className="text-xl font-normal tracking-tight">{sec.heading}</h5>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {sec.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="font-editorial-serif text-[17px] leading-[1.76]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="pt-5 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
            Rujukan Primer & Sekunder Esai Ini
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-archival-mono text-xs" style={{ color: "var(--text-secondary)" }}>
            {essay.primaryReferences.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        </footer>
      </article>
    </div>
  );
}
