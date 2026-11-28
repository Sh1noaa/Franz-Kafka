/**
 * Registri Transparansi Keputusan Desain (Memenuhi Antislop R-31 & Purpose-Gate)
 * Ditampilkan secara terbuka pada Laci Rasional Desain di Kolofon agar setiap
 * keputusan warna, tipografi, tata letak, dan ilustrasi teruji tujuan fungsionalnya.
 */

export interface DesignDecisionRecord {
  id: string;
  ruleCode: string;
  domain: string;
  decisionTitle: string;
  oneLineReason: string;
  verificationNote: string;
}

export const DESIGN_DECISION_RECORDS: DesignDecisionRecord[] = [
  {
    id: "dec-color",
    ruleCode: "R-01 / R-25 / R-29",
    domain: "Palet Warna & Kontras",
    decisionTitle: "Merah Oksida Kekaisaran (#8B1A19), Gading Cetak (#F7F0E2), & Penanda Amber (#F29A2E)",
    oneLineReason:
      "Mereproduksi atmosfer poster filosofis referensi pilihan pengguna sekaligus menjaga rasio kontras teks utama 7.64:1 di atas ambang WCAG AAA.",
    verificationNote:
      "Diuji otomatis lewat wcag-contrast.ts pada kedua mode tema (Crimson dan Parchment).",
  },
  {
    id: "dec-halftone-single",
    ruleCode: "R-20 / R-22",
    domain: "Patung Dada Titik-Titik Eksklusif",
    decisionTitle: "Hanya 1 potret (Kafka 1923) diolah menjadi matriks titik halftone tanpa kotak latar",
    oneLineReason:
      "Menjadikan patung dada titik-titik sebagai identitas tunggal pembuka halaman sesuai permintaan pengguna, sedangkan empat visual lain dikurasi dalam bingkai arsip berbeda.",
    verificationNote:
      "Mesin flood-fill alpha di halftone-engine.ts memisahkan latar abu-abu studio agar siluet bahu dan kepala menyatu langsung ke warna dasar.",
  },
  {
    id: "dec-typography",
    ruleCode: "R-06",
    domain: "Tipografi Tiga Lapis",
    decisionTitle: "Plus Jakarta Sans untuk tajuk poster, Newsreader untuk naskah esai, IBM Plex Mono untuk kode arsip",
    oneLineReason:
      "Memadukan ketajaman tajuk poster modern dengan keterbacaan buku sastra cetak panjang serta membatasi huruf monospace khusus pada label nomor berkas.",
    verificationNote:
      "Tidak ada tajuk besar memakai huruf terminal monospace.",
  },
  {
    id: "dec-rhythm",
    ruleCode: "R-05 / R-14",
    domain: "Komposisi Sembilan Seksi Vertikal (RHYTHM 3)",
    decisionTitle: "Satu halaman gulir vertikal dengan sembilan anatomi tata letak yang berbeda total",
    oneLineReason:
      "Menghindari pola halaman AI generik dengan menyesuaikan bentuk tiap seksi terhadap isi naskah: jam sirkadian, meja berkas hukum, punggung katalog, rasi konsep, dan peta Praha.",
    verificationNote:
      "Tidak ada barisan kartu fitur identik atau tiga kolom harga tiruan.",
  },
  {
    id: "dec-icons",
    ruleCode: "R-04",
    domain: "Glif Vektor Geometris Khusus",
    decisionTitle: "Menggambar sendiri glif mata pena, gerbang hukum, kunci kanzlei, menara Praha, dan kaca pembesar",
    oneLineReason:
      "Mengganti ikon perpustakaan generik bertipe garis tipis membulat dengan simbol arsitektural yang berasal langsung dari metafora teks Kafka.",
    verificationNote:
      "Seluruh ikon dekoratif diberi aria-hidden='true' dan kontrol ikon murni diberi aria-label jelas.",
  },
  {
    id: "dec-copy-integrity",
    ruleCode: "R-02 / R-16 / R-17 / R-36",
    domain: "Kejujuran Historis & Larangan Tanda Em Dash",
    decisionTitle: "Seluruh angka, surat, alamat Praha, dan 109 aforisme berasal dari sumber primer tanpa em dash",
    oneLineReason:
      "Menjaga kredibilitas akademis monografi sastra dengan menghapus klaim karangan, kata kunci pemasaran AI, serta karakter tanda pisah panjang di seluruh kode sumber.",
    verificationNote:
      "Diuji otomatis oleh rangkaian tes integritas teks pada seluruh berkas src/.",
  },
  {
    id: "dec-theme-and-motion",
    ruleCode: "R-19 / R-21 / R-34 / R-39",
    domain: "Dwitema Penuh & Kendali Gerak",
    decisionTitle: "Pengalih tema Merah Oksida dan Kertas Perkamen Praha beserta penghormatan prefers-reduced-motion",
    oneLineReason:
      "Memberikan kenyamanan baca panjang pada kertas terang di samping mode poster merah dramatis tanpa mengorbankan aksesibilitas papan ketik maupun sensitivitas gerak.",
    verificationNote:
      "Setiap modal mendukung tombol Escape, jebakan fokus, dan indikator fokus terlihat.",
  },
];
