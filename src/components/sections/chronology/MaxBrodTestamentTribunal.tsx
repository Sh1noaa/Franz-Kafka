"use client";

import React, { useState } from "react";
import { MAX_BROD_TESTAMENT_EXHIBITS } from "@/data/chronology-events";

export function MaxBrodTestamentTribunal() {
  const [activeExhibitId, setActiveExhibitId] = useState(
    MAX_BROD_TESTAMENT_EXHIBITS[0]?.id ?? ""
  );
  const [readerStance, setReaderStance] = useState<"setuju-brod" | "hormati-kafka" | null>(null);

  const exhibit =
    MAX_BROD_TESTAMENT_EXHIBITS.find((e) => e.id === activeExhibitId) ??
    MAX_BROD_TESTAMENT_EXHIBITS[0];

  return (
    <div className="mt-16 pt-14 border-t" style={{ borderColor: "var(--border-strong)" }}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-4">
          <p className="font-archival-mono text-xs uppercase tracking-[0.16em]" style={{ color: "var(--accent-signal)" }}>
            SIDANG ETIKA WASIAT 1924
          </p>
          <h3 className="text-3xl font-normal tracking-tight leading-tight">
            Bakar tanpa dibaca, atau selamatkan bagi dunia?
          </h3>
          <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Periksa ketiga bukti dokumenter utama dari sengketa etis terbesar dalam sejarah
            sastra modern: dua catatan wasiat Franz Kafka kepada Max Brod dan pembelaan Brod
            pada kata penutup edisi pertama Der Process (1925).
          </p>

          <div className="space-y-2 pt-2" role="tablist" aria-label="Pilih bukti wasiat 1924">
            {MAX_BROD_TESTAMENT_EXHIBITS.map((item) => {
              const active = item.id === exhibit.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveExhibitId(item.id)}
                  className="w-full min-h-[52px] text-left px-4 py-3 border transition-colors"
                  style={{
                    borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-surface)",
                  }}
                >
                  <span className="block font-archival-mono text-[11px] tracking-wider" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                    {item.exhibitCode}
                  </span>
                  <span className="block text-sm mt-0.5">{item.estimatedDate}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8" aria-live="polite">
          <article
            className="p-6 sm:p-8 border space-y-5"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <div className="flex flex-wrap justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
              <span className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                {exhibit.exhibitCode}
              </span>
              <span className="font-archival-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                {exhibit.medium}
              </span>
            </div>

            <blockquote lang="de" className="font-editorial-serif italic text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              &ldquo;{exhibit.germanInstruction}&rdquo;
            </blockquote>
            <blockquote className="font-editorial-serif text-xl leading-relaxed pl-4 border-l-2" style={{ borderColor: "var(--accent-signal)" }}>
              {exhibit.indonesianInstruction}
            </blockquote>

            <div>
              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                Daftar pengecualian / karya yang terpengaruh
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {exhibit.exceptionsListed.map((line, i) => (
                  <li key={i} className="p-2.5 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-recessed)" }}>
              <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                Argumen tandingan & catatan historis
              </p>
              <p className="font-editorial-serif text-base leading-relaxed">{exhibit.brodCounterArgument}</p>
            </div>

            <fieldset className="pt-3 border-t space-y-3" style={{ borderColor: "var(--border-subtle)" }}>
              <legend className="font-editorial-serif italic text-base">
                {exhibit.ethicalQuestion}
              </legend>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  aria-pressed={readerStance === "setuju-brod"}
                  onClick={() => setReaderStance("setuju-brod")}
                  className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: readerStance === "setuju-brod" ? "var(--accent-signal)" : "transparent",
                    color: readerStance === "setuju-brod" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                  }}
                >
                  Posisi Max Brod: Selamatkan Naskah
                </button>
                <button
                  type="button"
                  aria-pressed={readerStance === "hormati-kafka"}
                  onClick={() => setReaderStance("hormati-kafka")}
                  className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: readerStance === "hormati-kafka" ? "var(--accent-signal)" : "transparent",
                    color: readerStance === "hormati-kafka" ? "var(--accent-signal-ink)" : "var(--text-primary)",
                  }}
                >
                  Posisi Milan Kundera: Hormati Wasiat Penulis
                </button>
              </div>
              {readerStance ? (
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {readerStance === "setuju-brod"
                    ? "Anda berpihak pada pembangkangan persahabatan Brod: tanpa keputusan itu, dunia tak akan pernah mengenal Der Process, Das Schloss, maupun 109 Aforisme Zürau."
                    : "Anda berpihak pada otonomi pengarang sebagaimana dibela Milan Kundera: menerbitkan draf mentah dan surat intim melanggar kehendak eksplisit seseorang yang bahkan tak sanggup lagi membela privasinya."}
                </p>
              ) : null}
            </fieldset>
          </article>
        </div>
      </div>
    </div>
  );
}
