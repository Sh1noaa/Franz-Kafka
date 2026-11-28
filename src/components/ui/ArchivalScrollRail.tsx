"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface ArchivalScrollRailProps {
  scrollContainerRef: React.RefObject<HTMLElement | null>;
  itemCount: number;
  label?: string;
}

/**
 * Rel gulir horizontal arsip kustom bergaya mistar katalog museum:
 * menggantikan bilah gulir bawaan OS yang kaku dengan tombol langkah kiri/kanan,
 * mistar bertanda skala milimeter, dan indikator geser amber yang dapat diklik atau diseret.
 */
export function ArchivalScrollRail({
  scrollContainerRef,
  itemCount,
  label = "Navigasi rak katalog",
}: ArchivalScrollRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState({
    hasOverflow: false,
    progress: 0,
    thumbPercent: 100,
    canLeft: false,
    canRight: false,
  });
  const [dragging, setDragging] = useState(false);

  const syncMetrics = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) {
      setMetrics({
        hasOverflow: false,
        progress: 0,
        thumbPercent: 100,
        canLeft: false,
        canRight: false,
      });
      return;
    }

    const ratio = el.scrollLeft / maxScroll;
    const thumbPercent = Math.max(
      14,
      Math.min(100, (el.clientWidth / el.scrollWidth) * 100)
    );
    setMetrics({
      hasOverflow: true,
      progress: Math.min(1, Math.max(0, ratio)),
      thumbPercent,
      canLeft: el.scrollLeft > 2,
      canRight: el.scrollLeft < maxScroll - 2,
    });
  }, [scrollContainerRef]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    syncMetrics();

    const onScroll = () => syncMetrics();
    const onResize = () => syncMetrics();

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [scrollContainerRef, syncMetrics, itemCount]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.55));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrubToClientX = useCallback(
    (clientX: number) => {
      const el = scrollContainerRef.current;
      const track = trackRef.current;
      if (!el || !track) return;
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) return;
      const clamped = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const maxScroll = el.scrollWidth - el.clientWidth;
      el.scrollLeft = clamped * maxScroll;
    },
    [scrollContainerRef]
  );

  useEffect(() => {
    if (!dragging) return;
    const onPointerMove = (event: PointerEvent) => {
      scrubToClientX(event.clientX);
    };
    const onPointerUp = () => setDragging(false);

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [dragging, scrubToClientX]);

  if (!metrics.hasOverflow) {
    return null;
  }

  const thumbLeftPercent = metrics.progress * (100 - metrics.thumbPercent);
  const percentNumber = Math.round(metrics.progress * 100);

  return (
    <div
      role="region"
      aria-label={label}
      className="mt-3 flex items-center gap-2.5 sm:gap-3 px-2.5 py-2 border"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-recessed)",
      }}
    >
      <button
        type="button"
        onClick={() => scrollByStep(-1)}
        disabled={!metrics.canLeft}
        aria-label="Geser rak punggung buku ke kiri"
        className="min-w-[44px] min-h-[38px] inline-flex items-center justify-center border font-archival-mono text-xs transition-colors hover:opacity-90 disabled:opacity-35"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="w-3.5 h-3.5"
        >
          <path d="M10.5 3.5L5.5 8L10.5 12.5" />
        </svg>
      </button>

      {/* Mistar arsip interaktif dengan garis skala dan penanda amber */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Posisi gulir horizontal rak buku"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentNumber}
        onPointerDown={(e) => {
          setDragging(true);
          scrubToClientX(e.clientX);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollByStep(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollByStep(1);
          }
        }}
        className="relative flex-1 h-9 flex items-center select-none"
        style={{ cursor: dragging ? "grabbing" : "pointer" }}
      >
        {/* Garis dasar mistar & skala tick */}
        <div
          aria-hidden="true"
          className="w-full h-[14px] border relative overflow-hidden"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-primary)",
          }}
        >
          <div className="absolute inset-0 flex justify-between px-2 items-end opacity-40">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={idx}
                className="w-px"
                style={{
                  height: idx % 4 === 0 ? "9px" : "4px",
                  backgroundColor: "var(--text-muted)",
                }}
              />
            ))}
          </div>

          {/* Batang penanda posisi aktif */}
          <div
            className="absolute top-0 bottom-0 transition-[left] duration-75"
            style={{
              left: `${thumbLeftPercent}%`,
              width: `${metrics.thumbPercent}%`,
              backgroundColor: "var(--accent-signal)",
              borderLeft: "1px solid var(--text-primary)",
              borderRight: "1px solid var(--text-primary)",
            }}
          />
        </div>
      </div>

      <span
        className="hidden sm:inline-block min-w-[64px] text-center font-archival-mono text-[10px] tracking-[0.14em]"
        style={{ color: "var(--text-muted)" }}
      >
        {String(percentNumber).padStart(2, "0")}% / {itemCount}
      </span>

      <button
        type="button"
        onClick={() => scrollByStep(1)}
        disabled={!metrics.canRight}
        aria-label="Geser rak punggung buku ke kanan"
        className="min-w-[44px] min-h-[38px] inline-flex items-center justify-center border font-archival-mono text-xs transition-colors hover:opacity-90 disabled:opacity-35"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="w-3.5 h-3.5"
        >
          <path d="M5.5 3.5L10.5 8L5.5 12.5" />
        </svg>
      </button>
    </div>
  );
}
