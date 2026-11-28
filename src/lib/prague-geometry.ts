/**
 * Geometri Kartografi Praha Kuno (Staré Město, Josefov, Malá Strana, Hradčany)
 * Digunakan oleh peta vektor interaktif tanpa ketergantungan ubin pihak ketiga.
 */

import type { PragueLandmark } from "@/types/archive";

export interface DistrictZonePolygon {
  id: string;
  label: string;
  historicalGermanLabel: string;
  svgPath: string;
  labelX: number;
  labelY: number;
}

export interface BridgeSpan {
  id: string;
  name: string;
  germanName: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export const VLTAVA_RIVER_SVG_PATH =
  "M 382 620 C 378 540, 396 468, 392 390 C 388 310, 354 238, 376 168 C 398 104, 492 74, 610 72 C 708 70, 774 96, 812 128";

export const PRAGUE_BRIDGES: BridgeSpan[] = [
  {
    id: "karlsbruecke",
    name: "Jembatan Charles (Karlův most)",
    germanName: "Karlsbrücke",
    x1: 356,
    y1: 356,
    x2: 422,
    y2: 352,
  },
  {
    id: "manes-bridge",
    name: "Jembatan Mánes (Mánesův most)",
    germanName: "Mánes-Brücke",
    x1: 348,
    y1: 266,
    x2: 416,
    y2: 274,
  },
  {
    id: "svatopluk-cech-bridge",
    name: "Jembatan Čech (Čechův most)",
    germanName: "Čech-Brücke",
    x1: 392,
    y1: 172,
    x2: 446,
    y2: 204,
  },
  {
    id: "legions-bridge",
    name: "Jembatan Legiun (Most Legií)",
    germanName: "Legionenbrücke",
    x1: 360,
    y1: 458,
    x2: 428,
    y2: 456,
  },
];

export const PRAGUE_DISTRICT_POLYGONS: DistrictZonePolygon[] = [
  {
    id: "hradcany",
    label: "Hradčany (Kompleks Kastel)",
    historicalGermanLabel: "Hradschin",
    svgPath: "M 64 96 L 318 88 L 336 238 L 82 252 Z",
    labelX: 168,
    labelY: 132,
  },
  {
    id: "mala-strana",
    label: "Malá Strana",
    historicalGermanLabel: "Kleinseite",
    svgPath: "M 92 264 L 344 252 L 358 486 L 112 496 Z",
    labelX: 196,
    labelY: 398,
  },
  {
    id: "josefov",
    label: "Josefov (Kawasan Yahudi)",
    historicalGermanLabel: "Josefstadt",
    svgPath: "M 432 182 L 614 176 L 622 294 L 426 298 Z",
    labelX: 522,
    labelY: 214,
  },
  {
    id: "stare-mesto",
    label: "Staré Město (Kota Tua)",
    historicalGermanLabel: "Altstadt",
    svgPath: "M 426 304 L 686 296 L 694 468 L 432 474 Z",
    labelX: 558,
    labelY: 382,
  },
  {
    id: "nove-mesto",
    label: "Nové Město (Kota Baru)",
    historicalGermanLabel: "Neustadt",
    svgPath: "M 694 248 L 806 248 L 812 556 L 444 562 L 442 482 L 698 476 Z",
    labelX: 696,
    labelY: 518,
  },
];

/**
 * Menghitung perkiraan jarak jalan kaki nyata (meter) dan durasi (menit)
 * di pusat kota Praha tempat sebagian besar hidup Kafka berlangsung dalam radius 1,8 km.
 */
export function computeWalkingMetrics(
  from: PragueLandmark,
  to: PragueLandmark
): {
  distanceMeters: number;
  walkingMinutes: number;
  crossesRiver: boolean;
  isOutsidePrague: boolean;
} {
  if (from.district === "Luar Praha" || to.district === "Luar Praha") {
    return {
      distanceMeters: 0,
      walkingMinutes: 0,
      crossesRiver: false,
      isOutsidePrague: true,
    };
  }

  const dx = to.svgX - from.svgX;
  const dy = to.svgY - from.svgY;
  const pixelDistance = Math.hypot(dx, dy);

  // Skala kalibrasi: 100 unit SVG pada peta pusat Praha setara kurang lebih 340 meter jalan kaki
  const crossesRiver =
    (from.svgX < 385 && to.svgX > 395) || (from.svgX > 395 && to.svgX < 385);
  const detourMultiplier = crossesRiver ? 1.28 : 1.16;
  const distanceMeters = Math.max(
    90,
    Math.round(pixelDistance * 3.4 * detourMultiplier)
  );
  const walkingMinutes = Math.max(2, Math.round(distanceMeters / 76));

  return {
    distanceMeters,
    walkingMinutes,
    crossesRiver,
    isOutsidePrague: false,
  };
}

export function buildWalkingPolylinePath(landmarks: PragueLandmark[]): string {
  const innerCity = [...landmarks]
    .filter((item) => item.district !== "Luar Praha")
    .sort((a, b) => a.walkingOrder - b.walkingOrder);

  if (innerCity.length === 0) return "";
  return innerCity
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.svgX} ${point.svgY}`)
    .join(" ");
}
