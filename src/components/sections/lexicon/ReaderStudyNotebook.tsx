"use client";

import React, { useState } from "react";
import type { StudyNoteItem } from "@/types/archive";
import type { NotebookApi } from "@/hooks/useNotebook";
import { serializeNotesToMarkdown } from "@/lib/notebook-storage";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";

interface ReaderStudyNotebookProps {
  notebook: NotebookApi;
}

const TAG_LABELS: Record<StudyNoteItem["tag"], string> = {
  kutipan: "Kutipan",
  analisis: "Analisis",
  pertanyaan: "Pertanyaan",
  perbandingan: "Perbandingan",
};

export function ReaderStudyNotebook({ notebook }: ReaderStudyNotebookProps) {
  const [referenceTitle, setReferenceTitle] = useState("");
  const [personalReflection, setPersonalReflection] = useState("");
  const [tag, setTag] = useState<StudyNoteItem["tag"]>("analisis");
  const [sectionAnchor, setSectionAnchor] = useState("#karya-utama");
  const [formError, setFormError] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);
  const [filterTag, setFilterTag] = useState<StudyNoteItem["tag"] | "semua">("semua");

  const visibleNotes =
    filterTag === "semua"
      ? notebook.notes
      : notebook.notes.filter((n) => n.tag === filterTag);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    if (referenceTitle.trim().length < 3) {
      setFormError("Judul rujukan minimal 3 karakter (misalnya: Der Process Bab IX).");
      return;
    }
    if (personalReflection.trim().length < 10) {
      setFormError("Tuliskan catatan refleksi minimal 10 karakter agar tersimpan rapi.");
      return;
    }

    setFormError(null);
    notebook.addNote({
      referenceCode: `CAT-${String(notebook.notes.length + 1).padStart(2, "0")}`,
      referenceTitle: referenceTitle.trim(),
      personalReflection: personalReflection.trim(),
      tag,
      sectionAnchor,
    });
    setReferenceTitle("");
    setPersonalReflection("");
    setFormFeedback("Catatan berhasil disimpan ke penyimpanan lokal peramban Anda.");
  };

  const handleExportMarkdown = () => {
    const markdown = serializeNotesToMarkdown(notebook.notes);
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "catatan-studi-franz-kafka.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Formulir Catatan Studi Pembaca (R-26: submit nyata dengan validasi dan umpan balik) */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-5 p-6 border space-y-4"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-primary)",
        }}
      >
        <div>
          <p className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
            MEJA CATATAN STUDI LOKAL
          </p>
          <h3 className="text-2xl font-normal tracking-tight mt-1">
            Tulis catatan bacaan Anda sendiri
          </h3>
        </div>

        <div>
          <label htmlFor="note-ref-title" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Judul Karya, Aforisme, atau Istilah
          </label>
          <input
            id="note-ref-title"
            type="text"
            value={referenceTitle}
            onChange={(e) => setReferenceTitle(e.target.value)}
            placeholder="contoh: Aforisme Zürau #109 dan kesabaran"
            className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="note-tag-select" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Jenis catatan
            </label>
            <select
              id="note-tag-select"
              value={tag}
              onChange={(e) => setTag(e.target.value as StudyNoteItem["tag"])}
              className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }}
            >
              {(Object.keys(TAG_LABELS) as StudyNoteItem["tag"][]).map((k) => (
                <option key={k} value={k}>
                  {TAG_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="note-section-select" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Bab rujukan
            </label>
            <select
              id="note-section-select"
              value={sectionAnchor}
              onChange={(e) => setSectionAnchor(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }}
            >
              <option value="#kehidupan-ganda">Bab II: Biografi</option>
              <option value="#berkas-hukum">Bab III: Dossier</option>
              <option value="#karya-utama">Bab IV: Kanon Karya</option>
              <option value="#filsafat">Bab V: Filsafat</option>
              <option value="#malam-dan-surat">Bab VI: Surat & Zürau</option>
              <option value="#peta-praha">Bab VII: Peta Praha</option>
              <option value="#kronologi">Bab VIII: Kronologi</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="note-reflection-body" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
            Catatan & refleksi pribadi
          </label>
          <textarea
            id="note-reflection-body"
            rows={4}
            value={personalReflection}
            onChange={(e) => setPersonalReflection(e.target.value)}
            placeholder="Catat kutipan, pertanyaan tafsiran, atau hubungan antar karya..."
            className="w-full p-3 border bg-transparent font-editorial-serif text-base leading-relaxed"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
          />
        </div>

        {formError ? (
          <p role="alert" className="p-3 border text-sm" style={{ borderColor: "var(--accent-signal)", backgroundColor: "var(--bg-recessed)" }}>
            {formError}
          </p>
        ) : null}

        {formFeedback ? (
          <p role="status" className="p-3 border text-sm" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}>
            {formFeedback}
          </p>
        ) : null}

        <button
          type="submit"
          className="w-full min-h-[48px] px-4 py-2.5 border font-archival-mono text-xs uppercase tracking-[0.14em]"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--accent-signal)",
            color: "var(--accent-signal-ink)",
          }}
        >
          Simpan ke Buku Catatan Studi
        </button>
      </form>

      {/* Daftar Catatan Tersimpan */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Saring catatan studi">
            <button
              type="button"
              aria-pressed={filterTag === "semua"}
              onClick={() => setFilterTag("semua")}
              className="min-h-[38px] px-3 border font-archival-mono text-[11px]"
              style={{
                borderColor: filterTag === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: filterTag === "semua" ? "var(--bg-recessed)" : "transparent",
              }}
            >
              Semua ({notebook.notes.length})
            </button>
            {(Object.keys(TAG_LABELS) as StudyNoteItem["tag"][]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={filterTag === k}
                onClick={() => setFilterTag(k)}
                className="min-h-[38px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: filterTag === k ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: filterTag === k ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {TAG_LABELS[k]}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={notebook.notes.length === 0}
            onClick={handleExportMarkdown}
            className="min-h-[40px] px-3.5 border font-archival-mono text-[11px] uppercase tracking-wider disabled:opacity-40"
            style={{ borderColor: "var(--border-strong)" }}
          >
            Unduh Catatan (.md)
          </button>
        </div>

        <DataStateBoundary
          status={notebook.hydrated ? "idle" : "loading"}
          isEmpty={visibleNotes.length === 0}
          loadingLabel="Memuat buku catatan dari peramban"
          emptyTitle="Belum ada catatan studi tersimpan"
          emptyDescription="Gunakan formulir di sebelah kiri untuk mencatat kutipan atau pertanyaan filosofis Anda; catatan tersimpan aman di peramban lokal dan dapat diunduh sebagai berkas Markdown."
          onResetFilter={filterTag !== "semua" ? () => setFilterTag("semua") : undefined}
          resetButtonLabel="Tampilkan semua jenis catatan"
        >
          <ul className="space-y-3">
            {visibleNotes.map((note) => (
              <li
                key={note.id}
                className="p-5 border space-y-2.5"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-primary)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-archival-mono text-[11px]" style={{ color: "var(--accent-signal)" }}>
                    {note.referenceCode} / {TAG_LABELS[note.tag]}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={note.sectionAnchor}
                      className="font-archival-mono text-[11px] underline underline-offset-4"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Ke Bab
                    </a>
                    <button
                      type="button"
                      onClick={() => notebook.removeNote(note.id)}
                      className="min-h-[36px] px-2.5 border font-archival-mono text-[10px] uppercase tracking-wider"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
                <h4 className="text-lg font-medium">{note.referenceTitle}</h4>
                <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {note.personalReflection}
                </p>
              </li>
            ))}
          </ul>
        </DataStateBoundary>
      </div>
    </div>
  );
}
