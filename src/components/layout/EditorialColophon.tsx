"use client";

import React, { useState } from "react";
import { DESIGN_DECISION_RECORDS } from "@/lib/design-rationale";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { PRIMARY_NAV_ITEMS } from "./EditorialHeader";

export function EditorialColophon() {
  const [rationaleOpen, setRationaleOpen] = useState(false);

  return (
    <footer
      id="kolofon"
      className="border-t py-16 sm:py-20"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--bg-recessed)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Bukan footer 4 kolom SaaS generik (R-05), melainkan Kolofon Monografi Asimetris */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="lg:col-span-5 space-y-4">
            <p
              className="font-archival-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--text-muted)" }}
            >
              KOLOFON MONOGRAFI & SUMBER PRIMER
            </p>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-tight">
              Franz Kafka (Praha, 3 Juli 1883 sampai Kierling, 3 Juni 1924)
            </h2>
            <p
              className="font-editorial-serif text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Seluruh kutipan bahasa Jerman, penomoran 109 Aforisme Zürau, tarikh
              korespondensi, dan berkas hukum kecelakaan kerja merujuk pada edisi
              kritis <em>Franz Kafka: Schriften, Tagebücher, Briefe. Kritische Ausgabe</em>{" "}
              (S. Fischer Verlag), dokumentasi biografis Reiner Stach, serta arsip
              Bodleian Library Oxford dan Deutsches Literaturarchiv Marbach.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p
              className="font-archival-mono text-xs uppercase tracking-[0.16em]"
              style={{ color: "var(--text-muted)" }}
            >
              LONCAT KE BAB HALAMAN INI
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="min-h-[44px] inline-flex items-center px-3 py-2 border font-archival-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-85"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p
                className="font-archival-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: "var(--text-muted)" }}
              >
                CATATAN KURATORIAL & DESAIN
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Setiap keputusan tipografi, warna, ikonografi, dan arsitektur seksi
                didokumentasikan dengan alasan eksplisit satu baris sesuai standar
                kualitas kerajinan antarmuka.
              </p>
              <button
                type="button"
                onClick={() => setRationaleOpen(true)}
                className="min-h-[44px] w-full px-4 py-2.5 border font-archival-mono text-xs uppercase tracking-[0.12em] transition-opacity hover:opacity-90"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-primary)",
                  color: "var(--text-primary)",
                }}
              >
                Buka Rasional Desain (R-31)
              </button>
            </div>

            <a
              href="#pembuka"
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 border font-archival-mono text-xs uppercase tracking-[0.12em]"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              Kembali ke Puncak Halaman
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
          <span>ARSIP DIGITAL MONOGRAFI FILOSOFIS FRANZ KAFKA / DISUSUN OLEH RAZIEF AFKAR RUSLI</span>
          <span>TEKS JERMAN DOMAIN PUBLIK (WAFAT 1924) / ESAI & TERJEMAHAN INDONESIA</span>
        </div>
      </div>

      <AccessibleDialog
        isOpen={rationaleOpen}
        onClose={() => setRationaleOpen(false)}
        title="Dokumentasi Keputusan Desain & Kepatuhan Antislop"
        subtitle="TRANSPARANSI KURATORIAL (ATURAN R-31)"
      >
        <div className="space-y-4">
          {DESIGN_DECISION_RECORDS.map((rec) => (
            <article
              key={rec.id}
              className="p-4 border space-y-2"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                  {rec.domain}
                </span>
                <span className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                  {rec.ruleCode}
                </span>
              </div>
              <h3 className="text-base font-medium">{rec.decisionTitle}</h3>
              <p className="font-editorial-serif text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {rec.oneLineReason}
              </p>
              <p className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                Verifikasi: {rec.verificationNote}
              </p>
            </article>
          ))}
        </div>
      </AccessibleDialog>
    </footer>
  );
}
