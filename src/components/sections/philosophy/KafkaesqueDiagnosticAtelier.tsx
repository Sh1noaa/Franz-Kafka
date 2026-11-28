"use client";

import React, { useState } from "react";
import {
  CURATED_READING_PATHS,
  DIAGNOSTIC_CASES,
} from "@/data/kafka-reading-guide";

/**
 * Lokakarya Diagnostik "Apakah Ini Kafkaesque?" + 4 Jalur Kurikulum Pembacaan.
 * Menguji ketepatan konseptual pembaca secara interaktif dengan umpan balik analitis.
 */
export function KafkaesqueDiagnosticAtelier() {
  const [mode, setMode] = useState<"diagnostik" | "kurikulum">("diagnostik");
  const [caseIndex, setCaseIndex] = useState(0);
  const [guesses, setGuesses] = useState<Record<string, boolean>>({});
  const [selectedPathId, setSelectedPathId] = useState(CURATED_READING_PATHS[0]?.id ?? "");

  const currentCase = DIAGNOSTIC_CASES[caseIndex];
  const userGuess = guesses[currentCase.id];
  const hasGuessed = typeof userGuess === "boolean";
  const isCorrect = hasGuessed && userGuess === currentCase.isTrulyKafkaesque;

  const answeredCount = Object.keys(guesses).length;
  const correctCount = DIAGNOSTIC_CASES.filter(
    (c) => guesses[c.id] === c.isTrulyKafkaesque
  ).length;

  const activePath =
    CURATED_READING_PATHS.find((p) => p.id === selectedPathId) ??
    CURATED_READING_PATHS[0];

  return (
    <div className="mt-16 pt-14 border-t space-y-8" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-[11px] uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            LOKAKARYA KONSEP & KURIKULUM BACAAN
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Uji ketepatan konsep Kafkaesque & pilih jalur membaca Anda
          </h3>
        </div>
        <div role="tablist" aria-label="Pilih lokakarya atau kurikulum" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "diagnostik"}
            onClick={() => setMode("diagnostik")}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: mode === "diagnostik" ? "var(--accent-signal)" : "var(--bg-primary)",
              color: mode === "diagnostik" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            Uji 6 Kasus Kafkaesque
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "kurikulum"}
            onClick={() => setMode("kurikulum")}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: mode === "kurikulum" ? "var(--accent-signal)" : "var(--bg-primary)",
              color: mode === "kurikulum" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            4 Jalur Kurikulum Bacaan
          </button>
        </div>
      </div>

      {mode === "diagnostik" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
              Terjawab: {answeredCount} / {DIAGNOSTIC_CASES.length} (Tepat: {correctCount})
            </p>
            <div className="space-y-1.5">
              {DIAGNOSTIC_CASES.map((c, idx) => {
                const active = idx === caseIndex;
                const answered = typeof guesses[c.id] === "boolean";
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-current={active ? "step" : undefined}
                    onClick={() => setCaseIndex(idx)}
                    className="w-full min-h-[48px] text-left px-3.5 py-2 border flex items-center justify-between gap-2"
                    style={{
                      borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-primary)",
                    }}
                  >
                    <span className="text-sm">{c.caseCode}: {c.scenarioTitle}</span>
                    <span className="font-archival-mono text-[10px]" style={{ color: answered ? "var(--accent-signal)" : "var(--text-muted)" }}>
                      {answered ? (guesses[c.id] === c.isTrulyKafkaesque ? "TEPAT" : "ULANGI") : "BARU"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <article
            aria-live="polite"
            className="lg:col-span-8 p-6 sm:p-8 border space-y-5"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-primary)",
            }}
          >
            <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
              {currentCase.caseCode} / STUDI SKENARIO
            </p>
            <h4 className="text-2xl font-normal tracking-tight">{currentCase.scenarioTitle}</h4>
            <p className="font-editorial-serif text-lg leading-relaxed">
              {currentCase.scenarioDescription}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                aria-pressed={userGuess === true}
                onClick={() =>
                  setGuesses((prev) => ({ ...prev, [currentCase.id]: true }))
                }
                className="min-h-[46px] px-5 py-2 border font-archival-mono text-xs uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: userGuess === true ? "var(--accent-signal)" : "var(--bg-surface)",
                  color: userGuess === true ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Ya, Ini Benar-Benar Kafkaesque
              </button>
              <button
                type="button"
                aria-pressed={userGuess === false}
                onClick={() =>
                  setGuesses((prev) => ({ ...prev, [currentCase.id]: false }))
                }
                className="min-h-[46px] px-5 py-2 border font-archival-mono text-xs uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: userGuess === false ? "var(--accent-signal)" : "var(--bg-surface)",
                  color: userGuess === false ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Bukan Kafkaesque
              </button>
            </div>

            {hasGuessed ? (
              <div className="p-5 border-t-2 space-y-2.5" style={{ borderColor: "var(--accent-signal)", backgroundColor: "var(--bg-surface)" }}>
                <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                  {isCorrect ? "ANALISIS ANDA TEPAT" : "CATATAN KOREKSI KONSEP"} / {currentCase.verdictLabel}
                </p>
                <p className="font-editorial-serif text-base leading-relaxed">
                  {currentCase.analyticalBreakdown}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Paralel teks Kafka: {currentCase.kafkaTextParallel}
                </p>
              </div>
            ) : null}
          </article>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {CURATED_READING_PATHS.map((p) => {
              const active = p.id === activePath.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedPathId(p.id)}
                  className="min-h-[82px] text-left p-4 border flex flex-col justify-between"
                  style={{
                    borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-primary)",
                  }}
                >
                  <span className="font-archival-mono text-[10px]" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                    {p.code}
                  </span>
                  <span className="text-sm font-medium mt-1">{p.audienceTitle}</span>
                </button>
              );
            })}
          </div>

          <article className="p-6 sm:p-8 border space-y-6" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)" }}>
            <div className="pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
              <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                {activePath.code} / {activePath.totalDurationLabel}
              </p>
              <h4 className="text-2xl sm:text-3xl font-normal tracking-tight mt-1">
                {activePath.audienceTitle}
              </h4>
              <p className="font-editorial-serif text-base mt-2" style={{ color: "var(--text-secondary)" }}>
                {activePath.openingGuidance}
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePath.steps.map((step) => (
                <li key={step.stepOrder} className="p-4 border space-y-2" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                  <div className="flex items-center justify-between font-archival-mono text-[10px]">
                    <span style={{ color: "var(--accent-signal)" }}>LANGKAH 0{step.stepOrder}</span>
                    <span style={{ color: "var(--text-muted)" }}>{step.estimatedReading}</span>
                  </div>
                  <p className="text-lg font-medium">{step.workTitle}</p>
                  <p className="font-editorial-serif italic text-sm" style={{ color: "var(--text-secondary)" }}>
                    Pertanyaan panduan: {step.focusQuestion}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {step.whyThisOrder}
                  </p>
                  <a
                    href={step.targetAnchor}
                    className="inline-block pt-1 font-archival-mono text-[11px] underline underline-offset-4"
                    style={{ color: "var(--accent-signal)" }}
                  >
                    Buka seksi terkait
                  </a>
                </li>
              ))}
            </ol>
          </article>
        </div>
      )}
    </div>
  );
}
