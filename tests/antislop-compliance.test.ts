import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  computeContrastRatio,
  containsForbiddenEmDash,
  meetsWcagAA,
  THEME_PALETTE_SPECS,
} from "@/lib/wcag-contrast";
import { DESIGN_DECISION_RECORDS } from "@/lib/design-rationale";

const PROJECT_ROOT = path.resolve(__dirname, "..");

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx|css|md)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Antislop Hard Gate & Craftsmanship Compliance", () => {
  it("R-02: nol karakter em dash (U+2014) di seluruh kode sumber src/ dan DESIGN.md", () => {
    const files = [
      ...collectSourceFiles(path.join(PROJECT_ROOT, "src")),
      path.join(PROJECT_ROOT, "DESIGN.md"),
    ];
    const violations: string[] = [];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      if (containsForbiddenEmDash(content)) {
        violations.push(path.relative(PROJECT_ROOT, file));
      }
    }

    expect(violations).toEqual([]);
  });

  it("R-25 & R-34: kedua tema (crimson dan parchment) lulus rasio kontras WCAG AA >= 4.5:1", () => {
    for (const palette of Object.values(THEME_PALETTE_SPECS)) {
      const primaryRatio = computeContrastRatio(palette.textPrimary, palette.bgPrimary);
      const secondaryRatio = computeContrastRatio(palette.textSecondary, palette.bgPrimary);
      const mutedRatio = computeContrastRatio(palette.textMuted, palette.bgPrimary);
      const accentInkRatio = computeContrastRatio(palette.accentSignalInk, palette.accentSignal);

      expect(primaryRatio).toBeGreaterThanOrEqual(7.0);
      expect(meetsWcagAA(palette.textSecondary, palette.bgPrimary)).toBe(true);
      expect(meetsWcagAA(palette.textMuted, palette.bgPrimary)).toBe(true);
      expect(accentInkRatio).toBeGreaterThanOrEqual(4.5);
      expect(secondaryRatio).toBeGreaterThanOrEqual(4.5);
      expect(mutedRatio).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("R-23 & R-40: kelima berkas foto Franz Kafka tersedia di public/images/", () => {
    const expectedImages = [
      "kafka-1923-portrait.jpg",
      "kafka-column-suit.jpg",
      "kafka-young-atelier.jpg",
      "kafka-night-cup.jpg",
      "kafka-prague-window.jpg",
    ];
    for (const filename of expectedImages) {
      const fullPath = path.join(PROJECT_ROOT, "public", "images", filename);
      expect(fs.existsSync(fullPath)).toBe(true);
      expect(fs.statSync(fullPath).size).toBeGreaterThan(5000);
    }
  });

  it("R-31 & R-37: DESIGN.md ada dan setiap keputusan desain memiliki alasan tertulis", () => {
    const designMdPath = path.join(PROJECT_ROOT, "DESIGN.md");
    expect(fs.existsSync(designMdPath)).toBe(true);
    const designMd = fs.readFileSync(designMdPath, "utf8");
    expect(designMd).toContain("ENERGY 3 / RHYTHM 3 / MOTION 2");
    expect(DESIGN_DECISION_RECORDS.length).toBeGreaterThanOrEqual(7);
    for (const record of DESIGN_DECISION_RECORDS) {
      expect(record.oneLineReason.length).toBeGreaterThan(30);
    }
  });

  it("R-16: tidak ada kata kunci pemasaran AI klise di komponen UI", () => {
    const forbiddenBuzzwords = [
      "AI Powered",
      "Next Generation",
      "Cutting Edge",
      "Revolutionary",
      "Effortless",
    ];
    const uiFiles = collectSourceFiles(path.join(PROJECT_ROOT, "src", "components"));
    const hits: string[] = [];

    for (const file of uiFiles) {
      const content = fs.readFileSync(file, "utf8");
      for (const word of forbiddenBuzzwords) {
        if (content.includes(word)) {
          hits.push(`${path.basename(file)} -> ${word}`);
        }
      }
    }
    expect(hits).toEqual([]);
  });
});
