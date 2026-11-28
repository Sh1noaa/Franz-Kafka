"use client";

import React, { useMemo, useState } from "react";
import { PRAGUE_LANDMARKS } from "@/data/prague-landmarks";
import { PRAGUE_WINDOW_HOTSPOTS } from "@/data/biography-circadian";
import type { PragueLandmark } from "@/types/archive";
import { computeWalkingMetrics } from "@/lib/prague-geometry";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { HotspotPhotoPlate } from "@/components/ui/HotspotPhotoPlate";
import { PragueSpireGlyph } from "@/components/ui/CustomIcons";
import { OldPragueInteractiveMap } from "./OldPragueInteractiveMap";

const CATEGORY_LABELS: Record<PragueLandmark["category"], string> = {
  kediaman: "Kediaman",
  "pendidikan-hukum": "Pendidikan & Hukum",
  "kantor-asuransi": "Kantor Asuransi",
  "salon-sastra": "Kafe & Salon Sastra",
  "sanatorium-peristirahatan": "Sanatorium & Luar Praha",
};

/**
 * BAB VII: Geografi Eksistensial Praha.
 * Menampilkan Foto 5 (lukisan jendela menghadap menara Praha) dalam tajuk panoramik,
 * dipasangkan dengan peta kartografi vektor interaktif + kalkulator jarak jalan kaki nyata.
 */
export function PragueCartographySection() {
  const [districtFilter, setDistrictFilter] = useState<string>("semua");
  const [selectedId, setSelectedId] = useState<string>(PRAGUE_LANDMARKS[0]?.id ?? "");
  const [compareId, setCompareId] = useState<string>(PRAGUE_LANDMARKS[5]?.id ?? "");
  const [showWalkingRoute, setShowWalkingRoute] = useState<boolean>(true);

  const districts = useMemo(
    () => ["semua", ...Array.from(new Set(PRAGUE_LANDMARKS.map((l) => l.district)))],
    []
  );

  const visibleLandmarks = useMemo(() => {
    if (districtFilter === "semua") return PRAGUE_LANDMARKS;
    return PRAGUE_LANDMARKS.filter((l) => l.district === districtFilter);
  }, [districtFilter]);

  const selected =
    PRAGUE_LANDMARKS.find((l) => l.id === selectedId) ?? PRAGUE_LANDMARKS[0];
  const compareTarget = PRAGUE_LANDMARKS.find((l) => l.id === compareId) ?? null;

  const walkingMetrics = useMemo(() => {
    if (!selected || !compareTarget || selected.id === compareTarget.id) return null;
    return computeWalkingMetrics(selected, compareTarget);
  }, [selected, compareTarget]);

  return (
    <section
      id="peta-praha"
      aria-labelledby="peta-praha-title"
      className="py-20 sm:py-28 border-b"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="VII"
          catalogLabel="GEOGRAFI EKSISTENSIAL PRAHA"
          title="Ibu kecil yang memiliki cakar: dua puluh titik hidup Kafka."
          leadThesis="Sebagian besar hidup Franz Kafka berlangsung di dalam lingkaran sempit Kota Tua Praha berjari-jari kurang dari dua kilometer, sebelum penyakit membawanya ke Zürau, Matliary, Berlin, dan Kierling."
          rightAnnotation="STARÉ MĚSTO / JOSEFOV / HRADČANY"
        />
        <h2 id="peta-praha-title" className="sr-only">
          Peta Interaktif Jejak Franz Kafka di Praha
        </h2>

        {/* Bagian Atas: Lukisan Jendela Praha (Foto 5) + Pengantar Kota */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-start">
          <div className="lg:col-span-7">
            <HotspotPhotoPlate
              src="/images/kafka-prague-window.jpg"
              alt="Lukisan profil Franz Kafka di tepi jendela menghadap menara Gotik dan atap-atap Kota Tua Praha"
              width={736}
              height={504}
              treatment="window-oil"
              hotspots={PRAGUE_WINDOW_HOTSPOTS}
              plateCaption="Lukisan interpretatif profil Kafka menghadap menara Kota Tua Praha"
              plateCode="PELAT VII.D"
            />
          </div>
          <div className="lg:col-span-5 space-y-5 p-6 border" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)" }}>
            <div className="flex items-center gap-2 font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
              <PragueSpireGlyph className="w-4 h-4" />
              <span>UKUR JARAK JALAN KAKI HARIAN KAFKA</span>
            </div>
            <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Pilih titik asal pada peta di bawah, lalu bandingkan dengan titik tujuan
              lain di pusat Praha untuk memperkirakan jarak langkah harian Kafka antara
              apartemen keluarga, universitas, kafe sastra, dan kantor asuransi.
            </p>

            <div className="space-y-3">
              <div>
                <label htmlFor="prague-district-filter" className="block font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                  Saring distrik pada peta
                </label>
                <select
                  id="prague-district-filter"
                  value={districtFilter}
                  onChange={(e) => setDistrictFilter(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
                  style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }}
                >
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d === "semua" ? "Semua distrik (20 lokasi)" : d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="prague-compare-select" className="block font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                  Bandingkan jarak dari {selected.mapCode} ke lokasi:
                </label>
                <select
                  id="prague-compare-select"
                  value={compareId}
                  onChange={(e) => setCompareId(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-xs"
                  style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }}
                >
                  {PRAGUE_LANDMARKS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.mapCode} / {l.name} ({l.district})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={showWalkingRoute}
                onClick={() => setShowWalkingRoute((v) => !v)}
                className="w-full min-h-[44px] px-3 py-2 border font-archival-mono text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: showWalkingRoute ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {showWalkingRoute ? "Sembunyikan Garis Jejak Kronologis" : "Tampilkan Garis Jejak Kronologis"}
              </button>
            </div>

            {walkingMetrics ? (
              <div className="p-4 border-t-2" style={{ borderColor: "var(--accent-signal)", backgroundColor: "var(--bg-surface)" }}>
                {walkingMetrics.isOutsidePrague ? (
                  <p className="text-sm leading-relaxed">
                    Salah satu lokasi berada di luar kota Praha (perjalanan kereta api lintas Bohemia atau menuju Berlin/Wina).
                  </p>
                ) : (
                  <p className="font-archival-mono text-xs leading-relaxed">
                    Perkiraan jarak jalan kaki: <strong>{walkingMetrics.distanceMeters} meter</strong>{" "}
                    (sekitar {walkingMetrics.walkingMinutes} menit berjalan kaki
                    {walkingMetrics.crossesRiver ? ", melintasi jembatan Sungai Vltava" : ", di sisi sungai yang sama"}).
                  </p>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Bagian Bawah: Peta Vektor Interaktif + Lembar Detail Lokasi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <OldPragueInteractiveMap
              landmarks={visibleLandmarks}
              selectedId={selected.id}
              compareId={compareId}
              showWalkingRoute={showWalkingRoute}
              onSelectLandmark={setSelectedId}
            />
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih lokasi Praha">
              {visibleLandmarks.map((l) => {
                const active = l.id === selected.id;
                return (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(l.id)}
                    className="min-h-[38px] px-2.5 py-1 border font-archival-mono text-[11px]"
                    style={{
                      borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: active ? "var(--accent-signal)" : "var(--bg-primary)",
                      color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
                    }}
                  >
                    {l.mapCode} {l.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5" aria-live="polite">
            <article
              className="p-6 sm:p-8 border space-y-5 h-full"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg-primary)",
              }}
            >
              <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                {selected.mapCode} / {selected.district} / {CATEGORY_LABELS[selected.category]}
              </p>
              <h3 className="text-2xl sm:text-3xl font-normal tracking-tight">
                {selected.name}
              </h3>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs font-archival-mono border-y py-3" style={{ borderColor: "var(--border-subtle)" }}>
                <dt style={{ color: "var(--text-muted)" }}>NAMA CEKO</dt>
                <dd>{selected.czechName}</dd>
                <dt style={{ color: "var(--text-muted)" }}>NAMA JERMAN</dt>
                <dd>{selected.germanHistoricalName}</dd>
                <dt style={{ color: "var(--text-muted)" }}>TAHUN AKTIF</dt>
                <dd>{selected.yearsActive}</dd>
                <dt style={{ color: "var(--text-muted)" }}>ALAMAT</dt>
                <dd>{selected.historicalAddress}</dd>
              </dl>

              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {selected.architecturalNote}
              </p>
              <p className="font-editorial-serif text-base leading-relaxed">
                {selected.biographicalRole}
              </p>

              <div className="pt-3 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  Karya & Arsip Terkait
                </p>
                <ul className="space-y-1.5 text-sm font-editorial-serif">
                  {selected.connectedWorks.map((w, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 shrink-0" style={{ backgroundColor: "var(--accent-signal)" }} aria-hidden="true" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
