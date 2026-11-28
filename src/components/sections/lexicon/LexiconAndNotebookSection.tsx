"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import { GERMAN_LEXICON_ENTRIES } from "@/data/german-lexicon";
import { SCHOLARLY_QUESTIONS } from "@/data/scholarly-questions";
import type { ScholarlyQuestion } from "@/types/archive";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import type { NotebookApi } from "@/hooks/useNotebook";
import { ReaderStudyNotebook } from "./ReaderStudyNotebook";
import { DeepThematicEssaysPanel } from "./DeepThematicEssaysPanel";

const QUESTION_CAT_LABELS: Record<ScholarlyQuestion["category"], string> = {
  terjemahan: "Terjemahan & Bahasa",
  biografi: "Biografi",
  filsafat: "Filsafat",
  "wasiat-naskah": "Wasiat & Naskah",
};

interface LexiconAndNotebookSectionProps {
  notebook: NotebookApi;
}

/**
 * BAB IX: Glosarium 36 Istilah Jerman-Indonesia, Meja Catatan Studi Pembaca,
 * dan 18 Pertanyaan Ilmiah Spesifik Franz Kafka (memenuhi R-28 tanpa FAQ generik).
 */
export function LexiconAndNotebookSection({ notebook }: LexiconAndNotebookSectionProps) {
  const [lexQuery, setLexQuery] = useState("");
  const deferredLexQuery = useDeferredValue(lexQuery);
  const [activeTermId, setActiveTermId] = useState<string>(GERMAN_LEXICON_ENTRIES[0]?.id ?? "");

  const [qCategory, setQCategory] = useState<ScholarlyQuestion["category"] | "semua">("semua");
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(
    SCHOLARLY_QUESTIONS[0]?.id ?? null
  );

  const filteredTerms = useMemo(() => {
    const q = deferredLexQuery.trim().toLowerCase();
    if (!q) return GERMAN_LEXICON_ENTRIES;
    return GERMAN_LEXICON_ENTRIES.filter(
      (entry) =>
        entry.term.toLowerCase().includes(q) ||
        entry.literalMeaning.toLowerCase().includes(q) ||
        entry.philosophicalMeaning.toLowerCase().includes(q) ||
        entry.keyWorkAppearance.toLowerCase().includes(q)
    );
  }, [deferredLexQuery]);

  const activeTerm =
    filteredTerms.find((t) => t.id === activeTermId) ?? filteredTerms[0] ?? null;

  const filteredQuestions = useMemo(() => {
    if (qCategory === "semua") return SCHOLARLY_QUESTIONS;
    return SCHOLARLY_QUESTIONS.filter((q) => q.category === qCategory);
  }, [qCategory]);

  return (
    <section
      id="glosarium-dan-tanya"
      aria-labelledby="glosarium-title"
      className="py-20 sm:py-28"
      style={{ backgroundColor: "var(--bg-surface)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
        <div>
          <SectionHeaderPlate
            romanOrder="IX"
            catalogLabel="GLOSARIUM JERMAN, CATATAN STUDI & KAJIAN KHUSUS"
            title="Kamus istilah asli Kafka, buku catatan Anda, dan delapan belas pertanyaan pokok."
            leadThesis="Banyak ketajaman filsafat Kafka bersembunyi di dalam makna ganda satu kata bahasa Jerman (seperti Schuld, Schloss, atau Ungeziefer). Telusuri kamus ini lalu simpan catatan pembacaan Anda sendiri."
            rightAnnotation={`${GERMAN_LEXICON_ENTRIES.length} ISTILAH / ${SCHOLARLY_QUESTIONS.length} KAJIAN`}
          />
          <h2 id="glosarium-title" className="sr-only">
            Glosarium Istilah Jerman dan Buku Catatan Studi
          </h2>

          {/* Glosarium Istilah Jerman */}
          <div className="space-y-6">
            <div className="max-w-md">
              <label htmlFor="lexicon-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                Cari kata Jerman atau arti Indonesia
              </label>
              <input
                id="lexicon-search"
                type="search"
                value={lexQuery}
                onChange={(e) => setLexQuery(e.target.value)}
                placeholder="contoh: Schuld, Ungeziefer, Ausweg, Schloss"
                className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
                style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
              />
            </div>

            <DataStateBoundary
              status="idle"
              isEmpty={filteredTerms.length === 0}
              loadingLabel="Membuka indeks istilah Jerman"
              emptyTitle="Istilah tidak ditemukan"
              emptyDescription="Tidak ada entri glosarium yang cocok dengan kata pencarian tersebut."
              onResetFilter={() => setLexQuery("")}
              resetButtonLabel="Tampilkan seluruh 36 istilah"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 flex flex-wrap content-start gap-1.5 max-h-[440px] overflow-y-auto pr-1">
                  {filteredTerms.map((entry) => {
                    const active = activeTerm?.id === entry.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveTermId(entry.id)}
                        className="min-h-[42px] px-3 py-1.5 border font-editorial-serif text-base transition-colors"
                        style={{
                          borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                          backgroundColor: active ? "var(--accent-signal)" : "var(--bg-primary)",
                          color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
                        }}
                      >
                        {entry.term}
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7" aria-live="polite">
                  {activeTerm ? (
                    <article
                      className="p-6 sm:p-8 border space-y-5"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--bg-primary)",
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                        <div>
                          <p className="font-archival-mono text-xs" style={{ color: "var(--accent-signal)" }}>
                            {activeTerm.grammaticalGender} / pelafalan: {activeTerm.phoneticHint}
                          </p>
                          <h3 lang="de" className="text-3xl sm:text-4xl font-normal tracking-tight mt-1">
                            {activeTerm.term}
                          </h3>
                        </div>
                        <span className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                          {activeTerm.keyWorkAppearance}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <p className="text-base">
                          <strong className="font-medium">Arti harfiah: </strong>
                          {activeTerm.literalMeaning}
                        </p>
                        <p className="font-editorial-serif text-[17px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          <strong className="font-editorial-sans text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            Muatan filosofis:{" "}
                          </strong>
                          {activeTerm.philosophicalMeaning}
                        </p>
                        <p className="text-sm leading-relaxed p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                          <strong className="font-medium">Dilema terjemahan: </strong>
                          {activeTerm.translationDilemma}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                        <blockquote lang="de" className="font-editorial-serif italic text-base" style={{ color: "var(--text-secondary)" }}>
                          &ldquo;{activeTerm.exampleSentenceGerman}&rdquo;
                        </blockquote>
                        <blockquote className="font-editorial-serif text-base">
                          &ldquo;{activeTerm.exampleSentenceIndonesian}&rdquo;
                        </blockquote>
                      </div>
                    </article>
                  ) : null}
                </div>
              </div>
            </DataStateBoundary>
          </div>
        </div>

        {/* Buku Catatan Studi Pembaca */}
        <div className="pt-14 border-t" style={{ borderColor: "var(--border-strong)" }}>
          <ReaderStudyNotebook notebook={notebook} />
        </div>

        {/* Lima Esai Monografi Tematik Panjang */}
        <DeepThematicEssaysPanel />

        {/* 18 Pertanyaan Ilmiah Spesifik Kafka (R-28) */}
        <div className="pt-14 border-t space-y-6" style={{ borderColor: "var(--border-strong)" }}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-archival-mono text-xs uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
                KAJIAN & PERTANYAAN SPESIFIK SASTRA KAFKA
              </p>
              <h3 className="text-3xl font-normal tracking-tight">
                Delapan belas pertanyaan yang paling sering keliru dijawab
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Saring topik pertanyaan">
              <button
                type="button"
                aria-pressed={qCategory === "semua"}
                onClick={() => setQCategory("semua")}
                className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: qCategory === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: qCategory === "semua" ? "var(--accent-signal)" : "transparent",
                  color: qCategory === "semua" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Semua ({SCHOLARLY_QUESTIONS.length})
              </button>
              {(Object.keys(QUESTION_CAT_LABELS) as ScholarlyQuestion["category"][]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={qCategory === cat}
                  onClick={() => setQCategory(cat)}
                  className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
                  style={{
                    borderColor: qCategory === cat ? "var(--accent-signal)" : "var(--border-subtle)",
                    backgroundColor: qCategory === cat ? "var(--accent-signal)" : "transparent",
                    color: qCategory === cat ? "var(--accent-signal-ink)" : "var(--text-primary)",
                  }}
                >
                  {QUESTION_CAT_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          <ol className="border-t" style={{ borderColor: "var(--border-strong)" }}>
            {filteredQuestions.map((item) => {
              const isOpen = item.id === openQuestionId;
              return (
                <li key={item.id} className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <h4>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`question-panel-${item.id}`}
                      onClick={() => setOpenQuestionId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] py-4 grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-3 text-left transition-opacity hover:opacity-85"
                    >
                      <span className="font-archival-mono text-xs" style={{ color: "var(--accent-signal)" }}>
                        {item.code}
                      </span>
                      <span className="text-base sm:text-lg tracking-tight">{item.question}</span>
                      <span aria-hidden="true" className="font-archival-mono text-sm">
                        {isOpen ? "\u2212" : "+"}
                      </span>
                    </button>
                  </h4>
                  {isOpen ? (
                    <div id={`question-panel-${item.id}`} className="pb-6 pl-0 sm:pl-[5.25rem] space-y-3">
                      <p className="font-medium text-base leading-relaxed">{item.shortAnswer}</p>
                      {item.deepExplanation.map((para, idx) => (
                        <p key={idx} className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {para}
                        </p>
                      ))}
                      <p className="font-archival-mono text-[11px] pt-1" style={{ color: "var(--text-muted)" }}>
                        Rujukan: {item.primaryReference}
                      </p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
