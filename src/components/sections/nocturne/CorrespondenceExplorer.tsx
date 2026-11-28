"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import { ARCHIVAL_LETTERS } from "@/data/correspondence-archive";
import type { ArchivalLetter } from "@/types/archive";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { BookmarkRibbonGlyph } from "@/components/ui/CustomIcons";
import type { NotebookApi } from "@/hooks/useNotebook";

const REGISTER_LABELS: Record<ArchivalLetter["emotionalRegister"], string> = {
  "pengakuan-batin": "Pengakuan Batin",
  "kegelisahan-hukum": "Kegelisahan Hukum",
  "cinta-dan-jarak": "Cinta & Jarak",
  "persahabatan-sastra": "Persahabatan Sastra",
  "ketenangan-akhir": "Ketenangan Akhir",
};

interface CorrespondenceExplorerProps {
  notebook: NotebookApi;
}

export function CorrespondenceExplorer({ notebook }: CorrespondenceExplorerProps) {
  const [recipient, setRecipient] = useState<string>("semua");
  const [register, setRegister] = useState<ArchivalLetter["emotionalRegister"] | "semua">("semua");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedId, setSelectedId] = useState<string>(ARCHIVAL_LETTERS[0]?.id ?? "");

  const recipients = useMemo(() => {
    const names = Array.from(new Set(ARCHIVAL_LETTERS.map((l) => l.recipientName)));
    return ["semua", ...names];
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return ARCHIVAL_LETTERS.filter((letter) => {
      if (recipient !== "semua" && letter.recipientName !== recipient) return false;
      if (register !== "semua" && letter.emotionalRegister !== register) return false;
      if (!q) return true;
      return (
        letter.subjectTitle.toLowerCase().includes(q) ||
        letter.recipientName.toLowerCase().includes(q) ||
        letter.indonesianExcerpt.toLowerCase().includes(q) ||
        letter.germanExcerpt.toLowerCase().includes(q) ||
        String(letter.year).includes(q)
      );
    });
  }, [recipient, register, deferredQuery]);

  const activeLetter =
    filtered.find((l) => l.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setRecipient("semua");
    setRegister("semua");
    setQuery("");
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label htmlFor="letter-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Cari isi surat atau tahun
          </label>
          <input
            id="letter-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="contoh: kapak, hantu, Milena, 1915"
            className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
          />
        </div>
        <div>
          <label htmlFor="letter-recipient" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Penerima surat
          </label>
          <select
            id="letter-recipient"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
          >
            {recipients.map((name) => (
              <option key={name} value={name}>
                {name === "semua" ? "Semua penerima (28 surat)" : name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="letter-register" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Nada emosional
          </label>
          <select
            id="letter-register"
            value={register}
            onChange={(e) =>
              setRegister(e.target.value as ArchivalLetter["emotionalRegister"] | "semua")
            }
            className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
          >
            <option value="semua">Semua nada</option>
            {(Object.keys(REGISTER_LABELS) as ArchivalLetter["emotionalRegister"][]).map((key) => (
              <option key={key} value={key}>
                {REGISTER_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataStateBoundary
        status="idle"
        isEmpty={filtered.length === 0}
        loadingLabel="Membuka amplop korespondensi"
        emptyTitle="Tidak ada surat yang sesuai"
        emptyDescription="Penerima, nada, atau kata kunci tersebut tidak cocok dengan 28 surat dalam arsip ini."
        onResetFilter={resetFilters}
        resetButtonLabel="Tampilkan seluruh 28 surat"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <ul className="lg:col-span-5 space-y-1.5 max-h-[540px] overflow-y-auto pr-1" aria-label="Daftar surat historis">
            {filtered.map((letter) => {
              const isSelected = activeLetter?.id === letter.id;
              return (
                <li key={letter.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(letter.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className="w-full min-h-[56px] text-left px-3.5 py-2.5 border transition-colors"
                    style={{
                      borderColor: isSelected ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: isSelected ? "var(--bg-recessed)" : "transparent",
                    }}
                  >
                    <span className="flex items-center justify-between font-archival-mono text-[10px]" style={{ color: isSelected ? "var(--accent-signal)" : "var(--text-muted)" }}>
                      <span>{letter.date}</span>
                      <span>{letter.recipientName}</span>
                    </span>
                    <span className="block text-sm mt-1 leading-snug">{letter.subjectTitle}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-7" aria-live="polite">
            {activeLetter ? (
              <article
                className="p-6 sm:p-8 border space-y-5"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                  <div>
                    <p className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                      {activeLetter.catalogId} / {REGISTER_LABELS[activeLetter.emotionalRegister]}
                    </p>
                    <h4 className="text-2xl font-normal tracking-tight mt-1">
                      {activeLetter.subjectTitle}
                    </h4>
                    <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                      Kepada {activeLetter.recipientName} ({activeLetter.recipientRelation}) / {activeLetter.originPlace}, {activeLetter.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => notebook.toggleSaved(activeLetter.id)}
                    aria-pressed={notebook.isSaved(activeLetter.id)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 border font-archival-mono text-[11px] uppercase tracking-wider"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    <BookmarkRibbonGlyph className="w-3.5 h-3.5" filled={notebook.isSaved(activeLetter.id)} />
                    {notebook.isSaved(activeLetter.id) ? "Tersimpan" : "Simpan"}
                  </button>
                </div>

                <blockquote lang="de" className="font-editorial-serif italic text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  &ldquo;{activeLetter.germanExcerpt}&rdquo;
                </blockquote>
                <blockquote className="font-editorial-serif text-xl leading-relaxed pl-4 border-l-2" style={{ borderColor: "var(--accent-signal)" }}>
                  {activeLetter.indonesianExcerpt}
                </blockquote>

                <div className="space-y-3 pt-2">
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    <strong className="font-medium" style={{ color: "var(--text-primary)" }}>Konteks sejarah: </strong>
                    {activeLetter.historicalBackground}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    <strong className="font-medium" style={{ color: "var(--text-primary)" }}>Makna filosofis: </strong>
                    {activeLetter.philosophicalSignificance}
                  </p>
                  <p className="font-archival-mono text-[10px] pt-2" style={{ color: "var(--text-muted)" }}>
                    Edisi sumber: {activeLetter.sourceEdition}
                  </p>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </DataStateBoundary>
    </div>
  );
}
