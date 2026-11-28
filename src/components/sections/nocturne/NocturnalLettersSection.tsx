"use client";

import React, { useState } from "react";
import { NIGHT_CUP_HOTSPOTS } from "@/data/biography-circadian";
import { SectionHeaderPlate } from "@/components/ui/SectionHeaderPlate";
import { HotspotPhotoPlate } from "@/components/ui/HotspotPhotoPlate";
import { ReadingLampGlyph } from "@/components/ui/CustomIcons";
import type { NotebookApi } from "@/hooks/useNotebook";
import { CorrespondenceExplorer } from "./CorrespondenceExplorer";
import { ZurauAphorismsVault } from "./ZurauAphorismsVault";
import { DiariesLedgerTab } from "./DiariesLedgerTab";

interface NocturnalLettersSectionProps {
  notebook: NotebookApi;
}

/**
 * BAB VI: Salon Malam. Foto 4 (ilustrasi Kafka memegang cangkir malam hari)
 * ditampilkan dalam bingkai chiaroscuro dengan kontrol lampu meja baca interaktif,
 * dipasangkan dengan arsip 28 surat, lemari 109 Aforisme Zürau, dan 12 Buku Kuarto Tagebücher.
 */
export function NocturnalLettersSection({ notebook }: NocturnalLettersSectionProps) {
  const [activeVault, setActiveVault] = useState<"zurau" | "surat" | "harian">("zurau");
  const [lampIntensity, setLampIntensity] = useState<number>(0.68);
  const [lampPreset, setLampPreset] = useState<"cangkir" | "mata" | "jendela">("cangkir");

  const lampCoords =
    lampPreset === "cangkir"
      ? { x: 48, y: 58 }
      : lampPreset === "mata"
        ? { x: 50, y: 42 }
        : { x: 22, y: 34 };

  return (
    <section
      id="malam-dan-surat"
      aria-labelledby="malam-dan-surat-title"
      className="py-20 sm:py-28 border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeaderPlate
          romanOrder="VI"
          catalogLabel="INSOMNIA, SURAT & 109 AFORISME ZÜRAU"
          title="Di bawah lampu malam pukul dua: surat untuk para hantu dan catatan Zürau."
          leadThesis="Ketika fiksi panjang terhenti, suara Kafka paling telanjang hadir dalam surat-suratnya kepada Felice, Milena, Max Brod, dan Ottla, serta pada seratus sembilan lembar Aforisme Zürau (1917 sampai 1918)."
          rightAnnotation="ZÜRAU 1917 / KORESPONDENSI 1902 SAMPAI 1924"
        />
        <h2 id="malam-dan-surat-title" className="sr-only">
          Arsip Surat dan 109 Aforisme Zürau
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Kolom Kiri: Pelat Chiaroscuro Foto 4 + Kendali Lampu Meja */}
          <div className="lg:col-span-4 space-y-5">
            <HotspotPhotoPlate
              src="/images/kafka-night-cup.jpg"
              alt="Ilustrasi ekspresionis Franz Kafka bermantel gelap memegang cangkir di dekat jendela malam bertirai biru"
              width={736}
              height={736}
              treatment="night-chiaroscuro"
              hotspots={NIGHT_CUP_HOTSPOTS}
              plateCaption="Interpretasi artistik jam jaga malam (bukan foto historis)"
              plateCode="PELAT VI.C"
              lampPosition={lampCoords}
              lampIntensity={lampIntensity}
            />

            <div
              className="p-4 border space-y-4"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <div className="flex items-center gap-2 font-archival-mono text-[11px] uppercase tracking-wider">
                <ReadingLampGlyph className="w-4 h-4" />
                <span>Lampu Meja Baca Malam (02.00)</span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Arah sorot lampu meja">
                {([
                  ["cangkir", "Cangkir"],
                  ["mata", "Tatapan"],
                  ["jendela", "Jendela"],
                ] as const).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={lampPreset === key}
                    onClick={() => setLampPreset(key)}
                    className="flex-1 min-h-[40px] px-2.5 border font-archival-mono text-[11px] uppercase tracking-wider"
                    style={{
                      borderColor: lampPreset === key ? "var(--accent-signal)" : "var(--border-subtle)",
                      backgroundColor: lampPreset === key ? "var(--accent-signal)" : "transparent",
                      color: lampPreset === key ? "var(--accent-signal-ink)" : "var(--text-primary)",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div>
                <label
                  htmlFor="night-lamp-intensity"
                  className="block font-archival-mono text-[10px] uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Terang Lampu ({Math.round(lampIntensity * 100)}%)
                </label>
                <input
                  id="night-lamp-intensity"
                  type="range"
                  min={0.15}
                  max={1}
                  step={0.05}
                  value={lampIntensity}
                  onChange={(e) => setLampIntensity(Number(e.target.value))}
                  className="w-full accent-[var(--accent-signal)]"
                />
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Beralih antara Lemari 109 Aforisme Zürau dan Arsip 28 Surat */}
          <div className="lg:col-span-8 space-y-6">
            <div
              role="tablist"
              aria-label="Pilih koleksi arsip malam"
              className="flex flex-wrap gap-2 border-b pb-4"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeVault === "zurau"}
                onClick={() => setActiveVault("zurau")}
                className="min-h-[48px] px-5 py-2.5 border font-archival-mono text-xs uppercase tracking-[0.12em]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor:
                    activeVault === "zurau" ? "var(--accent-signal)" : "var(--bg-surface)",
                  color:
                    activeVault === "zurau" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Lemari 109 Aforisme Zürau
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVault === "surat"}
                onClick={() => setActiveVault("surat")}
                className="min-h-[48px] px-5 py-2.5 border font-archival-mono text-xs uppercase tracking-[0.12em]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor:
                    activeVault === "surat" ? "var(--accent-signal)" : "var(--bg-surface)",
                  color:
                    activeVault === "surat" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Arsip 28 Surat Historis
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeVault === "harian"}
                onClick={() => setActiveVault("harian")}
                className="min-h-[48px] px-5 py-2.5 border font-archival-mono text-xs uppercase tracking-[0.12em]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor:
                    activeVault === "harian" ? "var(--accent-signal)" : "var(--bg-surface)",
                  color:
                    activeVault === "harian" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                }}
              >
                Buku Harian Tagebücher
              </button>
            </div>

            {activeVault === "zurau" ? (
              <ZurauAphorismsVault notebook={notebook} />
            ) : activeVault === "surat" ? (
              <CorrespondenceExplorer notebook={notebook} />
            ) : (
              <DiariesLedgerTab notebook={notebook} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
