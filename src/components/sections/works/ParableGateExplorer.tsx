"use client";

import React, { useState } from "react";
import { PARABLE_GATE_STAGES } from "@/lib/parable-gate-stages";
import { LawGateGlyph } from "@/components/ui/CustomIcons";

/**
 * Penjelajah parabel "Vor dem Gesetz": tiga ambang dengan pilihan tafsir.
 * Gerbang menyempit setiap tahap (lebar bingkai berkurang) untuk memvisualkan
 * penutupan pintu di akhir parabel (MOTION 2: transisi bertujuan).
 */
export function ParableGateExplorer() {
  const [stageIndex, setStageIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const stage = PARABLE_GATE_STAGES[stageIndex];
  const chosenId = answers[stage.id];
  const chosen = stage.choices.find((c) => c.id === chosenId) ?? null;
  const isLast = stageIndex === PARABLE_GATE_STAGES.length - 1;
  const gateOpenPercent = 100 - stageIndex * 30 - (isLast && chosen ? 40 : 0);

  return (
    <div className="mt-20 pt-14 border-t" style={{ borderColor: "var(--border-strong)" }}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="font-archival-mono text-[11px] uppercase tracking-[0.16em] mb-3 inline-flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
            <LawGateGlyph className="w-4 h-4" /> Ruang baca parabel
          </p>
          <h3 className="text-3xl sm:text-4xl font-normal tracking-tight leading-tight mb-4">Vor dem Gesetz: tiga ambang tafsir</h3>
          <p className="font-editorial-serif text-base leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
            Parabel ini terbit sendiri pada 1915 dan kemudian disisipkan ke Bab IX Der Process, saat seorang pastor penjara menceritakannya kepada Josef K. Pilih tafsir di setiap ambang; tidak ada jawaban yang dinilai benar.
          </p>

          <div
            aria-hidden="true"
            className="relative h-56 border-2 flex items-end justify-center overflow-hidden"
            style={{ borderColor: "var(--text-primary)" }}
          >
            <div
              className="h-[88%] border-x-2 border-t-2 transition-[width] duration-700 ease-out"
              style={{
                width: `${Math.max(4, gateOpenPercent * 0.62)}%`,
                borderColor: "var(--accent-signal)",
                backgroundColor: "var(--bg-recessed)",
              }}
            />
            <span className="absolute bottom-2 left-3 font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
              {isLast && chosen ? "PINTU DITUTUP" : `CELAH GERBANG ${Math.max(4, gateOpenPercent)}%`}
            </span>
          </div>

          <ol className="mt-4 flex gap-2" aria-label="Kemajuan tahap parabel">
            {PARABLE_GATE_STAGES.map((s, i) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => setStageIndex(i)}
                  aria-current={i === stageIndex ? "step" : undefined}
                  className="w-full min-h-[44px] border font-archival-mono text-[10px] tracking-wider"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: i === stageIndex ? "var(--text-primary)" : answers[s.id] ? "var(--bg-surface)" : "transparent",
                    color: i === stageIndex ? "var(--bg-primary)" : "var(--text-primary)",
                  }}
                >
                  {s.stageNumber}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-8" aria-live="polite">
          <p className="font-archival-mono text-[11px] tracking-wider mb-2" style={{ color: "var(--accent-signal)" }}>{stage.stageNumber}</p>
          <h4 className="text-2xl tracking-tight mb-5">{stage.title}</h4>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <blockquote lang="de" className="font-editorial-serif italic text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>{stage.germanExcerpt}</blockquote>
            <blockquote className="font-editorial-serif text-lg leading-relaxed">{stage.indonesianExcerpt}</blockquote>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            <div className="p-4 border" style={{ borderColor: "var(--border-subtle)" }}>
              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>Anggapan pria dari desa</p>
              <p className="text-sm leading-relaxed">{stage.countrymanAssumption}</p>
            </div>
            <div className="p-4 border" style={{ borderColor: "var(--border-subtle)" }}>
              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>Paradoks penjaga gerbang</p>
              <p className="text-sm leading-relaxed">{stage.gatekeeperParadox}</p>
            </div>
          </div>

          <fieldset className="mb-6">
            <legend className="font-editorial-serif text-xl leading-snug mb-4">{stage.readerPromptQuestion}</legend>
            <div className="space-y-2">
              {stage.choices.map((choice) => {
                const active = choice.id === chosenId;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAnswers((prev) => ({ ...prev, [stage.id]: choice.id }))}
                    className="w-full min-h-[52px] text-left px-4 py-3 border transition-colors hover:opacity-90"
                    style={{
                      borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--bg-recessed)" : "transparent",
                    }}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {chosen ? (
            <div className="p-5 border-t-2 mb-6" style={{ borderColor: "var(--accent-signal)", backgroundColor: "var(--bg-surface)" }}>
              <p className="font-editorial-serif text-base leading-relaxed">{chosen.philosophicalConsequence}</p>
            </div>
          ) : null}

          <details className="mb-6">
            <summary className="min-h-[44px] inline-flex items-center font-archival-mono text-[11px] uppercase tracking-wider">
              Lensa tafsir para pemikir ({stage.interpretiveLenses.length})
            </summary>
            <div className="mt-3 space-y-3">
              {stage.interpretiveLenses.map((lens) => (
                <div key={lens.lensName} className="pl-4 border-l" style={{ borderColor: "var(--border-strong)" }}>
                  <p className="text-sm font-medium">{lens.lensName} <span className="font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>/ {lens.thinker}</span></p>
                  <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{lens.interpretation}</p>
                </div>
              ))}
            </div>
          </details>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={stageIndex === 0}
              onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 border font-archival-mono text-[11px] uppercase tracking-wider disabled:opacity-40"
              style={{ borderColor: "var(--border-strong)" }}
            >
              Ambang sebelumnya
            </button>
            {isLast ? (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setStageIndex(0);
                }}
                className="min-h-[44px] px-4 border font-archival-mono text-[11px] uppercase tracking-wider"
                style={{ borderColor: "var(--border-strong)" }}
              >
                Baca ulang dari gerbang pertama
              </button>
            ) : (
              <button
                type="button"
                disabled={!chosen}
                onClick={() => setStageIndex((i) => Math.min(PARABLE_GATE_STAGES.length - 1, i + 1))}
                className="min-h-[44px] px-4 border font-archival-mono text-[11px] uppercase tracking-wider disabled:opacity-40"
                style={{ borderColor: "var(--border-strong)", backgroundColor: chosen ? "var(--accent-signal)" : "transparent", color: chosen ? "var(--accent-signal-ink)" : "var(--text-primary)" }}
              >
                {chosen ? "Lanjut ke ambang berikutnya" : "Pilih tafsir untuk melanjutkan"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
