"use client";

import React from "react";
import type { ArchiveTheme } from "@/types/archive";
import { ArchivalLoupeGlyph, BookmarkRibbonGlyph, MenuBarsGlyph } from "@/components/ui/CustomIcons";

export interface NavAnchorItem {
  href: string;
  label: string;
}

export const PRIMARY_NAV_ITEMS: NavAnchorItem[] = [
  { href: "#kehidupan-ganda", label: "BIOGRAFI" },
  { href: "#berkas-hukum", label: "DOSSIER" },
  { href: "#karya-utama", label: "KARYA" },
  { href: "#filsafat", label: "FILSAFAT" },
  { href: "#malam-dan-surat", label: "SURAT & ZÜRAU" },
  { href: "#peta-praha", label: "PETA PRAHA" },
  { href: "#kronologi", label: "KRONOLOGI" },
  { href: "#glosarium-dan-tanya", label: "GLOSARIUM" },
];

interface EditorialHeaderProps {
  theme: ArchiveTheme;
  onToggleTheme: () => void;
  onOpenSearchModal: () => void;
  onOpenMobileMenu: () => void;
  savedCount: number;
}

export function EditorialHeader({
  theme,
  onToggleTheme,
  onOpenSearchModal,
  onOpenMobileMenu,
  savedCount,
}: EditorialHeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b transition-colors"
      style={{
        backgroundColor: "var(--bg-primary)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Wordmark jujur sesuai Antislop R-23 (tanpa logo perusahaan karangan) */}
        <a
          href="#pembuka"
          className="inline-flex items-baseline gap-2.5 min-h-[44px] py-2"
        >
          <span className="font-editorial-sans text-sm sm:text-base font-semibold tracking-[0.14em] uppercase">
            FRANZ KAFKA
          </span>
          <span
            className="hidden sm:inline font-archival-mono text-[11px] tracking-[0.1em]"
            style={{ color: "var(--text-muted)" }}
          >
            1883 / 1924
          </span>
        </a>

        {/* Navigasi Tengah mengikuti tata letak Gambar 5, seluruhnya ke seksi nyata (R-24) */}
        <nav aria-label="Navigasi bab monografi" className="hidden xl:flex items-center gap-6">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="min-h-[44px] inline-flex items-center font-archival-mono text-[11px] tracking-[0.15em] uppercase transition-opacity hover:opacity-75"
              style={{ color: "var(--text-primary)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Kontrol Kanan: Pengalih Tema + Tombol Berbingkai Persegi Panjang ala Referensi */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "crimson"
                ? "Beralih ke tema Kertas Perkamen Praha terang"
                : "Beralih ke tema Merah Oksida Kekaisaran"
            }
            className="min-h-[44px] px-3 py-1.5 border font-archival-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            {theme === "crimson" ? "KERTAS TERANG" : "MERAH OKSIDA"}
          </button>

          <button
            type="button"
            onClick={onOpenSearchModal}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-1.5 border font-archival-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          >
            <ArchivalLoupeGlyph className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">INDEKS & CARI</span>
            {savedCount > 0 ? (
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--accent-signal)",
                  color: "var(--accent-signal-ink)",
                }}
              >
                <BookmarkRibbonGlyph className="w-2.5 h-2.5" filled />
                {savedCount}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka daftar bab pada layar kecil"
            className="xl:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center border"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          >
            <MenuBarsGlyph className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
