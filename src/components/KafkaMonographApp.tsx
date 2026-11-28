"use client";

import React, { useEffect, useState } from "react";
import { useArchiveTheme } from "@/hooks/useArchiveTheme";
import { useNotebook } from "@/hooks/useNotebook";
import { EditorialHeader } from "./layout/EditorialHeader";
import { ReadingProgressRail } from "./layout/ReadingProgressRail";
import { MobileNavigationDrawer } from "./layout/MobileNavigationDrawer";
import { ArchiveSearchModal } from "./layout/ArchiveSearchModal";
import { EditorialColophon } from "./layout/EditorialColophon";
import { HeroMonographSection } from "./hero/HeroMonographSection";
import { BiographyDoubleLifeSection } from "./sections/biography/BiographyDoubleLifeSection";
import { BureaucracyDossierSection } from "./sections/dossier/BureaucracyDossierSection";
import { WorksCatalogSection } from "./sections/works/WorksCatalogSection";
import { PhilosophyAtlasSection } from "./sections/philosophy/PhilosophyAtlasSection";
import { NocturnalLettersSection } from "./sections/nocturne/NocturnalLettersSection";
import { PragueCartographySection } from "./sections/prague/PragueCartographySection";
import { ChronologyTimelineSection } from "./sections/chronology/ChronologyTimelineSection";
import { LexiconAndNotebookSection } from "./sections/lexicon/LexiconAndNotebookSection";

/**
 * Orkestrator Satu Halaman Vertikal Monografi Franz Kafka (Bab I sampai Bab IX + Kolofon).
 * Seluruh bab mengalir ke bawah dalam satu dokumen HTML berstruktur landmark lengkap (R-39).
 */
export function KafkaMonographApp() {
  const { theme, toggleTheme } = useArchiveTheme();
  const notebook = useNotebook();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Pintasan papan ketik Ctrl+K / Cmd+K untuk membuka pencarian arsip
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 px-4 py-2 border font-archival-mono text-xs uppercase"
        style={{
          backgroundColor: "var(--accent-signal)",
          color: "var(--accent-signal-ink)",
          borderColor: "var(--border-strong)",
        }}
      >
        Lompat ke konten utama monografi
      </a>

      <EditorialHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearchModal={() => setSearchOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        savedCount={notebook.savedIds.length + notebook.notes.length}
      />
      <ReadingProgressRail />

      <main id="konten-utama" className="flex-1">
        {/* Bab I: Poster Merah Oksida & Patung Dada Titik-Titik Halftone (1 Foto Eksklusif) */}
        <HeroMonographSection theme={theme} />

        {/* Bab II: Kehidupan Ganda Praha + Jam Sirkadian 24 Jam + Foto 2 (Pelat Museum) */}
        <BiographyDoubleLifeSection />

        {/* Bab III: Dossier Birokrasi Asuransi + Foto 3 (Kartu Pegawai Dr. Juris) */}
        <BureaucracyDossierSection notebook={notebook} />

        {/* Bab IV: Kanon 22 Karya + Rak Punggung Buku + Ruang Baca Vor dem Gesetz */}
        <WorksCatalogSection notebook={notebook} />

        {/* Bab V: Atlas 16 Konsep Filsafat + Dialog Komparatif 12 Pemikir */}
        <PhilosophyAtlasSection notebook={notebook} />

        {/* Bab VI: Salon Malam + Foto 4 (Chiaroscuro Lampu Meja) + 109 Aforisme Zürau + 28 Surat */}
        <NocturnalLettersSection notebook={notebook} />

        {/* Bab VII: Geografi Eksistensial Praha + Foto 5 (Lukisan Jendela) + Peta Vektor */}
        <PragueCartographySection />

        {/* Bab VIII: Kronologi 1883 sampai 2019 + Sidang Etika Wasiat Max Brod */}
        <ChronologyTimelineSection />

        {/* Bab IX: Glosarium 36 Istilah Jerman + Buku Catatan Studi + 18 Kajian Khusus */}
        <LexiconAndNotebookSection notebook={notebook} />
      </main>

      <EditorialColophon />

      <ArchiveSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        notebook={notebook}
      />

      <MobileNavigationDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
    </div>
  );
}
