/**
 * Katalog Bibliografi Kritis & Peta Penyimpanan Manuskrip Asli Franz Kafka
 * Merangkum perjalanan fisik buku cetak dan arsip tulisan tangan dari 1912 hingga abad ke-21.
 */

export interface EditionRecord {
  id: string;
  eraGroup: "edisi-semasa-hidup" | "edisi-brod-anumerta" | "edisi-kritis-modern" | "biografi-rujukan";
  year: string;
  title: string;
  publisherOrInstitution: string;
  city: string;
  philologicalSignificance: string;
  archivalLocation: string;
}

export const EDITION_GROUP_LABELS: Record<EditionRecord["eraGroup"], string> = {
  "edisi-semasa-hidup": "Terbitan Semasa Hidup (1912 sampai 1924)",
  "edisi-brod-anumerta": "Edisi Anumerta Max Brod (1925 sampai 1958)",
  "edisi-kritis-modern": "Edisi Kritis & Faksimile (1982 sampai Kini)",
  "biografi-rujukan": "Biografi & Kajian Rujukan Utama",
};

export const ARCHIVAL_BIBLIOGRAPHY: EditionRecord[] = [
  {
    id: "bib-01-betrachtung",
    eraGroup: "edisi-semasa-hidup",
    year: "1912 (tercetak 1913)",
    title: "Betrachtung (18 Sketsa Prosa)",
    publisherOrInstitution: "Ernst Rowohlt Verlag",
    city: "Leipzig",
    philologicalSignificance:
      "Buku mandiri pertama Franz Kafka, dicetak hanya 800 eksemplar dengan huruf cetak besar atas permintaan pribadinya dan dedikasi 'Für M. B.' untuk Max Brod.",
    archivalLocation: "Koleksi langka Deutsches Literaturarchiv Marbach & perpustakaan nasional Eropa",
  },
  {
    id: "bib-02-heizer",
    eraGroup: "edisi-semasa-hidup",
    year: "1913",
    title: "Der Heizer: Ein Fragment (Seri Der jüngste Tag Jilid 3)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Leipzig",
    philologicalSignificance:
      "Bab pembuka Der Verschollene yang diterbitkan terpisah sebagai buklet bersampul hitam ekspresionis dalam seri bergengsi Der jüngste Tag.",
    archivalLocation: "Arsip penerbitan Kurt Wolff, Beinecke Library Yale & DLA Marbach",
  },
  {
    id: "bib-03-verwandlung",
    eraGroup: "edisi-semasa-hidup",
    year: "1915",
    title: "Die Verwandlung (Die weißen Blätter lalu Der jüngste Tag Jilid 22/23)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Leipzig",
    philologicalSignificance:
      "Karya paling terkenal yang diterbitkan semasa hidup Kafka; sampul edisi pertama karya Ottomar Starke mematuhi larangan Kafka untuk tidak menggambar serangga.",
    archivalLocation: "Koleksi edisi pertama Marbach & Bodleian Library Oxford",
  },
  {
    id: "bib-04-urteil",
    eraGroup: "edisi-semasa-hidup",
    year: "1913 / 1916",
    title: "Das Urteil: Eine Geschichte (Almanak Arkadia 1913, buklet mandiri 1916)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Leipzig",
    philologicalSignificance:
      "Didedikasikan pertama kali 'untuk Nona Felice B.' lalu pada edisi 1916 diperpendek menjadi 'untuk F.', menjadi karya yang paling dibanggakan Kafka sendiri.",
    archivalLocation: "Manuskrip asli di Bodleian Library, Universitas Oxford",
  },
  {
    id: "bib-05-strafkolonie",
    eraGroup: "edisi-semasa-hidup",
    year: "1919",
    title: "In der Strafkolonie (Cetakan terbatas Drugulin-Drucke)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Leipzig",
    philologicalSignificance:
      "Dicetak dengan kualitas tipografi mewah oleh percetakan W. Drugulin sebanyak 1.000 eksemplar setelah tertunda selama Perang Dunia I.",
    archivalLocation: "Edisi asli tersimpan di arsip Kurt Wolff & Museum Sastra Praha",
  },
  {
    id: "bib-06-landarzt",
    eraGroup: "edisi-semasa-hidup",
    year: "1919 (tercetak 1920)",
    title: "Ein Landarzt: Kleine Erzählungen (14 Cerita)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Munich dan Leipzig",
    philologicalSignificance:
      "Kumpulan cerpen terpenting semasa hidupnya (memuat Vor dem Gesetz, Eine kaiserliche Botschaft, Odradek, dan Ein Bericht für eine Akademie), didedikasikan 'Meinem Vater'.",
    archivalLocation: "Buku catatan Oktavhefte asal cerita di Bodleian Library Oxford",
  },
  {
    id: "bib-07-hungerkuenstler",
    eraGroup: "edisi-semasa-hidup",
    year: "1924",
    title: "Ein Hungerkünstler: Vier Geschichten",
    publisherOrInstitution: "Verlag Die Schmiede",
    city: "Berlin",
    philologicalSignificance:
      "Memuat Erstes Leid, Eine kleine Frau, Ein Hungerkünstler, dan Josefine, die Sängerin; Kafka mengoreksi cetak cobanya di ranjang kematian Kierling sebelum buku beredar beberapa pekan setelah wafatnya.",
    archivalLocation: "Cetak coba bertulisan tangan Kafka di arsip Marbach & Oxford",
  },
  {
    id: "bib-08-brod-process",
    eraGroup: "edisi-brod-anumerta",
    year: "1925",
    title: "Der Prozeß (Disunting dan diberi Kata Penutup oleh Max Brod)",
    publisherOrInstitution: "Verlag Die Schmiede",
    city: "Berlin",
    philologicalSignificance:
      "Penerbitan anumerta pertama yang melanggar wasiat pembakaran Kafka; Max Brod menyusun urutan sepuluh bab dan merapikan tanda baca serta ejaan Jerman baku.",
    archivalLocation: "Manuskrip asli dilelang 1988 dan kini disimpan di Deutsches Literaturarchiv Marbach",
  },
  {
    id: "bib-09-brod-schloss",
    eraGroup: "edisi-brod-anumerta",
    year: "1926",
    title: "Das Schloß (Disunting Max Brod)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Munich",
    philologicalSignificance:
      "Memperkenalkan novel terakhir Kafka tentang Juru Ukur K.; Brod menambahkan catatan lisan mengenai rencana akhir novel yang pernah diceritakan Kafka kepadanya.",
    archivalLocation: "Enam buku kuarto manuskrip asli di Bodleian Library, Universitas Oxford",
  },
  {
    id: "bib-10-brod-amerika",
    eraGroup: "edisi-brod-anumerta",
    year: "1927",
    title: "Amerika (Judul asli naskah: Der Verschollene)",
    publisherOrInstitution: "Kurt Wolff Verlag",
    city: "Munich",
    philologicalSignificance:
      "Max Brod mengganti judul asli Kafka menjadi 'Amerika' agar lebih akrab di mata pembaca; memuat tujuh bab panjang dan fragmen Teater Alam Oklahoma.",
    archivalLocation: "Manuskrip asli di Bodleian Library, Universitas Oxford",
  },
  {
    id: "bib-11-brod-mauer",
    eraGroup: "edisi-brod-anumerta",
    year: "1931",
    title: "Beim Bau der chinesischen Mauer (Disunting Max Brod & Hans Joachim Schoeps)",
    publisherOrInstitution: "Gustav Kiepenheuer Verlag",
    city: "Berlin",
    philologicalSignificance:
      "Untuk pertama kali menerbitkan Der Bau, Forschungen eines Hundes, Prometheus, Das Schweigen der Sirenen, Kleine Fabel, serta Aforisme Zürau.",
    archivalLocation: "Oktavhefte dan 109 lembar Zürau di Bodleian Library Oxford",
  },
  {
    id: "bib-12-schocken-fischer",
    eraGroup: "edisi-brod-anumerta",
    year: "1935 sampai 1958",
    title: "Gesammelte Schriften (Schocken) lalu Tagebücher & Briefe an Milena (S. Fischer)",
    publisherOrInstitution: "Schocken Verlag (Berlin/Praha/New York) & S. Fischer Verlag",
    city: "Berlin, Praha, New York, Frankfurt",
    philologicalSignificance:
      "Salman Schocken menerbitkan karya lengkap Kafka sebelum dilarang Nazi di Jerman, lalu memindahkan hak terbit ke New York dan bekerja sama dengan S. Fischer pasca-1945.",
    archivalLocation: "Arsip Schocken & S. Fischer Verlag, Frankfurt am Main",
  },
  {
    id: "bib-13-kka",
    eraGroup: "edisi-kritis-modern",
    year: "1982 sampai 2004",
    title: "Franz Kafka: Schriften, Tagebücher, Briefe. Kritische Ausgabe (KKA)",
    publisherOrInstitution: "S. Fischer Verlag (disunting Jürgen Born, Gerhard Neumann, Malcolm Pasley, Jost Schillemeit)",
    city: "Frankfurt am Main",
    philologicalSignificance:
      "Standar akademis internasional yang memulihkan ejaan asli Kafka (misalnya 'Der Process'), tanda baca asli tanpa koreksi Max Brod, serta jilid aparatus varian lengkap.",
    archivalLocation: "Berbasis pemeriksaan langsung manuskrip Bodleian Oxford dan Marbach",
  },
  {
    id: "bib-14-fka",
    eraGroup: "edisi-kritis-modern",
    year: "1995 sampai kini",
    title: "Franz Kafka-Ausgabe (FKA: Historisch-Kritische Ausgabe)",
    publisherOrInstitution: "Stroemfeld / Roter Stern Verlag (disunting Roland Reuß & Peter Staengle)",
    city: "Basel dan Frankfurt am Main",
    philologicalSignificance:
      "Menyajikan reproduksi foto faksimile tulisan tangan Kafka berdampingan dengan transkripsi diplomatik baris demi baris, termasuk bundel lepas Der Process dalam kotak arsip terpisah.",
    archivalLocation: "Institut für Textkritik, Heidelberg",
  },
  {
    id: "bib-15-nli-digital",
    eraGroup: "edisi-kritis-modern",
    year: "2019 sampai kini",
    title: "Koleksi Digital Terbuka Arsip Max Brod & Sketsa Gambar Franz Kafka",
    publisherOrInstitution: "National Library of Israel (NLI)",
    city: "Yerusalem",
    philologicalSignificance:
      "Menyusul putusan Mahkamah Agung Israel (2016), ribuan halaman catatan bahasa Ibrani, kartu pos, surat, dan puluhan gambar tinta autentik Kafka dibuka gratis secara daring.",
    archivalLocation: "Perpustakaan Nasional Israel, Yerusalem",
  },
  {
    id: "bib-16-stach",
    eraGroup: "biografi-rujukan",
    year: "2002, 2008, 2014",
    title: "Trilogi Biografi Franz Kafka (Die frühen Jahre / Die Jahre der Entscheidungen / Die Jahre der Erkenntnis)",
    publisherOrInstitution: "Reiner Stach (S. Fischer Verlag)",
    city: "Frankfurt am Main",
    philologicalSignificance:
      "Biografi modern paling komprehensif sepanjang lebih dari dua ribu halaman yang membongkar mitos romantis lama berdasarkan dokumen hukum, surat, dan arsip Praha terbaru.",
    archivalLocation: "Rujukan utama historiografi Kafka abad ke-21",
  },
  {
    id: "bib-17-wagenbach",
    eraGroup: "biografi-rujukan",
    year: "1958 / 1983",
    title: "Franz Kafka: Eine Biographie seiner Jugend & Bilder aus seinem Leben",
    publisherOrInstitution: "Klaus Wagenbach (Verlag Klaus Wagenbach)",
    city: "Berlin",
    philologicalSignificance:
      "Penelitian perintis yang pertama kali memetakan topografi Praha Kafka secara presisi, mengumpulkan foto-foto historis dan kesaksian rekan sekolah serta rekan kantor asuransi.",
    archivalLocation: "Dokumentasi visual dasar sejarah Praha Kafka",
  },
  {
    id: "bib-18-office-writings",
    eraGroup: "biografi-rujukan",
    year: "2009",
    title: "Franz Kafka: The Office Writings (Amtliche Schriften)",
    publisherOrInstitution: "Stanley Corngold, Jack Greenberg & Benno Wagner (Princeton University Press)",
    city: "Princeton dan Oxford",
    philologicalSignificance:
      "Menghimpun dan menganalisis laporan hukum, pencegahan kecelakaan industri, dan surat dinas Dr. Franz Kafka di lembaga asuransi Bohemia (1908 sampai 1922).",
    archivalLocation: "Berbasis arsip Národní archiv v Praze (Fond ÚPD)",
  },
];
