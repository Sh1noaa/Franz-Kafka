# DESIGN.md: Arsip Monografi Filosofis Franz Kafka (1883 sampai 1924)

## Design Read
Reading this as: Literary & philosophical monograph archive for readers of existential philosophy and modern literature, in an Imperial Crimson & Prague Archival Press editorial language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Identitas & Arah Visual
Proyek ini merekonstruksi estetika poster editorial filosofis berlatar merah tua (*Imperial Crimson*) dari referensi visual pengguna menjadi satu halaman monografi vertikal mendalam mengenai Franz Kafka. Fokus utama pahlawan halaman (*hero*) adalah patung potret dada Franz Kafka (potret tahun 1923) yang diolah secara khusus menggunakan matriks titik *halftone* dan *stipple* tanpa latar kotak foto, dikelilingi tipografi editorial berkerapatan presisi serta penanda indeks persegi jingga-amber. Empat potret dan lukisan Kafka lainnya divariasikan ke dalam perlakuan kuratorial berbeda tanpa mengulang efek titik *halftone*.

## Tiga Dial Liveliness (Antislop Part 3)
- **ENERGY: 3 (Bold Editorial)**: Pembuka layar penuh merah oksida tua dengan kontras gading tajam, skala tipografi poster sastra Eropa Tengah, dan siluet titik-titik patung dada Kafka sebagai pusat gravitasi tunggal.
- **RHYTHM: 3 (Asymmetric & Varied Compositions)**: Sembilan seksi vertikal ke bawah menggunakan tata letak yang berbeda secara struktural di setiap seksi (poster terpusat, diptych asimetris 5:7 dengan jam sirkadian, meja berkas hukum Kekaisaran Austro-Hungaria, punggung buku katalog vertikal + pembaca naskah dwibahasa, rasi konsep filosofis interaktif, salon malam chiaroscuro + lemari 109 aforisme, jendela triptych Praha + peta kartografi vektor, rel kronologi dekade + sidang wasiat Max Brod, serta meja glosarium Jerman dan buku catatan studi pembaca).
- **MOTION: 2 (Purposeful Transitions & Interactive Inspection)**: Transisi halus saat inspeksi kaca pembesar (*loupe*) pada titik *halftone*, pergeseran pencahayaan lampu meja malam, serta pembukaan laci berkas. Seluruh gerak menghormati `prefers-reduced-motion: reduce` dan menyediakan kontrol jeda eksplisit.

## Palet Warna Inti (Maksimal 3 Warna Inti + 1 Aksen, R-29 & R-25 WCAG AA)
1. **Mode Utama: Imperial Crimson Editorial (`data-theme="crimson"`)**
   - `--bg-primary`: `#8B1A19` (Merah Oksida Kekaisaran; selaras langsung dengan referensi visual gambar ke-5)
   - `--bg-surface`: `#6E1313` (Merah Marun Arsip Dalam)
   - `--bg-recessed`: `#510C0C` (Ruang Naskah Malam)
   - `--text-primary`: `#F7F0E2` (Gading Kertas Cetak; rasio kontras terhadap `#8B1A19` adalah 7.64:1, lulus WCAG AAA)
   - `--text-secondary`: `#EADBC3` (Vellum Hangat; rasio kontras terhadap `#8B1A19` adalah 6.21:1, lulus WCAG AA)
   - `--text-muted`: `#DFC9AA` (Pasir Perkamen; rasio kontras terhadap `#8B1A19` adalah 5.08:1, lulus WCAG AA untuk teks normal)
   - `--accent-signal`: `#F29A2E` (Amber Penanda Arsip; dipakai hemat khusus pada kotak penanda koordinat mikro dan indikator aktif)

2. **Mode Kedua: Kertas Arsip Praha (`data-theme="parchment"`, memenuhi R-21 & R-34)**
   - `--bg-primary`: `#F5EFE4` (Kertas Katun Praha)
   - `--bg-surface`: `#EAE0CE` (Kartu Berkas Manila)
   - `--bg-recessed`: `#DDD0B8` (Punggung Katalog)
   - `--text-primary`: `#1E1110` (Tinta Besi-empedu; rasio kontras 15.8:1, lulus WCAG AAA)
   - `--text-secondary`: `#452927` (Umber Sepia; rasio kontras 9.7:1, lulus WCAG AAA)
   - `--text-muted`: `#633B38` (Tinta Marun Redup; rasio kontras 6.6:1, lulus WCAG AA)
   - `--accent-signal`: `#8B1A19` (Stempel Merah Kekaisaran; rasio kontras 7.7:1, lulus WCAG AAA)

## Alasan Satu Baris untuk Setiap Keputusan Desain Utama (R-31 & Purpose-Gate)
- **Mengapa warna merah oksida `#8B1A19` dan gading `#F7F0E2` (R-01)**: Merealisasikan secara presisi arah referensi poster filosofis pilihan pengguna sekaligus memantulkan sampul kain merah edisi klasik Eropa Tengah dengan kontras keterbacaan di atas 7.6:1.
- **Mengapa kombinasi huruf Plus Jakarta Sans, Newsreader, dan IBM Plex Mono (R-06)**: Plus Jakarta Sans mereproduksi ketegasan tajuk poster neo-grotesk referensi, Newsreader menjamin kenyamanan baca esai sastra panjang ala terbitan Kurt Wolff Verlag, dan IBM Plex Mono dibatasi khusus untuk nomor katalog arsip kecil.
- **Mengapa tekstur kertas mikro sangat tipis tanpa kisi kotak atau pola titik latar (R-07)**: Memberi kehangatan fisik kertas cetak monografi tanpa mengganggu keterbacaan atau berbenturan dengan titik *halftone* potret utama.
- **Mengapa sudut tajam `0px` dan `2px` pada bingkai serta tombol (R-11)**: Menjaga karakter potongan kertas cetak, kartu arsip birokrasi Praha, dan bingkai tombol persegi panjang tipis seperti pada navigasi kanan atas gambar referensi.
- **Mengapa tidak memakai ikon perpustakaan generik dan menggantinya dengan glif geometris khusus (R-04)**: Setiap simbol vektor (mata pena, gerbang hukum, kunci kanzlei, jam saku, menara Praha, stempel berkas) digambar khusus agar terikat langsung pada motif naskah Kafka.
- **Mengapa hanya 1 foto memakai efek titik *halftone* sementara 4 foto lain memakai bingkai kuratorial berbeda (R-20 & instruksi eksplisit)**: Memenuhi permintaan eksplisit pengguna agar efek titik-titik menjadi ciri ikonik eksklusif potret pahlawan halaman, sedangkan empat gambar lain tampil sebagai pelat museum diptych, kartu berkas Dr. Juris 1906, bingkai chiaroscuro malam, dan triptych jendela Praha.
- **Mengapa setiap seksi memiliki tata letak berbeda ke bawah dalam satu halaman tunggal (R-05)**: Mencegah kejenuhan ritme kartu seragam dan menyesuaikan bentuk antarmuka dengan sifat materi di tiap bab (kronologi jam kerja, naskah dwibahasa, jaringan konsep, aforisme bernomor, dan peta kota).
- **Mengapa disediakan pengalih tema Crimson dan Parchment yang keduanya terverifikasi penuh (R-21 & R-34)**: Memberi kebebasan pembaca menikmati atmosfer poster merah dramatis maupun kenyamanan kertas terang untuk pembacaan naskah panjang.
- **Mengapa seluruh tanda pisah em dash dilarang mutlak (R-02)**: Mematuhi gerbang keras antislop R-02 agar seluruh kalimat Bahasa Indonesia dan kutipan tampil alami menggunakan titik dua, koma, titik koma, atau tanda kurung.
