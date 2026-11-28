/**
 * Glif Geometris Editorial Khusus Monografi Franz Kafka
 * Tujuan (R-04): Menghindari set ikon generik berlengan bulat tipis dan menggantinya
 * dengan simbol vektor tajam berkarakter cetakan arsip Eropa Tengah.
 */

import React from "react";

interface GlyphProps {
  className?: string;
}

export function NibPenGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 2L16 11L12.5 18H7.5L4 11L10 2Z" />
      <line x1="10" y1="2" x2="10" y2="11" />
      <circle cx="10" cy="11.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function LawGateGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 18V5L10 2L17 5V18" />
      <path d="M7 18V8H13V18" />
      <line x1="1.5" y1="18" x2="18.5" y2="18" />
    </svg>
  );
}

export function DossierStampGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="13" width="14" height="3.5" />
      <path d="M7.5 13V9.5C7.5 8 6 7 6 5.2C6 3.4 7.8 2 10 2C12.2 2 14 3.4 14 5.2C14 7 12.5 8 12.5 9.5V13" />
      <line x1="2" y1="18" x2="18" y2="18" />
    </svg>
  );
}

export function CircadianWatchGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10" cy="11" r="6.5" />
      <line x1="8" y1="2" x2="12" y2="2" />
      <line x1="10" y1="2" x2="10" y2="4.5" />
      <path d="M10 7.5V11L12.8 12.8" />
    </svg>
  );
}

export function PragueSpireGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 1.5L13 8.5V18H7V8.5L10 1.5Z" />
      <path d="M4 18V11L7 9.5" />
      <path d="M16 18V11L13 9.5" />
      <line x1="2" y1="18" x2="18" y2="18" />
    </svg>
  );
}

export function ArchivalLoupeGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <circle cx="8.5" cy="8.5" r="5.5" />
      <line x1="12.6" y1="12.6" x2="17.5" y2="17.5" />
      <line x1="6.5" y1="8.5" x2="10.5" y2="8.5" />
      <line x1="8.5" y1="6.5" x2="8.5" y2="10.5" />
    </svg>
  );
}

export function BookmarkRibbonGlyph({
  className = "w-4 h-4",
  filled = false,
}: GlyphProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 3H15V17.5L10 13.8L5 17.5V3Z" />
    </svg>
  );
}

export function ReadingLampGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 9L7.5 3.5H12.5L15 9H5Z" />
      <line x1="10" y1="9" x2="10" y2="17" />
      <line x1="6" y1="17" x2="14" y2="17" />
    </svg>
  );
}

export function CloseCrossGlyph({ className = "w-4 h-4" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={className}
    >
      <line x1="4" y1="4" x2="16" y2="16" />
      <line x1="16" y1="4" x2="4" y2="16" />
    </svg>
  );
}

export function MenuBarsGlyph({ className = "w-5 h-5" }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={className}
    >
      <line x1="2.5" y1="5.5" x2="17.5" y2="5.5" />
      <line x1="2.5" y1="10" x2="17.5" y2="10" />
      <line x1="2.5" y1="14.5" x2="17.5" y2="14.5" />
    </svg>
  );
}
