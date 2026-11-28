"use client";

import React from "react";

interface DataStateBoundaryProps {
  status: "idle" | "loading" | "error";
  isEmpty: boolean;
  loadingLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  errorMessage?: string;
  onResetFilter?: () => void;
  resetButtonLabel?: string;
  onRetryError?: () => void;
  children: React.ReactNode;
}

/**
 * Memenuhi Antislop R-27: Setiap tampilan data menyediakan kondisi Loading, Empty, dan Error
 * yang fungsional beserta tombol pemulihan nyata.
 */
export function DataStateBoundary({
  status,
  isEmpty,
  loadingLabel,
  emptyTitle,
  emptyDescription,
  errorMessage = "Terjadi gangguan saat memuat berkas arsip.",
  onResetFilter,
  resetButtonLabel = "Pulihkan Semua Berkas",
  onRetryError,
  children,
}: DataStateBoundaryProps) {
  if (status === "loading") {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label={loadingLabel}
        className="border p-6 sm:p-8 space-y-4"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <p
          className="font-archival-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--text-muted)" }}
        >
          {loadingLabel}
        </p>
        <div className="space-y-3">
          <div
            className="h-6 w-2/5 animate-pulse"
            style={{ backgroundColor: "var(--bg-recessed)" }}
          />
          <div
            className="h-20 w-full animate-pulse"
            style={{ backgroundColor: "var(--bg-recessed)" }}
          />
          <div
            className="h-14 w-4/5 animate-pulse"
            style={{ backgroundColor: "var(--bg-recessed)" }}
          />
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div
        role="alert"
        className="border p-6 sm:p-8 space-y-4"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--bg-recessed)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block w-2.5 h-2.5 shrink-0"
            style={{ backgroundColor: "var(--accent-signal)" }}
            aria-hidden="true"
          />
          <p className="font-archival-mono text-xs uppercase tracking-widest">
            Gangguan Pembacaan Arsip
          </p>
        </div>
        <p className="font-editorial-serif text-lg" style={{ color: "var(--text-primary)" }}>
          {errorMessage}
        </p>
        {onRetryError ? (
          <button
            type="button"
            onClick={onRetryError}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-[0.99]"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-primary)",
            }}
          >
            Muat Ulang Berkas Arsip
          </button>
        ) : null}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div
        role="status"
        className="border p-6 sm:p-10 space-y-4"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-surface)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block w-2.5 h-2.5 shrink-0"
            style={{ backgroundColor: "var(--accent-signal)" }}
            aria-hidden="true"
          />
          <p
            className="font-archival-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--text-muted)" }}
          >
            Katalog Kosong untuk Kriteria Ini
          </p>
        </div>
        <h3 className="text-xl font-medium tracking-tight">{emptyTitle}</h3>
        <p
          className="font-editorial-serif text-base max-w-xl leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {emptyDescription}
        </p>
        {onResetFilter ? (
          <button
            type="button"
            onClick={onResetFilter}
            className="min-h-[44px] px-4 py-2 border font-archival-mono text-xs uppercase tracking-wider transition-opacity hover:opacity-90 active:scale-[0.99]"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-primary)",
            }}
          >
            {resetButtonLabel}
          </button>
        ) : null}
      </div>
    );
  }

  return <>{children}</>;
}
