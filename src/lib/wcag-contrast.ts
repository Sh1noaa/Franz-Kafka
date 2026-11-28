/**
 * Utilitas Verifikasi Kontras WCAG 2.1 AA/AAA & Integritas Teks Antislop
 */

import type { ArchiveTheme } from "@/types/archive";

export interface ThemePaletteSpec {
  theme: ArchiveTheme;
  label: string;
  bgPrimary: string;
  bgSurface: string;
  bgRecessed: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentSignal: string;
  accentSignalInk: string;
  halftoneLight: string;
  halftoneMid: string;
  halftoneShadow: string;
}

export const THEME_PALETTE_SPECS: Record<ArchiveTheme, ThemePaletteSpec> = {
  crimson: {
    theme: "crimson",
    label: "Merah Oksida Kekaisaran",
    bgPrimary: "#8B1A19",
    bgSurface: "#6E1313",
    bgRecessed: "#4F0C0C",
    textPrimary: "#F7F0E2",
    textSecondary: "#EADBC3",
    textMuted: "#DFC9AA",
    accentSignal: "#F29A2E",
    accentSignalInk: "#230807",
    halftoneLight: "#F4E8D1",
    halftoneMid: "#DCC5A5",
    halftoneShadow: "#580D0D",
  },
  parchment: {
    theme: "parchment",
    label: "Kertas Arsip Praha",
    bgPrimary: "#F5EFE4",
    bgSurface: "#EAE0CE",
    bgRecessed: "#DDD0B8",
    textPrimary: "#1E1110",
    textSecondary: "#452927",
    textMuted: "#633B38",
    accentSignal: "#8B1A19",
    accentSignalInk: "#F7F0E2",
    halftoneLight: "#2B1412",
    halftoneMid: "#8B1A19",
    halftoneShadow: "#DDD0B8",
  },
};

function channelToLinear(channel8Bit: number): number {
  const srgb = channel8Bit / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function computeRelativeLuminance(hex: string): number {
  const clean = hex.replace("#", "").trim();
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

export function computeContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const lumA = computeRelativeLuminance(foregroundHex);
  const lumB = computeRelativeLuminance(backgroundHex);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function meetsWcagAA(
  foregroundHex: string,
  backgroundHex: string,
  isLargeText = false
): boolean {
  const ratio = computeContrastRatio(foregroundHex, backgroundHex);
  return isLargeText ? ratio >= 3.0 : ratio >= 4.5;
}

export function containsForbiddenEmDash(text: string): boolean {
  return text.includes("\u2014");
}

export function estimateReadingMinutes(paragraphs: string[]): number {
  const wordCount = paragraphs
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 190));
}
