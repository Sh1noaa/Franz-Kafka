"use client";

import React, { useState } from "react";
import type { LiteraryWork } from "@/types/archive";
import { WORK_CATEGORY_LABELS, LITERARY_PERIOD_LABELS } from "@/data/works-index";
import { BookmarkRibbonGlyph, NibPenGlyph } from "@/components/ui/CustomIcons";
import { formatAcademicCitation, type CitationStyle } from "@/lib/notebook-storage";
import { estimateReadingMinutes } from "@/lib/wcag-contrast";
import type { NotebookApi } from "@/hooks/useNotebook";

type ReaderTab = "tafsir" | "anatomi" | "tokoh" | "naskah";

const TABS: { id: ReaderTab; label: string }[] = [
  { id: "tafsir", label: "Tafsir Filosofis" },
  { id: "anatomi", label: "Anatomi Cerita" },
  { id: "tokoh", label: "Tokoh & Motif" },
  { id: "naskah", label: "Naskah Dwibahasa" },
];

const CITATION_LABELS: Record<CitationStyle, string> = {
  apa: "APA",
  mla: "MLA",
  chicago: "Chicago",
  "catatan-kaki-id": "Catatan kaki",
};

interface WorkReaderPanelProps {
  work: LiteraryWork;
  notebook: NotebookApi;
}

export function WorkReaderPanel({ work, notebook }: WorkReaderPanelProps) {
  const [tab, setTab] = useState<ReaderTab>("tafsir");
  const [showGerman, setShowGerman] = useState(true);
  const [citationStyle, setCitationStyle] = useState<CitationStyle>("catatan-kaki-id");
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");

  const citation = formatAcademicCitation(citationStyle, {
    germanTitle: work.germanTitle,
    indonesianTitle: work.indonesianTitle,
    yearPublished: work.yearPublished,
    publisher: work.publisherOriginal,
  });

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied("idle"), 2200);
  };

  const onTabKey = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex = (index + (event.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
    setTab(TABS[nextIndex].id);
    document.getElementById(`work-tab-${TABS[nextIndex].id}`)?.focus();
  };

  const maxTension = Math.max(1, ...work.structuralAnatomy.map((s) => s.tensionLevel));
  const saved = notebook.isSaved(work.id);

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" aria-labelledby={`work-title-${work.id}`}>
      {/* Kolom metadata seperti halaman judul */}
      <header className="lg:col-span-4 space-y-5">
        <p className="font-archival-mono text-[11px] tracking-wider" style={{ color: "var(--accent-signal)" }}>
          {work.catalogCode} / {WORK_CATEGORY_LABELS[work.category]}
        </p>
        <h3 id={`work-title-${work.id}`} className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.02]">
          {work.germanTitle}
        </h3>
        <p className="font-editorial-serif italic text-xl" style={{ color: "var(--text-secondary)" }}>
          {work.indonesianTitle}
        </p>

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm pt-4 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Ditulis</dt>
          <dd>{work.yearWritten}</dd>
          <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Terbit</dt>
          <dd>{work.yearPublished}, {work.publisherOriginal}</dd>
          <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Status</dt>
          <dd>{work.publicationStatus}</dd>
          <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Periode</dt>
          <dd>{LITERARY_PERIOD_LABELS[work.period]}</dd>
          <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Naskah</dt>
          <dd>{work.manuscriptFate}</dd>
        </dl>

        <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {work.historicalContext}
        </p>

        <div className="p-4 border space-y-3" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Gaya kutipan akademik">
            {(Object.keys(CITATION_LABELS) as CitationStyle[]).map((style) => (
              <button
                key={style}
                type="button"
                aria-pressed={citationStyle === style}
                onClick={() => setCitationStyle(style)}
                className="min-h-[36px] px-2 border font-archival-mono text-[10px] uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: citationStyle === style ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {CITATION_LABELS[style]}
              </button>
            ))}
          </div>
          <p className="font-editorial-serif text-sm leading-relaxed">{citation}</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyCitation}
              className="min-h-[44px] px-3 py-2 border font-archival-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{ borderColor: "var(--border-strong)" }}
            >
              {copied === "ok" ? "Kutipan tersalin" : copied === "fail" ? "Gagal menyalin, salin manual" : "Salin kutipan"}
            </button>
            <button
              type="button"
              onClick={() => notebook.toggleSaved(work.id)}
              aria-pressed={saved}
              className="min-h-[44px] inline-flex items-center gap-2 px-3 py-2 border font-archival-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-90"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: saved ? "var(--accent-signal)" : "transparent",
                color: saved ? "var(--accent-signal-ink)" : "var(--text-primary)",
              }}
            >
              <BookmarkRibbonGlyph className="w-3.5 h-3.5" filled={saved} />
              {saved ? "Tersimpan" : "Simpan karya"}
            </button>
          </div>
        </div>
      </header>

      {/* Kolom pembaca */}
      <div className="lg:col-span-8">
        <blockquote className="font-editorial-serif text-2xl sm:text-3xl leading-snug mb-8 pb-8 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          {work.openingThesis}
        </blockquote>

        <div role="tablist" aria-label={`Bagian pembacaan ${work.germanTitle}`} className="flex flex-wrap gap-0 border-b mb-6" style={{ borderColor: "var(--border-strong)" }}>
          {TABS.map((t, index) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                id={`work-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`work-panel-${t.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onTabKey(e, index)}
                className="min-h-[44px] px-4 py-2 font-archival-mono text-[11px] uppercase tracking-wider -mb-px border-b-2 transition-colors"
                style={{
                  borderColor: active ? "var(--accent-signal)" : "transparent",
                  color: active ? "var(--text-primary)" : "var(--text-muted)",
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div id={`work-panel-${tab}`} role="tabpanel" aria-labelledby={`work-tab-${tab}`} tabIndex={0} className="focus-visible:outline-offset-8">
          {tab === "tafsir" ? (
            <div className="space-y-5">
              <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                Waktu baca kira-kira {estimateReadingMinutes([work.synopsis, ...work.philosophicalExegesis])} menit
              </p>
              <p className="font-editorial-serif text-lg leading-relaxed">{work.synopsis}</p>
              {work.philosophicalExegesis.map((para, i) => (
                <p key={i} className="font-editorial-serif text-[17px] leading-[1.75]" style={{ color: "var(--text-secondary)" }}>
                  {i === 0 ? (
                    <span className="float-left text-5xl leading-[0.85] mr-2 mt-1 font-normal" style={{ color: "var(--accent-signal)" }}>
                      {para.charAt(0)}
                    </span>
                  ) : null}
                  {i === 0 ? para.slice(1) : para}
                </p>
              ))}
            </div>
          ) : null}

          {tab === "anatomi" ? (
            <ol className="space-y-0">
              {work.structuralAnatomy.map((stage) => (
                <li key={stage.order} className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr] gap-4 py-5 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <div>
                    <p className="font-archival-mono text-[11px]" style={{ color: "var(--accent-signal)" }}>{stage.order}</p>
                    <div className="mt-2 flex items-end gap-[2px] h-10" aria-label={`Ketegangan ${stage.tensionLevel} dari 10`} role="img">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <span
                          key={i}
                          className="w-1 sm:w-1.5"
                          style={{
                            height: `${((i + 1) / 10) * 100}%`,
                            backgroundColor: i < stage.tensionLevel ? (stage.tensionLevel === maxTension ? "var(--accent-signal)" : "var(--text-secondary)") : "var(--border-subtle)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg tracking-tight mb-1.5">{stage.title}</h4>
                    <p className="font-editorial-serif text-base leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>{stage.summary}</p>
                    <p className="text-sm leading-relaxed"><span className="font-archival-mono text-[10px] uppercase tracking-wider mr-2" style={{ color: "var(--text-muted)" }}>Poros filosofis</span>{stage.philosophicalPivot}</p>
                  </div>
                </li>
              ))}
            </ol>
          ) : null}

          {tab === "tokoh" ? (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="md:col-span-3 space-y-4">
                <h4 className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Tokoh</h4>
                {work.characters.map((c) => (
                  <div key={c.id} className="pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                    <p className="text-lg tracking-tight">{c.name}</p>
                    <p className="font-archival-mono text-[11px] mb-2" style={{ color: "var(--accent-signal)" }}>{c.role}</p>
                    <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{c.allegoricalFunction}</p>
                    <p className="text-sm mt-1.5" style={{ color: "var(--text-muted)" }}>{c.relationToProtagonist}</p>
                  </div>
                ))}
              </div>
              <div className="md:col-span-2 space-y-3">
                <h4 className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Motif kunci</h4>
                {work.keyMotifs.map((m) => (
                  <div key={m.motif} className="p-3 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                    <p className="font-editorial-serif italic text-base mb-1">{m.motif}</p>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{m.symbolism}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "naskah" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                  <NibPenGlyph className="w-3.5 h-3.5" /> Teks Jerman domain publik, terjemahan Indonesia arsip ini
                </p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showGerman}
                  onClick={() => setShowGerman((v) => !v)}
                  className="min-h-[44px] px-3 border font-archival-mono text-[11px] uppercase tracking-wider"
                  style={{ borderColor: "var(--border-strong)" }}
                >
                  {showGerman ? "Sembunyikan Jerman" : "Tampilkan Jerman"}
                </button>
              </div>
              {work.excerpts.map((ex) => (
                <figure key={ex.id} className="pb-6 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-3" style={{ color: "var(--accent-signal)" }}>{ex.contextLabel}</p>
                  <div className={`grid gap-6 ${showGerman ? "md:grid-cols-2" : "grid-cols-1"}`}>
                    {showGerman ? (
                      <blockquote lang="de" className="font-editorial-serif italic text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {ex.germanOriginal}
                      </blockquote>
                    ) : null}
                    <blockquote className="font-editorial-serif text-lg leading-relaxed">{ex.indonesianTranslation}</blockquote>
                  </div>
                  <figcaption className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{ex.literaryNote}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
