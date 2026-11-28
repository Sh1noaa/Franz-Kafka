"use client";

import React from "react";
import type { HalftoneMatrixMode } from "@/lib/halftone-engine";
import { ArchivalLoupeGlyph } from "@/components/ui/CustomIcons";

interface HalftoneControlsBarProps {
  mode: HalftoneMatrixMode;
  onModeChange: (next: HalftoneMatrixMode) => void;
  cellSize: number;
  onCellSizeChange: (next: number) => void;
  loupeEnabled: boolean;
  onToggleLoupe: () => void;
}

const MODE_OPTIONS: { value: HalftoneMatrixMode; label: string }[] = [
  { value: "stipple-klasik", label: "Titik Litografi" },
  { value: "bayer-editorial", label: "Matriks Bayer" },
  { value: "ukiran-silang", label: "Silang Cetak" },
];

export function HalftoneControlsBar({
  mode,
  onModeChange,
  cellSize,
  onCellSizeChange,
  loupeEnabled,
  onToggleLoupe,
}: HalftoneControlsBarProps) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 border text-xs"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-surface)",
      }}
      role="region"
      aria-label="Pengaturan matriks titik potret utama"
    >
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pola titik">
        <span
          className="font-archival-mono uppercase tracking-wider mr-1.5"
          style={{ color: "var(--text-muted)" }}
        >
          POLA CETAK:
        </span>
        {MODE_OPTIONS.map((item) => {
          const active = mode === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onModeChange(item.value)}
              aria-pressed={active}
              className="min-h-[36px] px-2.5 py-1 border font-archival-mono text-[11px] uppercase tracking-wider transition-colors"
              style={{
                borderColor: active ? "var(--border-strong)" : "var(--border-subtle)",
                backgroundColor: active ? "var(--accent-signal)" : "transparent",
                color: active ? "var(--accent-signal-ink)" : "var(--text-primary)",
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label
            htmlFor="halftone-density-range"
            className="font-archival-mono text-[11px] uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            KERAPATAN ({cellSize}PX)
          </label>
          <input
            id="halftone-density-range"
            type="range"
            min={4}
            max={9}
            step={1}
            value={cellSize}
            onChange={(e) => onCellSizeChange(Number(e.target.value))}
            className="w-20 accent-[var(--accent-signal)]"
          />
        </div>

        <button
          type="button"
          onClick={onToggleLoupe}
          aria-pressed={loupeEnabled}
          className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 border font-archival-mono text-[11px] uppercase tracking-wider transition-opacity hover:opacity-90"
          style={{
            borderColor: loupeEnabled ? "var(--border-strong)" : "var(--border-subtle)",
            backgroundColor: loupeEnabled ? "var(--bg-recessed)" : "transparent",
            color: "var(--text-primary)",
          }}
        >
          <ArchivalLoupeGlyph className="w-3.5 h-3.5" />
          <span>{loupeEnabled ? "Loupe Aktif" : "Loupe Nonaktif"}</span>
        </button>
      </div>
    </div>
  );
}
