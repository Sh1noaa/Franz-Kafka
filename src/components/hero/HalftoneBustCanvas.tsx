"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { ArchiveTheme } from "@/types/archive";
import {
  buildSegmentedPortraitBuffer,
  renderHalftoneBustToCanvas,
  type HalftoneMatrixMode,
  type SegmentedPortraitBuffer,
} from "@/lib/halftone-engine";
import { THEME_PALETTE_SPECS } from "@/lib/wcag-contrast";

interface HalftoneBustCanvasProps {
  theme: ArchiveTheme;
  mode: HalftoneMatrixMode;
  cellSize: number;
  loupeEnabled: boolean;
}

export function HalftoneBustCanvas({
  theme,
  mode,
  cellSize,
  loupeEnabled,
}: HalftoneBustCanvasProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bufferRef = useRef<SegmentedPortraitBuffer | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [pointerPos, setPointerPos] = useState<{
    active: boolean;
    x: number;
    y: number;
  }>({ active: false, x: 0, y: 0 });

  const drawCurrentFrame = useCallback(
    (loupeState: { active: boolean; x: number; y: number }) => {
      const canvas = canvasRef.current;
      const buffer = bufferRef.current;
      if (!canvas || !buffer) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const palette = THEME_PALETTE_SPECS[theme];
      renderHalftoneBustToCanvas(ctx, buffer, canvas.width, canvas.height, {
        cellSize,
        contrastBoost: 1.32,
        gamma: 0.92,
        mode,
        lightDotHex: palette.halftoneLight,
        midDotHex: palette.halftoneMid,
        shadowDotHex: palette.halftoneShadow,
        backgroundHex: palette.bgPrimary,
        loupeActive: loupeEnabled && loupeState.active,
        loupeX: loupeState.x,
        loupeY: loupeState.y,
        loupeRadius: 76,
      });
    },
    [theme, mode, cellSize, loupeEnabled]
  );

  const initializeBufferFromImage = useCallback(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (!bufferRef.current) {
      const sampleWidth = 368;
      const sampleHeight = Math.round(
        (img.naturalHeight / img.naturalWidth) * sampleWidth
      );
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imageData = offCtx.getImageData(0, 0, sampleWidth, sampleHeight);
      bufferRef.current = buildSegmentedPortraitBuffer(imageData);
    }

    setIsReady(true);
    drawCurrentFrame({ active: false, x: 0, y: 0 });
  }, [drawCurrentFrame]);

  useEffect(() => {
    initializeBufferFromImage();
  }, [initializeBufferFromImage]);

  useEffect(() => {
    if (isReady) {
      drawCurrentFrame(pointerPos);
    }
  }, [isReady, pointerPos, drawCurrentFrame]);

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!loupeEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    setPointerPos({
      active: true,
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    });
  };

  return (
    <figure className="relative mx-auto w-full max-w-[540px] lg:max-w-[600px] aspect-[736/981] select-none flex items-end justify-center">
      {/* Antislop R-40: Hero image berupa elemen <img> asli dengan width/height dan fetchpriority="high", tanpa lazy loading */}
      <img
        ref={imgRef}
        src="/images/kafka-1923-portrait.jpg"
        alt="Potret dada Franz Kafka tahun 1923 di Praha yang dipahat ulang ke dalam matriks titik halftone gading dan merah oksida"
        width={736}
        height={981}
        fetchPriority="high"
        decoding="sync"
        onLoad={initializeBufferFromImage}
        className={
          isReady
            ? "sr-only"
            : "w-full h-full object-contain object-bottom opacity-85 mix-blend-luminosity"
        }
      />

      <canvas
        ref={canvasRef}
        width={640}
        height={853}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointerPos({ active: false, x: 0, y: 0 })}
        aria-label="Kanvas interaktif patung dada matriks titik Franz Kafka"
        className={`w-full h-full object-contain object-bottom transition-opacity duration-300 ${
          isReady ? "opacity-100" : "opacity-0"
        } ${loupeEnabled ? "cursor-crosshair" : "cursor-default"}`}
      />
    </figure>
  );
}
