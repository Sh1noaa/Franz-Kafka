"use client";

import React, { useMemo, useState } from "react";
import { CIRCADIAN_SLOTS, BIOGRAPHY_CHAPTERS, YOUNG_ATELIER_HOTSPOTS } from "@/data/biography-circadian";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { HotspotPhotoPlate } from "@/components/ui/HotspotPhotoPlate";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { useSimulatedArchiveLoad } from "@/hooks/useSimulatedArchiveLoad";
import { CircadianDial, normalizeSpan } from "./CircadianDial";
import { KafkaDrawingsCatalogPanel } from "./KafkaDrawingsCatalogPanel";
import type { CircadianSlot } from "@/types/archive";

const REALM_LABEL: Record<CircadianSlot["realm"], string> = {
  "siang-birokrasi": "Siang: Birokrasi",
  "jeda-pemulihan": "Jeda: Pemulihan",
  "malam-sastra": "Malam: Sastra",
};

function slotContainsHour(slot: CircadianSlot, hour: number): boolean {
  const { start, end } = normalizeSpan(slot);
  const h = hour < start ? hour + 24 : hour;
  return h >= start && h < end;
}

/**
 * BAB II: Diptych asimetris 5:7. Kiri: pelat museum foto studio muda + jam sirkadian.
 * Kanan: bab kehidupan dalam akordeon. Tata letak ini berbeda dari Hero (R-05).
 */
export function BiographyDoubleLifeSection() {
  const { status, retry } = useSimulatedArchiveLoad(CIRCADIAN_SLOTS, (l) => l.length > 0);
  const [hour, setHour] = useState(23);
  const [pinnedSlotId, setPinnedSlotId] = useState<string | null>(null);
  const [openChapterId, setOpenChapterId] = useState<string | null>(BIOGRAPHY_CHAPTERS[0]?.id ?? null);

  const activeSlot = useMemo(() => {
    if (pinnedSlotId) return CIRCADIAN_SLOTS.find((s) => s.id === pinnedSlotId) ?? null;
    return CIRCADIAN_SLOTS.find((s) => slotContainsHour(s, hour)) ?? null;
  }, [hour, pinnedSlotId]);

  const realmTotals = useMemo(() => {
    const totals: Record<CircadianSlot["realm"], number> = {
      "siang-birokrasi": 0,
      "jeda-pemulihan": 0,
      "malam-sastra": 0,
    };
    for (const slot of CIRCADIAN_SLOTS) {
      const { start, end } = normalizeSpan(slot);
      totals[slot.realm] += end - start;
    }
    return totals;
  }, []);

  return (
    <section
      id="kehidupan-ganda"
      aria-labelledby="kehidupan-ganda-title"
      className="py-20 sm:py-28 border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="II"
          catalogLabel="KEHIDUPAN GANDA"
          title="Pegawai asuransi di siang hari, penulis di malam hari."
          leadThesis="Kafka membagi hari menjadi dua wilayah yang saling memusuhi. Jam di bawah ini mengikuti jadwal yang ia gambarkan sendiri kepada Felice Bauer pada 1912: kantor sampai pukul dua siang, tidur sore, dan menulis jauh melewati tengah malam."
          rightAnnotation="PRAHA / 1908 SAMPAI 1922"
        />
        <h2 id="kehidupan-ganda-title" className="sr-only">
          Kehidupan ganda Franz Kafka
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Kolom kiri 5/12 */}
          <div className="lg:col-span-5 space-y-10">
            <HotspotPhotoPlate
              src="/images/kafka-young-atelier.jpg"
              alt="Potret studio Franz Kafka muda dengan rambut gelap tersisir ke atas, jas dan dasi bergaris"
              width={255}
              height={340}
              treatment="museum-sepia"
              hotspots={YOUNG_ATELIER_HOTSPOTS}
              plateCaption="Potret studio, masa muda di Praha"
              plateCode="PELAT II.A"
            />

            <DataStateBoundary
              status={status}
              isEmpty={CIRCADIAN_SLOTS.length === 0}
              loadingLabel="Memuat jadwal harian dari surat 1912"
              emptyTitle="Jadwal harian belum tersedia"
              emptyDescription="Rincian jam kerja dan jam menulis Kafka belum dimuat ke laci ini."
              onRetryError={retry}
            >
              <div
                className="p-5 border"
                style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}
              >
                <CircadianDial
                  slots={CIRCADIAN_SLOTS}
                  activeSlotId={activeSlot?.id ?? null}
                  currentHour={hour}
                  onSelect={(id) => {
                    const slot = CIRCADIAN_SLOTS.find((s) => s.id === id);
                    setPinnedSlotId(id);
                    if (slot) setHour(slot.startHour % 24);
                  }}
                />

                <div className="mt-5">
                  <label
                    htmlFor="circadian-hour"
                    className="block font-archival-mono text-[11px] uppercase tracking-wider mb-2"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Geser jam dalam sehari
                  </label>
                  <input
                    id="circadian-hour"
                    type="range"
                    min={0}
                    max={23.5}
                    step={0.5}
                    value={hour}
                    onChange={(e) => {
                      setPinnedSlotId(null);
                      setHour(Number(e.target.value));
                    }}
                    className="w-full accent-[var(--accent-signal)]"
                  />
                </div>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2" aria-label="Pembagian jam per wilayah">
                  {(Object.keys(realmTotals) as CircadianSlot["realm"][]).map((realm) => (
                    <li
                      key={realm}
                      className="flex items-center gap-2 font-archival-mono text-[11px]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-2.5 h-2.5 border"
                        style={{
                          backgroundColor:
                            realm === "malam-sastra"
                              ? "var(--accent-signal)"
                              : realm === "siang-birokrasi"
                                ? "var(--text-secondary)"
                                : "var(--bg-recessed)",
                          borderColor: "var(--border-strong)",
                        }}
                      />
                      {REALM_LABEL[realm]} ({realmTotals[realm]} jam)
                    </li>
                  ))}
                </ul>
              </div>
            </DataStateBoundary>
          </div>

          {/* Kolom kanan 7/12 */}
          <div className="lg:col-span-7 space-y-10">
            <div aria-live="polite">
              {activeSlot ? (
                <article
                  className="border-l-0 border p-6 sm:p-8"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor:
                      activeSlot.realm === "malam-sastra" ? "var(--bg-recessed)" : "var(--bg-surface)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="font-archival-mono text-xs tracking-wider" style={{ color: "var(--accent-signal)" }}>
                      {activeSlot.hourRange} / {REALM_LABEL[activeSlot.realm]}
                    </span>
                    <span className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                      {activeSlot.location}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-normal tracking-tight mb-4">{activeSlot.title}</h3>
                  <p className="font-editorial-serif text-lg leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                    {activeSlot.activitySummary}
                  </p>
                  <blockquote
                    className="font-editorial-serif italic text-xl leading-snug pl-5 border-l-2 mb-2"
                    style={{ borderColor: "var(--accent-signal)" }}
                  >
                    {activeSlot.primarySourceQuote}
                  </blockquote>
                  <p className="font-archival-mono text-[11px] pl-5 mb-5" style={{ color: "var(--text-muted)" }}>
                    {activeSlot.sourceCitation}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {activeSlot.biographicalDetail}
                  </p>
                </article>
              ) : (
                <p className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
                  Tidak ada catatan untuk jam ini.
                </p>
              )}
            </div>

            <div>
              <h3 className="font-archival-mono text-xs uppercase tracking-[0.16em] mb-4" style={{ color: "var(--text-muted)" }}>
                Delapan Bab Kehidupan, 1883 sampai 1924
              </h3>
              <ol className="border-t" style={{ borderColor: "var(--border-subtle)" }}>
                {BIOGRAPHY_CHAPTERS.map((chapter, index) => {
                  const isOpen = chapter.id === openChapterId;
                  return (
                    <li key={chapter.id} className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                      <h4>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`chapter-panel-${chapter.id}`}
                          onClick={() => setOpenChapterId(isOpen ? null : chapter.id)}
                          className="w-full min-h-[56px] py-4 grid grid-cols-[3rem_1fr_auto] sm:grid-cols-[3.5rem_7rem_1fr_auto] items-baseline gap-3 text-left transition-opacity hover:opacity-85"
                        >
                          <span className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="hidden sm:block font-archival-mono text-xs" style={{ color: "var(--accent-signal)" }}>
                            {chapter.years}
                          </span>
                          <span className="text-lg sm:text-xl tracking-tight">{chapter.title}</span>
                          <span aria-hidden="true" className="font-archival-mono text-sm">
                            {isOpen ? "\u2212" : "+"}
                          </span>
                        </button>
                      </h4>
                      {isOpen ? (
                        <div id={`chapter-panel-${chapter.id}`} className="pb-6 sm:pl-[10.5rem] pl-12 space-y-4">
                          <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                            <span className="sm:hidden">{chapter.years} / </span>
                            {chapter.pragueAddress}
                          </p>
                          <p className="font-editorial-serif italic text-base" style={{ color: "var(--text-secondary)" }}>
                            {chapter.subtitle}
                          </p>
                          {chapter.narrative.map((para, pIdx) => (
                            <p key={pIdx} className="font-editorial-serif text-base sm:text-[17px] leading-relaxed">
                              {para}
                            </p>
                          ))}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            <div className="p-3 border" style={{ borderColor: "var(--border-subtle)" }}>
                              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                                Ketegangan pokok
                              </p>
                              <p className="text-sm leading-relaxed">{chapter.definingTension}</p>
                            </div>
                            <div className="p-3 border" style={{ borderColor: "var(--border-subtle)" }}>
                              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                                Artefak sejarah
                              </p>
                              <p className="text-sm leading-relaxed">{chapter.historicalArtifact}</p>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        <KafkaDrawingsCatalogPanel />
      </div>
    </section>
  );
}
