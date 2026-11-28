"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import { BUREAUCRACY_DOSSIERS } from "@/data/bureaucracy-dossiers";
import { COLUMN_SUIT_HOTSPOTS } from "@/data/biography-circadian";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { HotspotPhotoPlate } from "@/components/ui/HotspotPhotoPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { DossierStampGlyph, BookmarkRibbonGlyph } from "@/components/ui/CustomIcons";
import { useSimulatedArchiveLoad } from "@/hooks/useSimulatedArchiveLoad";
import type { NotebookApi } from "@/hooks/useNotebook";

interface BureaucracyDossierSectionProps {
  notebook: NotebookApi;
}

/**
 * BAB III: Meja berkas hukum. Tab laci kartu di kiri, berkas terbuka di tengah,
 * kartu identitas Dr. Juris (foto berjas di depan pilar) di kanan.
 * Komposisi tiga kolom tak simetris yang meniru meja kerja kantor asuransi.
 */
export function BureaucracyDossierSection({ notebook }: BureaucracyDossierSectionProps) {
  const { status, retry } = useSimulatedArchiveLoad(BUREAUCRACY_DOSSIERS, (l) => l.length > 0);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<string>("semua");
  const deferredQuery = useDeferredValue(query);

  const departments = useMemo(() => {
    const set = new Set<string>();
    for (const d of BUREAUCRACY_DOSSIERS) set.add(d.department);
    return ["semua", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return BUREAUCRACY_DOSSIERS.filter((d) => {
      if (department !== "semua" && d.department !== department) return false;
      if (!q) return true;
      return (
        d.indonesianTitle.toLowerCase().includes(q) ||
        d.officialGermanTitle.toLowerCase().includes(q) ||
        d.industrialSector.toLowerCase().includes(q) ||
        d.literaryEchoWork.toLowerCase().includes(q) ||
        String(d.year).includes(q)
      );
    }).sort((a, b) => a.year - b.year);
  }, [deferredQuery, department]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    filtered.find((d) => d.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setQuery("");
    setDepartment("semua");
  };

  return (
    <section
      id="berkas-hukum"
      aria-labelledby="berkas-hukum-title"
      className="py-20 sm:py-28 border-b"
      style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="III"
          catalogLabel="DOSSIER BIROKRASI"
          title="Berkas kecelakaan kerja yang ditulis oleh pengarang Der Process."
          leadThesis="Selama empat belas tahun Kafka menyusun laporan tentang jari yang terpotong mesin serut kayu, tambang batu yang runtuh, dan banding klasifikasi risiko pabrik. Bahasa kantor itu kemudian menyusup ke dalam ruang sidang dan kastil dalam fiksinya."
          rightAnnotation="ARBEITER-UNFALL-VERSICHERUNGS-ANSTALT"
        />
        <h2 id="berkas-hukum-title" className="sr-only">
          Dossier birokrasi Franz Kafka
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1">
            <label htmlFor="dossier-search" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Cari berkas (judul, sektor, tahun, karya terkait)
            </label>
            <input
              id="dossier-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="contoh: mesin serut, 1910, Der Process"
              className="w-full min-h-[44px] px-3 py-2 border bg-transparent font-editorial-serif text-base"
              style={{ borderColor: "var(--border-strong)", color: "var(--text-primary)" }}
            />
          </div>
          <div className="sm:w-72">
            <label htmlFor="dossier-dept" className="block font-archival-mono text-[11px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Instansi
            </label>
            <select
              id="dossier-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d === "semua" ? "Semua instansi" : d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <DataStateBoundary
          status={status}
          isEmpty={filtered.length === 0}
          loadingLabel="Membuka lemari berkas kantor asuransi"
          emptyTitle="Tidak ada berkas yang cocok"
          emptyDescription="Kata kunci atau instansi yang dipilih tidak menemukan berkas. Coba kata lain seperti nama sektor industri atau tahun antara 1906 dan 1922."
          onResetFilter={resetFilters}
          resetButtonLabel="Hapus filter berkas"
          onRetryError={retry}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Tab laci */}
            <nav aria-label="Daftar berkas" className="lg:col-span-3">
              <ul className="space-y-1.5 max-h-[640px] overflow-y-auto pr-1">
                {filtered.map((d) => {
                  const active = selected?.id === d.id;
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(d.id)}
                        aria-current={active ? "true" : undefined}
                        className="w-full min-h-[52px] text-left px-3 py-2.5 border transition-colors hover:opacity-90"
                        style={{
                          borderColor: active ? "var(--border-strong)" : "var(--border-subtle)",
                          backgroundColor: active ? "var(--bg-primary)" : "transparent",
                        }}
                      >
                        <span className="flex items-center justify-between font-archival-mono text-[10px] tracking-wider" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                          <span>{d.dossierNumber}</span>
                          <span>{d.year}</span>
                        </span>
                        <span className="block text-sm leading-snug mt-1">{d.indonesianTitle}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Berkas terbuka */}
            <div className="lg:col-span-6" aria-live="polite">
              {selected ? (
                <article
                  className="relative p-6 sm:p-8 border"
                  style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)" }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-5 rotate-[8deg] px-2 py-1 border-2 font-archival-mono text-[10px] tracking-[0.2em]"
                    style={{ borderColor: "var(--accent-signal)", color: "var(--accent-signal)" }}
                  >
                    {selected.year}
                  </div>

                  <div className="flex items-center gap-2 mb-3" style={{ color: "var(--text-muted)" }}>
                    <DossierStampGlyph className="w-4 h-4" />
                    <span className="font-archival-mono text-[11px] tracking-wider">
                      {selected.dossierNumber} / {selected.department}
                    </span>
                  </div>

                  <p className="font-editorial-serif italic text-base mb-1 pr-16" style={{ color: "var(--text-secondary)" }}>
                    {selected.officialGermanTitle}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-normal tracking-tight mb-2 pr-16">{selected.indonesianTitle}</h3>
                  <p className="font-archival-mono text-[11px] mb-6" style={{ color: "var(--text-muted)" }}>
                    Sektor: {selected.industrialSector}
                  </p>

                  <p className="font-editorial-serif text-[17px] leading-relaxed mb-6">{selected.historicalSummary}</p>

                  <h4 className="font-archival-mono text-[11px] uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
                    Temuan teknis dalam berkas
                  </h4>
                  <ol className="space-y-2 mb-8">
                    {selected.technicalFindings.map((f, i) => (
                      <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 text-sm leading-relaxed">
                        <span className="font-archival-mono text-[11px]" style={{ color: "var(--accent-signal)" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span style={{ color: "var(--text-secondary)" }}>{f}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="p-4 sm:p-5 border-t-2" style={{ borderColor: "var(--accent-signal)", backgroundColor: "var(--bg-surface)" }}>
                    <p className="font-archival-mono text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--accent-signal)" }}>
                      Gema sastra: {selected.literaryEchoWork}
                    </p>
                    <p className="font-editorial-serif text-base leading-relaxed">{selected.literaryEchoAnalysis}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-archival-mono text-[10px]" style={{ color: "var(--text-muted)" }}>
                      Sumber: {selected.archivalSource}
                    </p>
                    <button
                      type="button"
                      onClick={() => notebook.toggleSaved(selected.id)}
                      aria-pressed={notebook.isSaved(selected.id)}
                      className="min-h-[44px] inline-flex items-center gap-2 px-3 py-2 border font-archival-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-90"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      <BookmarkRibbonGlyph className="w-3.5 h-3.5" filled={notebook.isSaved(selected.id)} />
                      {notebook.isSaved(selected.id) ? "Tersimpan di Catatan" : "Simpan Berkas"}
                    </button>
                  </div>
                </article>
              ) : null}
            </div>

            {/* Kartu identitas pegawai */}
            <aside className="lg:col-span-3 space-y-5" aria-label="Kartu identitas pegawai Dr. Juris Franz Kafka">
              <HotspotPhotoPlate
                src="/images/kafka-column-suit.jpg"
                alt="Franz Kafka tersenyum mengenakan setelan tiga potong, bersandar pada alas pilar batu dengan tangan tergenggam"
                width={736}
                height={824}
                treatment="dossier-gelatin"
                hotspots={COLUMN_SUIT_HOTSPOTS}
                plateCaption="Dr. jur. Franz Kafka, pegawai lembaga asuransi"
                plateCode="KARTU III.B"
              />
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm p-4 border" style={{ borderColor: "var(--border-subtle)" }}>
                <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Gelar</dt>
                <dd>Doktor Hukum, Universitas Karl-Ferdinand, 18 Juni 1906</dd>
                <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Masuk</dt>
                <dd>30 Juli 1908, lembaga asuransi kecelakaan pekerja Kerajaan Bohemia</dd>
                <dt className="font-archival-mono text-[10px] uppercase tracking-wider pt-0.5" style={{ color: "var(--text-muted)" }}>Pensiun</dt>
                <dd>1 Juli 1922, karena tuberkulosis</dd>
              </dl>
            </aside>
          </div>
        </DataStateBoundary>
      </div>
    </section>
  );
}
