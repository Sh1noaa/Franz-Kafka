"use client";

import React, { useState } from "react";
import { PHILOSOPHICAL_CONCEPTS } from "@/data/philosophy-concepts";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { BookmarkRibbonGlyph } from "@/components/ui/CustomIcons";
import { useSimulatedArchiveLoad } from "@/hooks/useSimulatedArchiveLoad";
import type { NotebookApi } from "@/hooks/useNotebook";
import { ConceptConstellationSvg } from "./ConceptConstellationSvg";
import { ThinkerDialogueComparator } from "./ThinkerDialogueComparator";
import { CulturalLegacyAndCirclePanel } from "./CulturalLegacyAndCirclePanel";
import { KafkaesqueDiagnosticAtelier } from "./KafkaesqueDiagnosticAtelier";

interface PhilosophyAtlasSectionProps {
  notebook: NotebookApi;
}

/**
 * BAB V: Atlas Filsafat. Peta konstelasi vektor 16 simpul di atas,
 * esai terperinci + simpul tetangga di bawah, diikuti komparator 12 pemikir.
 */
export function PhilosophyAtlasSection({ notebook }: PhilosophyAtlasSectionProps) {
  const { status, retry } = useSimulatedArchiveLoad(
    PHILOSOPHICAL_CONCEPTS,
    (list) => list.length > 0
  );
  const [selectedId, setSelectedId] = useState<string>(
    PHILOSOPHICAL_CONCEPTS[0]?.id ?? ""
  );

  const selected =
    PHILOSOPHICAL_CONCEPTS.find((c) => c.id === selectedId) ??
    PHILOSOPHICAL_CONCEPTS[0];

  const neighbors = selected
    ? PHILOSOPHICAL_CONCEPTS.filter((c) =>
        selected.relatedConceptIds.includes(c.id)
      )
    : [];

  return (
    <section
      id="filsafat"
      aria-labelledby="filsafat-title"
      className="py-20 sm:py-28 border-b"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="V"
          catalogLabel="ATLAS FILSAFAT KAFKAESQUE"
          title="Enam belas simpul pemikiran yang membongkar hukum, tubuh, dan kekuasaan."
          leadThesis="Kafka tidak menyusun risalah akademik tertutup, tetapi gagasan-gagasannya membentuk jaringan yang rapat. Klik simpul mana pun pada peta konstelasi untuk membaca esai filosofis dan jangkar teks primernya."
          rightAnnotation="16 KONSEP / 12 DIALOG PEMIKIR"
        />
        <h2 id="filsafat-title" className="sr-only">
          Atlas Filsafat Franz Kafka
        </h2>

        <DataStateBoundary
          status={status}
          isEmpty={PHILOSOPHICAL_CONCEPTS.length === 0}
          loadingLabel="Merangkai jaringan enam belas konsep filosofis"
          emptyTitle="Atlas konsep belum tersedia"
          emptyDescription="Simpul konsep filsafat belum dimuat."
          onRetryError={retry}
        >
          <div className="space-y-8">
            <ConceptConstellationSvg
              concepts={PHILOSOPHICAL_CONCEPTS}
              selectedId={selected.id}
              onSelect={setSelectedId}
            />

            {/* Daftar tombol akses cepat ramah ponsel */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Daftar cepat konsep filsafat">
              {PHILOSOPHICAL_CONCEPTS.map((c) => {
                const active = c.id === selected.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(c.id)}
                    className="min-h-[40px] px-3 py-1.5 border font-archival-mono text-[11px] tracking-wider transition-colors"
                    style={{
                      borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--accent-signal)" : "var(--bg-primary)",
                      color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
                    }}
                  >
                    {c.code} {c.germanTerm}
                  </button>
                );
              })}
            </div>

            {selected ? (
              <article
                aria-live="polite"
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 border"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-archival-mono text-xs tracking-widest uppercase"
                      style={{ color: "var(--accent-signal)" }}
                    >
                      {selected.code} / {selected.germanTerm}
                    </span>
                    <button
                      type="button"
                      onClick={() => notebook.toggleSaved(selected.id)}
                      aria-pressed={notebook.isSaved(selected.id)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1 border font-archival-mono text-[11px] uppercase tracking-wider"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      <BookmarkRibbonGlyph className="w-3.5 h-3.5" filled={notebook.isSaved(selected.id)} />
                      {notebook.isSaved(selected.id) ? "Tersimpan" : "Simpan"}
                    </button>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-normal tracking-tight">
                    {selected.indonesianTitle}
                  </h3>
                  <p className="font-editorial-serif text-lg leading-relaxed">
                    {selected.shortDefinition}
                  </p>

                  <div
                    className="p-4 border-l-2"
                    style={{
                      borderColor: "var(--accent-signal)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    <p
                      className="font-archival-mono text-[10px] uppercase tracking-wider mb-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Pertanyaan Kunci
                    </p>
                    <p className="font-editorial-serif italic text-base leading-relaxed">
                      {selected.coreQuestion}
                    </p>
                  </div>

                  <div>
                    <p
                      className="font-archival-mono text-[10px] uppercase tracking-wider mb-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Terhubung langsung dengan konsep
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {neighbors.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => setSelectedId(n.id)}
                          className="min-h-[40px] px-3 py-1.5 border font-archival-mono text-[11px] tracking-wider transition-opacity hover:opacity-85"
                          style={{
                            borderColor: "var(--border-strong)",
                            backgroundColor: "var(--bg-surface)",
                          }}
                        >
                          {n.code}: {n.indonesianTitle}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  {selected.essayParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="font-editorial-serif text-[17px] leading-[1.75]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {para}
                    </p>
                  ))}

                  <div
                    className="pt-5 border-t space-y-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <h4
                      className="font-archival-mono text-[11px] uppercase tracking-wider"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Jangkar Teks Primer
                    </h4>
                    {selected.primaryTextAnchors.map((anchor, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 border"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-surface)",
                        }}
                      >
                        <p className="font-archival-mono text-xs mb-1" style={{ color: "var(--accent-signal)" }}>
                          {anchor.workTitle}
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {anchor.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        </DataStateBoundary>

        <ThinkerDialogueComparator />
        <KafkaesqueDiagnosticAtelier />
        <CulturalLegacyAndCirclePanel />
      </div>
    </section>
  );
}
