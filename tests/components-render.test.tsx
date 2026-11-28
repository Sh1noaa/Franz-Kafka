import React from "react";
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { DataStateBoundary } from "@/components/ui/DataStateBoundary";
import { ReaderStudyNotebook } from "@/components/sections/lexicon/ReaderStudyNotebook";
import { MaxBrodTestamentTribunal } from "@/components/sections/chronology/MaxBrodTestamentTribunal";
import { ParableGateExplorer } from "@/components/sections/works/ParableGateExplorer";
import { EditorialHeader } from "@/components/layout/EditorialHeader";
import { EditorialColophon } from "@/components/layout/EditorialColophon";
import type { NotebookApi } from "@/hooks/useNotebook";
import type { StudyNoteItem } from "@/types/archive";

function createMockNotebook(): NotebookApi {
  const state: { savedIds: string[]; notes: StudyNoteItem[] } = {
    savedIds: [],
    notes: [],
  };
  return {
    get savedIds() {
      return state.savedIds;
    },
    get notes() {
      return state.notes;
    },
    hydrated: true,
    toggleSaved: (id: string) => {
      if (state.savedIds.includes(id)) {
        state.savedIds = state.savedIds.filter((x) => x !== id);
      } else {
        state.savedIds = [...state.savedIds, id];
      }
    },
    addNote: (draft) => {
      state.notes = [
        {
          ...draft,
          id: `n-${state.notes.length + 1}`,
          createdAtIso: "2026-01-01T00:00:00.000Z",
        },
        ...state.notes,
      ];
    },
    removeNote: (noteId) => {
      state.notes = state.notes.filter((n) => n.id !== noteId);
    },
    isSaved: (id) => state.savedIds.includes(id),
  };
}

describe("Pengujian Komponen Interaktif UI & Aksesibilitas", () => {
  afterEach(() => {
    cleanup();
  });

  it("DataStateBoundary menampilkan kondisi Loading, Error, Empty, dan Data secara lengkap (R-27)", () => {
    const { rerender } = render(
      <DataStateBoundary
        status="loading"
        isEmpty={false}
        loadingLabel="Memuat arsip uji"
        emptyTitle="Kosong"
        emptyDescription="Deskripsi kosong"
      >
        <div>Konten Utama</div>
      </DataStateBoundary>
    );
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");

    rerender(
      <DataStateBoundary
        status="error"
        isEmpty={false}
        loadingLabel="Memuat"
        emptyTitle="Kosong"
        emptyDescription="Deskripsi kosong"
        errorMessage="Gagal membaca berkas"
        onRetryError={() => {}}
      >
        <div>Konten Utama</div>
      </DataStateBoundary>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Gagal membaca berkas");

    rerender(
      <DataStateBoundary
        status="idle"
        isEmpty={true}
        loadingLabel="Memuat"
        emptyTitle="Katalog Tidak Ditemukan"
        emptyDescription="Coba pulihkan filter."
        onResetFilter={() => {}}
      >
        <div>Konten Utama</div>
      </DataStateBoundary>
    );
    expect(screen.getByText("Katalog Tidak Ditemukan")).toBeTruthy();

    rerender(
      <DataStateBoundary
        status="idle"
        isEmpty={false}
        loadingLabel="Memuat"
        emptyTitle="Kosong"
        emptyDescription="Deskripsi"
      >
        <div>Konten Utama</div>
      </DataStateBoundary>
    );
    expect(screen.getByText("Konten Utama")).toBeTruthy();
  });

  it("ReaderStudyNotebook memvalidasi masukan kosong lalu menyimpan catatan baru dengan umpan balik", () => {
    const mockApi = createMockNotebook();
    render(<ReaderStudyNotebook notebook={mockApi} />);

    const submitBtn = screen.getByRole("button", {
      name: /Simpan ke Buku Catatan Studi/i,
    });
    fireEvent.click(submitBtn);
    expect(screen.getByRole("alert")).toHaveTextContent(/minimal 3 karakter/i);

    fireEvent.change(screen.getByLabelText(/Judul Karya/i), {
      target: { value: "Der Process Bab I" },
    });
    fireEvent.change(screen.getByLabelText(/Catatan & refleksi pribadi/i), {
      target: { value: "Penangkapan pagi hari memperlihatkan absurditas dakwaan." },
    });
    fireEvent.click(submitBtn);

    expect(mockApi.notes.length).toBe(1);
    expect(screen.getByText(/Catatan berhasil disimpan/i)).toBeTruthy();
  });

  it("MaxBrodTestamentTribunal berpindah antar tiga bukti dokumenter dan menerima pilihan posisi pembaca", () => {
    render(<MaxBrodTestamentTribunal />);
    const buktiB = screen.getByRole("tab", { name: /BUKTI B/i });
    fireEvent.click(buktiB);
    expect(screen.getAllByText(/Das Urteil/i).length).toBeGreaterThanOrEqual(1);

    const stanceBrod = screen.getByRole("button", { name: /Posisi Max Brod/i });
    fireEvent.click(stanceBrod);
    expect(screen.getByText(/pembangkangan persahabatan Brod/i)).toBeTruthy();
  });

  it("ParableGateExplorer membuka tahap berikutnya setelah pembaca memilih tafsir", () => {
    render(<ParableGateExplorer />);
    const nextBtn = screen.getByRole("button", { name: /Pilih tafsir untuk melanjutkan/i });
    expect(nextBtn).toBeDisabled();

    const firstChoice = screen.getByRole("button", {
      name: /Karena ia merindukan izin sah/i,
    });
    fireEvent.click(firstChoice);

    const enabledNext = screen.getByRole("button", { name: /Lanjut ke ambang berikutnya/i });
    expect(enabledNext).not.toBeDisabled();
    fireEvent.click(enabledNext);
    expect(screen.getByText(/Tahun-Tahun Penyogokan/i)).toBeTruthy();
  });

  it("EditorialHeader dan EditorialColophon membuka laci rasional desain (R-31)", () => {
    let themeSwitched = false;
    render(
      <>
        <EditorialHeader
          theme="crimson"
          onToggleTheme={() => {
            themeSwitched = true;
          }}
          onOpenSearchModal={() => {}}
          onOpenMobileMenu={() => {}}
          savedCount={2}
        />
        <EditorialColophon />
      </>
    );

    const themeBtn = screen.getByRole("button", { name: /Beralih ke tema Kertas Perkamen/i });
    fireEvent.click(themeBtn);
    expect(themeSwitched).toBe(true);

    const rationaleBtn = screen.getByRole("button", { name: /Buka Rasional Desain/i });
    fireEvent.click(rationaleBtn);
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});
