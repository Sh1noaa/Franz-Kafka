"use client";

import React, { useState } from "react";
import {
  CROSS_WORK_MOTIFS,
  TRANSLATION_COMPARISONS,
} from "@/data/motif-cross-matrix";
import {
  ARCHIVAL_BIBLIOGRAPHY,
  EDITION_GROUP_LABELS,
  type EditionRecord,
} from "@/data/editions-bibliography";

export function MotifMatrixAndEditionsPanel() {
  const [subView, setSubView] = useState<"motif" | "terjemahan" | "bibliografi">("motif");
  const [selectedMotifId, setSelectedMotifId] = useState(CROSS_WORK_MOTIFS[0]?.id ?? "");
  const [selectedTransId, setSelectedTransId] = useState(TRANSLATION_COMPARISONS[0]?.id ?? "");
  const [editionFilter, setEditionFilter] = useState<EditionRecord["eraGroup"] | "semua">("semua");

  const activeMotif =
    CROSS_WORK_MOTIFS.find((m) => m.id === selectedMotifId) ?? CROSS_WORK_MOTIFS[0];
  const activeTrans =
    TRANSLATION_COMPARISONS.find((t) => t.id === selectedTransId) ??
    TRANSLATION_COMPARISONS[0];
  const visibleEditions =
    editionFilter === "semua"
      ? ARCHIVAL_BIBLIOGRAPHY
      : ARCHIVAL_BIBLIOGRAPHY.filter((e) => e.eraGroup === editionFilter);

  return (
    <div className="mt-20 pt-14 border-t space-y-8" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-[11px] uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            FILOLOGI, MOTIF & SEJARAH CETAK
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Peta motif lintas karya, beda terjemahan, dan daftar edisi kritis
          </h3>
        </div>
        <div role="tablist" aria-label="Pilih sudut filologi" className="flex flex-wrap gap-1.5">
          {([
            ["motif", "Matriks 8 Motif"],
            ["terjemahan", "Banding Terjemahan"],
            ["bibliografi", "18 Edisi & Arsip"],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={subView === key}
              onClick={() => setSubView(key)}
              className="min-h-[44px] px-4 py-2 border font-archival-mono text-[11px] uppercase tracking-wider"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: subView === key ? "var(--accent-signal)" : "var(--bg-surface)",
                color: subView === key ? "var(--accent-signal-ink)" : "var(--text-primary)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {subView === "motif" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-1.5">
            {CROSS_WORK_MOTIFS.map((m) => {
              const active = m.id === activeMotif.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedMotifId(m.id)}
                  className="w-full min-h-[52px] text-left px-3.5 py-2.5 border transition-colors"
                  style={{
                    borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-surface)",
                  }}
                >
                  <span className="block font-archival-mono text-[10px]" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                    {m.motifCode} / {m.germanKeyword}
                  </span>
                  <span className="block text-sm mt-0.5">{m.motifName}</span>
                </button>
              );
            })}
          </div>
          <article className="lg:col-span-8 p-6 sm:p-8 border space-y-5" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}>
            <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
              {activeMotif.motifCode} / {activeMotif.germanKeyword}
            </p>
            <h4 className="text-2xl sm:text-3xl font-normal tracking-tight">{activeMotif.motifName}</h4>
            <blockquote className="font-editorial-serif text-xl leading-snug pl-4 border-l-2" style={{ borderColor: "var(--accent-signal)" }}>
              {activeMotif.coreThesis}
            </blockquote>
            <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {activeMotif.evolutionSummary}
            </p>
            <ol className="space-y-3 pt-2">
              {activeMotif.appearances.map((app, i) => (
                <li key={i} className="p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}>
                  <p className="font-archival-mono text-xs mb-1" style={{ color: "var(--accent-signal)" }}>
                    {app.workTitle} ({app.year})
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {app.transformation}
                  </p>
                </li>
              ))}
            </ol>
          </article>
        </div>
      ) : null}

      {subView === "terjemahan" ? (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {TRANSLATION_COMPARISONS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                aria-pressed={tr.id === activeTrans.id}
                onClick={() => setSelectedTransId(tr.id)}
                className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs"
                style={{
                  borderColor: tr.id === activeTrans.id ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: tr.id === activeTrans.id ? "var(--bg-recessed)" : "var(--bg-surface)",
                }}
              >
                {tr.workTitle}
              </button>
            ))}
          </div>

          <article className="p-6 sm:p-8 border space-y-6" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}>
            <div>
              <p className="font-archival-mono text-xs uppercase tracking-wider mb-2" style={{ color: "var(--accent-signal)" }}>
                TEKS ASLI JERMAN / {activeTrans.passageLabel}
              </p>
              <blockquote lang="de" className="font-editorial-serif italic text-xl leading-relaxed">
                &ldquo;{activeTrans.germanOriginal}&rdquo;
              </blockquote>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeTrans.variants.map((v, i) => (
                <div key={i} className="p-4 border flex flex-col justify-between gap-3" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}>
                  <div className="space-y-2">
                    <p className="font-archival-mono text-[10px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                      {v.language}
                    </p>
                    <p className="text-xs font-medium">{v.translatorAndYear}</p>
                    <blockquote className="font-editorial-serif text-base leading-relaxed">
                      &ldquo;{v.rendering}&rdquo;
                    </blockquote>
                  </div>
                  <p className="text-xs leading-relaxed pt-3 border-t" style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}>
                    {v.philologicalNote}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      ) : null}

      {subView === "bibliografi" ? (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={editionFilter === "semua"}
              onClick={() => setEditionFilter("semua")}
              className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
              style={{
                borderColor: editionFilter === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: editionFilter === "semua" ? "var(--bg-recessed)" : "transparent",
              }}
            >
              Semua ({ARCHIVAL_BIBLIOGRAPHY.length})
            </button>
            {(Object.keys(EDITION_GROUP_LABELS) as EditionRecord["eraGroup"][]).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={editionFilter === g}
                onClick={() => setEditionFilter(g)}
                className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: editionFilter === g ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: editionFilter === g ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {EDITION_GROUP_LABELS[g]}
              </button>
            ))}
          </div>

          <ol className="border-t" style={{ borderColor: "var(--border-strong)" }}>
            {visibleEditions.map((ed) => (
              <li key={ed.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="md:col-span-2 font-archival-mono text-xs" style={{ color: "var(--accent-signal)" }}>
                  {ed.year}
                </div>
                <div className="md:col-span-4">
                  <p className="font-medium text-base">{ed.title}</p>
                  <p className="font-archival-mono text-[11px] mt-1" style={{ color: "var(--text-muted)" }}>
                    {ed.publisherOrInstitution} ({ed.city})
                  </p>
                </div>
                <div className="md:col-span-6 space-y-1">
                  <p className="font-editorial-serif text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {ed.philologicalSignificance}
                  </p>
                  <p className="font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                    Lokasi arsip: {ed.archivalLocation}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
