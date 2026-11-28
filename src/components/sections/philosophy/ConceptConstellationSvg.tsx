"use client";

import React from "react";
import type { PhilosophicalConcept } from "@/types/archive";

interface ConceptConstellationSvgProps {
  concepts: PhilosophicalConcept[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/**
 * Rasi konsep interaktif 16 pilar filsafat Kafkaesque.
 * Garis tautan menyala hanya bagi simpul yang terhubung dengan konsep aktif,
 * sehingga pembaca melihat arsitektur gagasan tanpa kebisingan visual.
 */
export function ConceptConstellationSvg({
  concepts,
  selectedId,
  onSelect,
}: ConceptConstellationSvgProps) {
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const selected = byId.get(selectedId);
  const relatedSet = new Set(selected?.relatedConceptIds ?? []);

  const edges: { key: string; from: PhilosophicalConcept; to: PhilosophicalConcept; active: boolean }[] = [];
  const seenPairs = new Set<string>();

  for (const concept of concepts) {
    for (const relId of concept.relatedConceptIds) {
      const target = byId.get(relId);
      if (!target) continue;
      const pairKey = [concept.id, target.id].sort().join("::");
      if (seenPairs.has(pairKey)) continue;
      seenPairs.add(pairKey);
      const isActive = concept.id === selectedId || target.id === selectedId;
      edges.push({ key: pairKey, from: concept, to: target, active: isActive });
    }
  }

  return (
    <div
      className="border p-3 sm:p-4 overflow-x-auto"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--bg-recessed)",
      }}
    >
      <svg
        viewBox="0 0 1000 600"
        className="w-full min-w-[640px] h-auto"
        role="group"
        aria-label="Peta konstelasi enam belas konsep filsafat Franz Kafka"
      >
        {/* Garis relasi antarkonsep */}
        {edges.map((edge) => (
          <line
            key={edge.key}
            x1={edge.from.coordinates.x}
            y1={edge.from.coordinates.y}
            x2={edge.to.coordinates.x}
            y2={edge.to.coordinates.y}
            stroke={edge.active ? "var(--accent-signal)" : "var(--border-subtle)"}
            strokeWidth={edge.active ? 2 : 1}
            strokeDasharray={edge.active ? undefined : "4 4"}
            opacity={edge.active ? 0.95 : 0.45}
          />
        ))}

        {/* Simpul konsep interaktif */}
        {concepts.map((concept) => {
          const isSelected = concept.id === selectedId;
          const isNeighbor = relatedSet.has(concept.id);

          return (
            <g
              key={concept.id}
              transform={`translate(${concept.coordinates.x}, ${concept.coordinates.y})`}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${concept.code} ${concept.indonesianTitle} (${concept.germanTerm})`}
              onClick={() => onSelect(concept.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(concept.id);
                }
              }}
              style={{ cursor: "pointer" }}
              className="group"
            >
              {/* Area klik tak terlihat minimum 44x44 unit */}
              <circle r={24} fill="transparent" />

              {isSelected ? (
                <rect
                  x={-11}
                  y={-11}
                  width={22}
                  height={22}
                  fill="none"
                  stroke="var(--accent-signal)"
                  strokeWidth={1.5}
                />
              ) : null}

              <rect
                x={isSelected ? -6 : -5}
                y={isSelected ? -6 : -5}
                width={isSelected ? 12 : 10}
                height={isSelected ? 12 : 10}
                fill={
                  isSelected
                    ? "var(--accent-signal)"
                    : isNeighbor
                      ? "var(--text-primary)"
                      : "var(--bg-primary)"
                }
                stroke={
                  isSelected || isNeighbor
                    ? "var(--accent-signal)"
                    : "var(--border-strong)"
                }
                strokeWidth={1.5}
              />

              <text
                y={-15}
                textAnchor="middle"
                fontSize="10"
                fill={isSelected ? "var(--accent-signal)" : "var(--text-muted)"}
                className="font-archival-mono"
              >
                {concept.code}
              </text>
              <text
                y={22}
                textAnchor="middle"
                fontSize="12"
                fontWeight={isSelected ? 600 : 400}
                fill={
                  isSelected
                    ? "var(--text-primary)"
                    : isNeighbor
                      ? "var(--text-primary)"
                      : "var(--text-secondary)"
                }
                className="font-editorial-sans"
              >
                {concept.germanTerm}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
