"use client";

import React from "react";
import type { PragueLandmark } from "@/types/archive";
import {
  buildWalkingPolylinePath,
  PRAGUE_BRIDGES,
  PRAGUE_DISTRICT_POLYGONS,
  VLTAVA_RIVER_SVG_PATH,
} from "@/lib/prague-geometry";

interface OldPragueInteractiveMapProps {
  landmarks: PragueLandmark[];
  selectedId: string;
  compareId: string | null;
  showWalkingRoute: boolean;
  onSelectLandmark: (id: string) => void;
}

export function OldPragueInteractiveMap({
  landmarks,
  selectedId,
  compareId,
  showWalkingRoute,
  onSelectLandmark,
}: OldPragueInteractiveMapProps) {
  const walkingPath = buildWalkingPolylinePath(landmarks);
  const selected = landmarks.find((l) => l.id === selectedId);
  const compare = compareId ? landmarks.find((l) => l.id === compareId) : null;

  return (
    <div
      className="border p-3 sm:p-4 overflow-x-auto"
      style={{
        borderColor: "var(--border-strong)",
        backgroundColor: "var(--bg-recessed)",
      }}
    >
      <svg
        viewBox="0 0 1000 620"
        className="w-full min-w-[680px] h-auto"
        role="group"
        aria-label="Peta vektor Praha Kuno dan wilayah perjalanan Franz Kafka"
      >
        {/* Poligon distrik historis Praha */}
        {PRAGUE_DISTRICT_POLYGONS.map((zone) => (
          <g key={zone.id}>
            <path
              d={zone.svgPath}
              fill="var(--bg-surface)"
              fillOpacity={0.55}
              stroke="var(--border-subtle)"
              strokeWidth={1.2}
            />
            <text
              x={zone.labelX}
              y={zone.labelY}
              textAnchor="middle"
              fontSize="11"
              fill="var(--text-muted)"
              className="font-archival-mono uppercase"
            >
              {zone.label}
            </text>
          </g>
        ))}

        {/* Kotak wilayah luar Praha (Zürau, Matliary, Berlin, Kierling) */}
        <rect
          x={826}
          y={44}
          width={154}
          height={524}
          fill="var(--bg-primary)"
          fillOpacity={0.45}
          stroke="var(--border-subtle)"
          strokeDasharray="5 5"
        />
        <text
          x={903}
          y={68}
          textAnchor="middle"
          fontSize="10"
          fill="var(--text-muted)"
          className="font-archival-mono uppercase"
        >
          LUAR PRAHA
        </text>

        {/* Sungai Vltava */}
        <path
          d={VLTAVA_RIVER_SVG_PATH}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth={24}
          strokeLinecap="round"
          opacity={0.3}
        />
        <path
          d={VLTAVA_RIVER_SVG_PATH}
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth={1.2}
          strokeDasharray="6 4"
        />
        <text
          x={398}
          y={536}
          fontSize="10"
          fill="var(--text-muted)"
          className="font-archival-mono uppercase"
        >
          SUNGAI VLTAVA
        </text>

        {/* Jembatan-jembatan historis */}
        {PRAGUE_BRIDGES.map((bridge) => (
          <line
            key={bridge.id}
            x1={bridge.x1}
            y1={bridge.y1}
            x2={bridge.x2}
            y2={bridge.y2}
            stroke="var(--text-primary)"
            strokeWidth={3.2}
          />
        ))}

        {/* Jalur jalan kaki kronologis Kafka di pusat Praha */}
        {showWalkingRoute && walkingPath ? (
          <path
            d={walkingPath}
            fill="none"
            stroke="var(--accent-signal)"
            strokeWidth={1.6}
            strokeDasharray="5 5"
            opacity={0.85}
          />
        ) : null}

        {/* Garis ukur jarak antara dua lokasi Praha */}
        {selected && compare && selected.district !== "Luar Praha" && compare.district !== "Luar Praha" ? (
          <line
            x1={selected.svgX}
            y1={selected.svgY}
            x2={compare.svgX}
            y2={compare.svgY}
            stroke="var(--accent-signal)"
            strokeWidth={2.4}
          />
        ) : null}

        {/* Titik 20 lokasi bersejarah */}
        {landmarks.map((point) => {
          const isSelected = point.id === selectedId;
          const isCompare = point.id === compareId;
          return (
            <g
              key={point.id}
              transform={`translate(${point.svgX}, ${point.svgY})`}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${point.mapCode} ${point.name} (${point.yearsActive})`}
              onClick={() => onSelectLandmark(point.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectLandmark(point.id);
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <circle r={22} fill="transparent" />
              {isSelected || isCompare ? (
                <circle
                  r={12}
                  fill="none"
                  stroke="var(--accent-signal)"
                  strokeWidth={1.8}
                />
              ) : null}
              <circle
                r={isSelected ? 7 : 5}
                fill={
                  isSelected
                    ? "var(--accent-signal)"
                    : isCompare
                      ? "var(--text-primary)"
                      : "var(--bg-primary)"
                }
                stroke="var(--text-primary)"
                strokeWidth={1.5}
              />
              <text
                y={-12}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight={isSelected ? 700 : 400}
                fill={isSelected ? "var(--accent-signal)" : "var(--text-secondary)"}
                className="font-archival-mono"
              >
                {point.mapCode}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
