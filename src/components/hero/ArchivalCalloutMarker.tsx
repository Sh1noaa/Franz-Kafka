"use client";

import React from "react";

export interface HeroArchivalMarkerData {
  id: string;
  metricFigure: string;
  labelUpper: string;
  targetHref: string;
  tooltipSummary: string;
}

interface ArchivalCalloutMarkerProps {
  marker: HeroArchivalMarkerData;
  className?: string;
}

/**
 * Mereproduksi penanda koordinat kotak jingga-amber seperti pada gambar ke-5 referensi,
 * namun dihubungkan ke fakta historis nyata Franz Kafka dan menavigasi ke seksi terkait.
 */
export function ArchivalCalloutMarker({
  marker,
  className = "",
}: ArchivalCalloutMarkerProps) {
  return (
    <a
      href={marker.targetHref}
      title={marker.tooltipSummary}
      className={`group inline-flex items-start gap-2.5 p-2 transition-transform hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      <span
        className="mt-1 inline-block w-2.5 h-2.5 shrink-0 transition-transform group-hover:scale-125"
        style={{ backgroundColor: "var(--accent-signal)" }}
        aria-hidden="true"
      />
      <span className="font-archival-mono text-[11px] leading-[1.35] tracking-[0.08em] text-left">
        <span
          className="block font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          {marker.metricFigure}
        </span>
        <span
          className="block uppercase group-hover:underline underline-offset-4"
          style={{ color: "var(--text-secondary)" }}
        >
          {marker.labelUpper}
        </span>
      </span>
    </a>
  );
}
