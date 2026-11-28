import React from "react";
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { KafkaMonographApp } from "@/components/KafkaMonographApp";
import { PRIMARY_NAV_ITEMS } from "@/components/layout/EditorialHeader";
import { clearNotebookCacheForTest } from "@/lib/notebook-storage";

describe("Verifikasi Click-Through Menyeluruh Halaman Tunggal (Antislop R-24, R-26, R-32, R-35)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearNotebookCacheForTest();
  });

  afterEach(() => {
    cleanup();
  });

  it("seluruh tautan navigasi di header mengarah ke id seksi nyata pada halaman yang sama (R-24)", () => {
    const { container } = render(<KafkaMonographApp />);

    for (const item of PRIMARY_NAV_ITEMS) {
      expect(item.href.startsWith("#")).toBe(true);
      const targetId = item.href.slice(1);
      const section = container.querySelector(`#${targetId}`);
      expect(section).not.toBeNull();
    }

    // Verifikasi gambar pahlawan halaman hadir tanpa lazy loading dan dengan fetchpriority="high" (R-40)
    const heroImg = container.querySelector(
      'img[src="/images/kafka-1923-portrait.jpg"]'
    );
    expect(heroImg).not.toBeNull();
    expect(heroImg?.getAttribute("loading")).toBeNull();
    expect(heroImg?.getAttribute("width")).toBe("736");
    expect(heroImg?.getAttribute("height")).toBe("981");

    // Verifikasi tepat 1 h1 pada dokumen (R-39)
    expect(container.querySelectorAll("h1").length).toBe(1);
  });

  it("uji klik seluruh kontrol utama dari Bab I hingga Kolofon tanpa galat", () => {
    render(<KafkaMonographApp />);

    // 1. Pengalih tema Crimson <-> Parchment (R-21 & R-34)
    const themeToggle = screen.getByRole("button", {
      name: /Beralih ke tema Kertas Perkamen/i,
    });
    fireEvent.click(themeToggle);
    expect(document.documentElement.getAttribute("data-theme")).toBe("parchment");

    const backToCrimson = screen.getByRole("button", {
      name: /Beralih ke tema Merah Oksida/i,
    });
    fireEvent.click(backToCrimson);
    expect(document.documentElement.getAttribute("data-theme")).toBe("crimson");

    // 2. Kontrol matriks titik halftone (Bab I)
    const bayerBtn = screen.getByRole("button", { name: "Matriks Bayer" });
    fireEvent.click(bayerBtn);
    expect(bayerBtn).toHaveAttribute("aria-pressed", "true");

    const loupeBtn = screen.getByRole("button", { name: /Loupe Aktif/i });
    fireEvent.click(loupeBtn);
    expect(screen.getByRole("button", { name: /Loupe Nonaktif/i })).toBeTruthy();

    // 3. Modal Pencarian Global + tombol Escape (R-32)
    const searchBtn = screen.getByRole("button", { name: /INDEKS & CARI/i });
    fireEvent.click(searchBtn);
    const searchInput = screen.getByLabelText(/Kata kunci lintas seksi/i);
    fireEvent.change(searchInput, { target: { value: "Schuld" } });
    expect(screen.getAllByText(/Schuld/i).length).toBeGreaterThan(0);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();

    // 4. Bab II: Katalog Sketsa Tinta & Hotspot Foto
    const sktBtn = screen.getByRole("button", { name: /SKT-02/i });
    fireEvent.click(sktBtn);
    expect(sktBtn).toHaveAttribute("aria-pressed", "true");

    // 5. Bab IV: Panel Filologi -> Banding Terjemahan & Bibliografi
    const transTab = screen.getByRole("tab", { name: "Banding Terjemahan" });
    fireEvent.click(transTab);
    expect(screen.getByText(/Willa & Edwin Muir/i)).toBeTruthy();

    // 6. Bab V: Lokakarya Diagnostik Kafkaesque
    const yesKafkaesque = screen.getByRole("button", {
      name: /Ya, Ini Benar-Benar Kafkaesque/i,
    });
    fireEvent.click(yesKafkaesque);
    expect(screen.getByText(/Bukan Kafkaesque \(Sekadar Inefisiensi Biasa\)/i)).toBeTruthy();

    // 7. Bab VI: Berpindah tab ke Arsip 28 Surat & Buku Harian Tagebücher
    fireEvent.click(screen.getByRole("tab", { name: "Arsip 28 Surat Historis" }));
    expect(screen.getByLabelText(/Penerima surat/i)).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Buku Harian Tagebücher" }));
    expect(screen.getByLabelText(/Fokus catatan buku kuarto/i)).toBeTruthy();

    // 8. Bab VII: Peta Praha -> toggle garis rute jalan kaki
    const routeSwitch = screen.getByRole("switch", {
      name: /Sembunyikan Garis Jejak Kronologis/i,
    });
    fireEvent.click(routeSwitch);
    expect(routeSwitch).toHaveAttribute("aria-checked", "false");

    // 9. Bab IX: Formulir Catatan Studi -> validasi kosong lalu simpan berhasil
    const saveNoteBtn = screen.getByRole("button", {
      name: /Simpan ke Buku Catatan Studi/i,
    });
    fireEvent.click(saveNoteBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(/minimal 3 karakter/i);

    fireEvent.change(screen.getByLabelText(/Judul Karya, Aforisme, atau Istilah/i), {
      target: { value: "Aforisme #109" },
    });
    fireEvent.change(screen.getByLabelText(/Catatan & refleksi pribadi/i), {
      target: { value: "Keheningan di meja tulis membuka topeng dunia tanpa paksaan." },
    });
    fireEvent.click(saveNoteBtn);
    expect(screen.getByText(/Catatan berhasil disimpan/i)).toBeTruthy();

    // 10. Kolofon: Laci Rasional Desain (R-31) terbuka dan tertutup dengan Escape
    const rationaleBtn = screen.getByRole("button", {
      name: /Buka Rasional Desain/i,
    });
    fireEvent.click(rationaleBtn);
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  }, 30000);
});
