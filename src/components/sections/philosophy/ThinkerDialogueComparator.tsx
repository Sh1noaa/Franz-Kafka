"use client";

import React, { useState } from "react";
import { THINKER_DIALOGUES } from "@/data/philosopher-dialogues";

export function ThinkerDialogueComparator() {
  const [selectedId, setSelectedId] = useState<string>(THINKER_DIALOGUES[4]?.id ?? THINKER_DIALOGUES[0].id);
  const selected =
    THINKER_DIALOGUES.find((t) => t.id === selectedId) ?? THINKER_DIALOGUES[0];

  return (
    <div className="mt-16 pt-14 border-t" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p
            className="font-archival-mono text-[11px] uppercase tracking-[0.16em] mb-2"
            style={{ color: "var(--text-muted)" }}
          >
            DIALOG KOMPARATIF ABAD KE-19 & KE-20
          </p>
          <h3 className="text-3xl sm:text-4xl font-normal tracking-tight">
            Kafka di hadapan dua belas pemikir besar
          </h3>
        </div>
        <p
          className="font-editorial-serif text-base max-w-md"
          style={{ color: "var(--text-secondary)" }}
        >
          Dari sumber bacaannya sendiri (Kierkegaard, Nietzsche, Dostoevsky) hingga para
          penafsir filosofis utama abad ke-20 (Benjamin, Arendt, Camus, Adorno, Deleuze).
        </p>
      </div>

      {/* Pita pemilih pemikir horizontal */}
      <div
        role="tablist"
        aria-label="Pilih pemikir untuk dibandingkan dengan Franz Kafka"
        className="flex flex-wrap gap-1.5 mb-8"
      >
        {THINKER_DIALOGUES.map((thinker) => {
          const active = thinker.id === selected.id;
          return (
            <button
              key={thinker.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(thinker.id)}
              className="min-h-[44px] px-3.5 py-2 border font-archival-mono text-[11px] tracking-wider transition-colors"
              style={{
                borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: active ? "var(--accent-signal)" : "var(--bg-surface)",
                color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
              }}
            >
              {thinker.thinkerName}
            </button>
          );
        })}
      </div>

      {/* Meja perbandingan terbelah */}
      <article
        aria-live="polite"
        className="border p-6 sm:p-8"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-6 mb-6 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="lg:col-span-5 space-y-2">
            <p className="font-archival-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
              {selected.tradition}
            </p>
            <h4 className="text-3xl font-normal tracking-tight">{selected.thinkerName}</h4>
            <p className="font-archival-mono text-xs" style={{ color: "var(--text-muted)" }}>
              {selected.lifespan} / {selected.yearOfWork}
            </p>
            <p className="text-sm pt-2" style={{ color: "var(--text-secondary)" }}>
              Rujukan kunci: <em>{selected.keyWorkOnKafka}</em>
            </p>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <blockquote
              className="font-editorial-serif italic text-xl sm:text-2xl leading-snug pl-5 border-l-2 mb-2"
              style={{ borderColor: "var(--accent-signal)" }}
            >
              &ldquo;{selected.verifiedQuoteIndonesian}&rdquo;
            </blockquote>
            <p className="font-archival-mono text-[11px] pl-5" style={{ color: "var(--text-muted)" }}>
              {selected.citationDetail}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-primary)" }}>
            <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--accent-signal)" }}>
              Titik Temu dengan Kafka
            </p>
            <p className="font-editorial-serif text-base leading-relaxed">{selected.convergenceWithKafka}</p>
          </div>
          <div className="p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-recessed)" }}>
            <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Titik Pisah dari Kafka
            </p>
            <p className="font-editorial-serif text-base leading-relaxed">{selected.divergenceFromKafka}</p>
          </div>
        </div>

        <div className="columns-1 md:columns-2 gap-8 space-y-4">
          {selected.essayAnalysis.map((paragraph, idx) => (
            <p
              key={idx}
              className="font-editorial-serif text-[16.5px] leading-[1.72] break-inside-avoid"
              style={{ color: "var(--text-secondary)" }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
