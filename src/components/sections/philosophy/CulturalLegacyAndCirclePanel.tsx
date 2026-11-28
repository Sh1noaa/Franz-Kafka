"use client";

import React, { useState } from "react";
import {
  CIRCLE_GROUP_LABELS,
  PRAGUE_CIRCLE_PEOPLE,
  type CircleRoleGroup,
} from "@/data/kafka-circle-prague";
import {
  CULTURAL_LEGACY_ENTRIES,
  CULTURAL_MEDIUM_LABELS,
  type CulturalMedium,
} from "@/data/cultural-legacy";

export function CulturalLegacyAndCirclePanel() {
  const [panelTab, setPanelTab] = useState<"lingkaran" | "warisan">("lingkaran");
  const [circleFilter, setCircleFilter] = useState<CircleRoleGroup | "semua">("semua");
  const [activePersonId, setActivePersonId] = useState(PRAGUE_CIRCLE_PEOPLE[0]?.id ?? "");

  const [mediumFilter, setMediumFilter] = useState<CulturalMedium | "semua">("semua");

  const visiblePeople =
    circleFilter === "semua"
      ? PRAGUE_CIRCLE_PEOPLE
      : PRAGUE_CIRCLE_PEOPLE.filter((p) => p.group === circleFilter);
  const activePerson =
    visiblePeople.find((p) => p.id === activePersonId) ?? visiblePeople[0] ?? null;

  const visibleLegacy =
    mediumFilter === "semua"
      ? CULTURAL_LEGACY_ENTRIES
      : CULTURAL_LEGACY_ENTRIES.filter((l) => l.medium === mediumFilter);

  return (
    <div className="mt-16 pt-14 border-t space-y-8" style={{ borderColor: "var(--border-strong)" }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-archival-mono text-[11px] uppercase tracking-[0.16em] mb-2" style={{ color: "var(--accent-signal)" }}>
            JARINGAN MANUSIA & GEMA ABAD KE-20/21
          </p>
          <h3 className="text-3xl font-normal tracking-tight">
            Lingkaran Praha dan warisan Kafka dalam sastra, film, dan musik
          </h3>
        </div>
        <div role="tablist" aria-label="Pilih arsip lingkaran atau warisan" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={panelTab === "lingkaran"}
            onClick={() => setPanelTab("lingkaran")}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: panelTab === "lingkaran" ? "var(--accent-signal)" : "var(--bg-primary)",
              color: panelTab === "lingkaran" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            14 Tokoh Lingkaran Praha
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={panelTab === "warisan"}
            onClick={() => setPanelTab("warisan")}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: panelTab === "warisan" ? "var(--accent-signal)" : "var(--bg-primary)",
              color: panelTab === "warisan" ? "var(--accent-signal-ink)" : "var(--text-primary)",
            }}
          >
            16 Warisan Budaya Global
          </button>
        </div>
      </div>

      {panelTab === "lingkaran" ? (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={circleFilter === "semua"}
              onClick={() => setCircleFilter("semua")}
              className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
              style={{
                borderColor: circleFilter === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: circleFilter === "semua" ? "var(--bg-recessed)" : "transparent",
              }}
            >
              Semua ({PRAGUE_CIRCLE_PEOPLE.length})
            </button>
            {(Object.keys(CIRCLE_GROUP_LABELS) as CircleRoleGroup[]).map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={circleFilter === g}
                onClick={() => setCircleFilter(g)}
                className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: circleFilter === g ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: circleFilter === g ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {CIRCLE_GROUP_LABELS[g]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 max-h-[460px] overflow-y-auto pr-1">
              {visiblePeople.map((person) => {
                const active = activePerson?.id === person.id;
                return (
                  <li key={person.id}>
                    <button
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setActivePersonId(person.id)}
                      className="w-full min-h-[54px] text-left px-3.5 py-2.5 border transition-colors"
                      style={{
                        borderColor: active ? "var(--accent-signal)" : "var(--border-subtle)",
                        backgroundColor: active ? "var(--bg-recessed)" : "var(--bg-primary)",
                      }}
                    >
                      <span className="flex items-center justify-between font-archival-mono text-[10px]" style={{ color: active ? "var(--accent-signal)" : "var(--text-muted)" }}>
                        <span>{CIRCLE_GROUP_LABELS[person.group]}</span>
                        <span>{person.lifespan}</span>
                      </span>
                      <span className="block text-base mt-0.5">{person.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="lg:col-span-7" aria-live="polite">
              {activePerson ? (
                <article className="p-6 sm:p-8 border space-y-4 h-full" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-primary)" }}>
                  <p className="font-archival-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent-signal)" }}>
                    {CIRCLE_GROUP_LABELS[activePerson.group]} / {activePerson.lifespan}
                  </p>
                  <h4 className="text-3xl font-normal tracking-tight">{activePerson.name}</h4>
                  <p className="text-sm font-medium">{activePerson.relationToKafka}</p>
                  <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {activePerson.biographicalPortrait}
                  </p>
                  <div className="p-4 border" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
                    <p className="font-archival-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "var(--text-muted)" }}>
                      Jejak pada Karya Sastra
                    </p>
                    <p className="text-sm leading-relaxed">{activePerson.literaryImprint}</p>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    <strong className="font-medium">Riwayat sejarah: </strong>
                    {activePerson.historicalFate}
                  </p>
                </article>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={mediumFilter === "semua"}
              onClick={() => setMediumFilter("semua")}
              className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
              style={{
                borderColor: mediumFilter === "semua" ? "var(--accent-signal)" : "var(--border-subtle)",
                backgroundColor: mediumFilter === "semua" ? "var(--bg-recessed)" : "transparent",
              }}
            >
              Semua Medium ({CULTURAL_LEGACY_ENTRIES.length})
            </button>
            {(Object.keys(CULTURAL_MEDIUM_LABELS) as CulturalMedium[]).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mediumFilter === m}
                onClick={() => setMediumFilter(m)}
                className="min-h-[40px] px-3 border font-archival-mono text-[11px]"
                style={{
                  borderColor: mediumFilter === m ? "var(--accent-signal)" : "var(--border-subtle)",
                  backgroundColor: mediumFilter === m ? "var(--bg-recessed)" : "transparent",
                }}
              >
                {CULTURAL_MEDIUM_LABELS[m]}
              </button>
            ))}
          </div>

          <ol className="border-t" style={{ borderColor: "var(--border-strong)" }}>
            {visibleLegacy.map((entry) => (
              <li key={entry.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 py-5 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="lg:col-span-3">
                  <p className="font-archival-mono text-[11px]" style={{ color: "var(--accent-signal)" }}>
                    {entry.code} / {CULTURAL_MEDIUM_LABELS[entry.medium]}
                  </p>
                  <p className="text-lg font-medium mt-1">{entry.creatorName}</p>
                  <p className="font-archival-mono text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                    {entry.originCountry} / {entry.year}
                  </p>
                </div>
                <div className="lg:col-span-9 space-y-2">
                  <p className="font-editorial-serif italic text-lg">{entry.workTitle}</p>
                  <p className="font-editorial-serif text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {entry.connectionToKafka}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {entry.analyticalNote} (Gema karya: {entry.echoedKafkaWork})
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
