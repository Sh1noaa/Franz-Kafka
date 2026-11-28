"use client";

import React from "react";
import { AccessibleDialog } from "@/components/ui/AccessibleDialog";
import { PRIMARY_NAV_ITEMS } from "./EditorialHeader";

interface MobileNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileNavigationDrawer({
  isOpen,
  onClose,
  onOpenSearch,
}: MobileNavigationDrawerProps) {
  return (
    <AccessibleDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Daftar Bab Monografi"
      subtitle="NAVIGASI SATU HALAMAN VERTIKAL"
      maxWidthClass="max-w-md"
    >
      <nav aria-label="Daftar bab seluler" className="space-y-2">
        {PRIMARY_NAV_ITEMS.map((item, idx) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="min-h-[48px] flex items-center justify-between px-4 py-3 border transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
            }}
          >
            <span className="font-archival-mono text-xs tracking-[0.14em] uppercase">
              {item.label}
            </span>
            <span
              className="font-archival-mono text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              0{idx + 2}
            </span>
          </a>
        ))}
      </nav>

      <div className="mt-6 pt-5 border-t" style={{ borderColor: "var(--border-subtle)" }}>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenSearch();
          }}
          className="w-full min-h-[48px] px-4 py-3 border font-archival-mono text-xs uppercase tracking-[0.14em]"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--accent-signal)",
            color: "var(--accent-signal-ink)",
          }}
        >
          Buka Pencarian Seluruh Arsip
        </button>
      </div>
    </AccessibleDialog>
  );
}
