import { beforeEach, describe, expect, it } from "vitest";
import {
  applyContrastAndGamma,
  buildSegmentedPortraitBuffer,
  parseHexRgb,
  smoothScalarField,
} from "@/lib/halftone-engine";
import { getArchiveIndexStats, searchFullArchive } from "@/lib/search-engine";
import {
  buildWalkingPolylinePath,
  computeWalkingMetrics,
} from "@/lib/prague-geometry";
import {
  addStudyNote,
  clearNotebookCacheForTest,
  deleteStudyNote,
  formatAcademicCitation,
  readNotebookStorage,
  serializeNotesToMarkdown,
  toggleBookmarkId,
} from "@/lib/notebook-storage";
import { PRAGUE_LANDMARKS } from "@/data/prague-landmarks";

describe("Pengujian Mesin Halftone, Pencarian, Kartografi & Catatan Studi", () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearNotebookCacheForTest();
  });

  it("mesin halftone memisahkan latar studio terang dari siluet subjek gelap di tengah", () => {
    const width = 40;
    const height = 40;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = (y * width + x) * 4;
        const isSubject = x >= 12 && x <= 28 && y >= 10 && y <= 38;
        const val = isSubject ? 35 : 175;
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    const fakeImageData = { width, height, data } as unknown as ImageData;
    const segmented = buildSegmentedPortraitBuffer(fakeImageData);

    // Sudut kiri atas harus tersegmentasi sebagai latar (alpha mendekati 0)
    expect(segmented.foregroundAlpha[0]).toBeLessThan(0.1);
    // Pusat subjek harus dipertahankan (alpha mendekati 1)
    expect(segmented.foregroundAlpha[20 * width + 20]).toBeGreaterThan(0.8);
    expect(parseHexRgb("#8B1A19")).toEqual([139, 26, 25]);
    expect(applyContrastAndGamma(0.5, 1.3, 1.0)).toBeCloseTo(0.5, 2);

    const smoothed = smoothScalarField(new Float32Array([1, 1, 1, 1]), 2, 2, 1);
    expect(smoothed[0]).toBeCloseTo(1, 3);
  });

  it("mesin pencarian mengindeks lebih dari 250 entri dan memberi skor akurat", () => {
    const stats = getArchiveIndexStats();
    expect(stats.totalDocuments).toBeGreaterThan(250);

    const schuldHits = searchFullArchive("Schuld");
    expect(schuldHits.length).toBeGreaterThan(0);
    expect(schuldHits[0].score).toBeGreaterThan(5);

    const emptyHits = searchFullArchive("zzzz-tidak-ada-kata-ini-999");
    expect(emptyHits).toEqual([]);
  });

  it("kalkulator kartografi Praha menghitung jarak jalan kaki nyata dan lintasan sungai", () => {
    const innerPoints = PRAGUE_LANDMARKS.filter((l) => l.district !== "Luar Praha");
    const outsidePoint = PRAGUE_LANDMARKS.find((l) => l.district === "Luar Praha");
    expect(innerPoints.length).toBeGreaterThan(10);

    const metrics = computeWalkingMetrics(innerPoints[0], innerPoints[1]);
    expect(metrics.isOutsidePrague).toBe(false);
    expect(metrics.distanceMeters).toBeGreaterThan(80);
    expect(metrics.walkingMinutes).toBeGreaterThanOrEqual(2);

    if (outsidePoint) {
      const outsideMetrics = computeWalkingMetrics(innerPoints[0], outsidePoint);
      expect(outsideMetrics.isOutsidePrague).toBe(true);
    }

    const svgPath = buildWalkingPolylinePath(PRAGUE_LANDMARKS);
    expect(svgPath.startsWith("M ")).toBe(true);
  });

  it("buku catatan studi menyimpan, menghapus, mengekspor Markdown, dan memformat kutipan", () => {
    const saved1 = toggleBookmarkId("der-process");
    expect(saved1).toContain("der-process");

    const notesAfterAdd = addStudyNote({
      referenceCode: "CAT-01",
      referenceTitle: "Der Process Bab IX",
      personalReflection: "Penjaga gerbang menutup pintu yang hanya dibuat bagi pria desa.",
      tag: "analisis",
      sectionAnchor: "#karya-utama",
    });
    expect(notesAfterAdd.length).toBe(1);

    const md = serializeNotesToMarkdown(notesAfterAdd);
    expect(md).toContain("Der Process Bab IX");

    const stored = readNotebookStorage();
    expect(stored.notes.length).toBe(1);

    const notesAfterDel = deleteStudyNote(notesAfterAdd[0].id);
    expect(notesAfterDel.length).toBe(0);

    const citation = formatAcademicCitation("apa", {
      germanTitle: "Der Process",
      indonesianTitle: "Pengadilan",
      yearPublished: "1925",
      publisher: "Verlag Die Schmiede",
    });
    expect(citation).toContain("Kafka, F. (1925)");
  });
});
