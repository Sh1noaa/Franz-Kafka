"use client";

import React from "react";
import type { CircadianSlot } from "@/types/archive";

interface CircadianDialProps {
  slots: CircadianSlot[];
  activeSlotId: string | null;
  onSelect: (slotId: string) => void;
  currentHour: number;
}

const CENTER = 160;
const RADIUS_OUTER = 140;
const RADIUS_INNER = 98;

function polar(radius: number, hour: number): [number, number] {
  // jam 0 di puncak, berputar searah jarum jam
  const angle = (hour / 24) * Math.PI * 2 - Math.PI / 2;
  return [CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle)];
}

export function normalizeSpan(slot: CircadianSlot): { start: number; end: number } {
  const start = slot.startHour;
  let end = slot.endHour;
  if (end <= start) end += 24;
  return { start, end };
}

function arcPath(startHour: number, endHour: number): string {
  const [x1, y1] = polar(RADIUS_OUTER, startHour);
  const [x2, y2] = polar(RADIUS_OUTER, endHour);
  const [x3, y3] = polar(RADIUS_INNER, endHour);
  const [x4, y4] = polar(RADIUS_INNER, startHour);
  const large = endHour - startHour > 12 ? 1 : 0;
  return [
    `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
    `A ${RADIUS_OUTER} ${RADIUS_OUTER} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    `L ${x3.toFixed(1)} ${y3.toFixed(1)}`,
    `A ${RADIUS_INNER} ${RADIUS_INNER} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)}`,
    "Z",
  ].join(" ");
}

const REALM_FILL: Record<CircadianSlot["realm"], string> = {
  "siang-birokrasi": "var(--text-secondary)",
  "jeda-pemulihan": "var(--bg-recessed)",
  "malam-sastra": "var(--accent-signal)",
};

/**
 * Jam 24 jam: lingkar luar dibagi menurut jadwal nyata Kafka (kantor 08.00 sampai 14.00,
 * tidur siang, menulis malam). Tujuan (R-31): memperlihatkan "kehidupan ganda" secara spasial.
 */
export function CircadianDial({ slots, activeSlotId, onSelect, currentHour }: CircadianDialProps) {
  const [handX, handY] = polar(RADIUS_OUTER + 8, currentHour);

  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full max-w-[360px] mx-auto"
      role="group"
      aria-label="Jam sirkadian 24 jam kehidupan ganda Franz Kafka"
    >
      <circle cx={CENTER} cy={CENTER} r={RADIUS_OUTER + 14} fill="none" stroke="var(--border-subtle)" />

      {Array.from({ length: 24 }).map((_, h) => {
        const [ox, oy] = polar(RADIUS_OUTER + 14, h);
        const [ix, iy] = polar(RADIUS_OUTER + (h % 6 === 0 ? 4 : 9), h);
        return (
          <line
            key={`tick-${h}`}
            x1={ox}
            y1={oy}
            x2={ix}
            y2={iy}
            stroke="var(--border-strong)"
            strokeWidth={h % 6 === 0 ? 1.4 : 0.7}
          />
        );
      })}

      {slots.map((slot) => {
        const { start, end } = normalizeSpan(slot);
        const isActive = slot.id === activeSlotId;
        return (
          <path
            key={slot.id}
            d={arcPath(start, end)}
            fill={REALM_FILL[slot.realm]}
            fillOpacity={isActive ? 1 : 0.55}
            stroke={isActive ? "var(--text-primary)" : "var(--bg-primary)"}
            strokeWidth={isActive ? 2 : 1.2}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            aria-label={`${slot.hourRange}: ${slot.title}`}
            onClick={() => onSelect(slot.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(slot.id);
              }
            }}
            className="transition-[fill-opacity] duration-200 hover:fill-opacity-90 focus-visible:outline-none"
            style={{ cursor: "pointer" }}
          />
        );
      })}

      {[0, 6, 12, 18].map((h) => {
        const [lx, ly] = polar(RADIUS_INNER - 16, h);
        return (
          <text
            key={`label-${h}`}
            x={lx}
            y={ly}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="10"
            fill="var(--text-muted)"
            className="font-archival-mono"
          >
            {String(h).padStart(2, "0")}.00
          </text>
        );
      })}

      <line
        x1={CENTER}
        y1={CENTER}
        x2={handX}
        y2={handY}
        stroke="var(--text-primary)"
        strokeWidth={1.4}
      />
      <circle cx={CENTER} cy={CENTER} r={4} fill="var(--text-primary)" />
      <text
        x={CENTER}
        y={CENTER + 24}
        textAnchor="middle"
        fontSize="11"
        fill="var(--text-secondary)"
        className="font-archival-mono"
      >
        {String(Math.floor(currentHour)).padStart(2, "0")}.{currentHour % 1 >= 0.5 ? "30" : "00"}
      </text>
    </svg>
  );
}
