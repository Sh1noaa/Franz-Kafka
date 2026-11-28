/**
 * Katalog 12 Sketsa Gambar Tinta & Pensil Historis Franz Kafka (Die Zeichnungen)
 * Merujuk pada edisi lengkap Andreas Kilcher & Pavel Schmidt (C. H. Beck, 2021)
 * serta koleksi terbuka National Library of Israel (Yerusalem) dan Bodleian Library.
 */

export interface KafkaDrawingCatalogItem {
  id: string;
  catalogNumber: string;
  titleIndonesian: string;
  germanArchivalTitle: string;
  estimatedPeriod: string;
  medium: string;
  archivalRepository: string;
  visualDescription: string;
  connectionToWriting: string;
  symbolicVectorKind:
    | "thinker-desk"
    | "runners"
    | "three-hats"
    | "fencer"
    | "rider"
    | "bowing-figure";
}

export const KAFKA_DRAWINGS_CATALOG: KafkaDrawingCatalogItem[] = [
  {
    id: "drw-01-denker",
    catalogNumber: "SKT-01",
    titleIndonesian: "Sosok Membungkuk di Meja (Der Denker)",
    germanArchivalTitle: "Figur an einem Tisch (Der Denker)",
    estimatedPeriod: "Sekitar 1901 sampai 1907",
    medium: "Tinta hitam di atas kertas buku catatan",
    archivalRepository: "National Library of Israel (Arsip Max Brod)",
    visualDescription:
      "Satu figur kurus bertubuh memanjang duduk terhuyung ke depan di atas kursi tipis, kepala tertopang satu lengan di atas meja kecil yang miring; seluruh ruang latar dibiarkan kosong mutlak.",
    connectionToWriting:
      "Mencerminkan postur kelelahan tubuh di meja tulis sekaligus punggung membungkuk yang kelak disebut Walter Benjamin sebagai gestur utama tokoh-tokoh Kafka.",
    symbolicVectorKind: "thinker-desk",
  },
  {
    id: "drw-02-laeufer",
    catalogNumber: "SKT-02",
    titleIndonesian: "Para Pelari dalam Goresan Tunggal",
    germanArchivalTitle: "Läufer in Bewegung",
    estimatedPeriod: "Sekitar 1903 sampai 1906",
    medium: "Tinta hitam pekat, tarikan pena cepat",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Dua sosok siluet ramping melesat condong ke depan dengan kaki panjang menyilang tajam seperti garis kaligrafi Jepang, memancarkan gerak tergesa tanpa tujuan jelas.",
    connectionToWriting:
      "Seirama dengan sketsa prosa awal dalam Betrachtung seperti Die Vorüberlaufenden (Mereka yang Berlari Melintas) di jalanan malam Praha.",
    symbolicVectorKind: "runners",
  },
  {
    id: "drw-03-drei-huete",
    catalogNumber: "SKT-03",
    titleIndonesian: "Tiga Tokoh Bertopi Melingkar di Jalan",
    germanArchivalTitle: "Drei Männer mit Hüten",
    estimatedPeriod: "Sekitar 1905 sampai 1907",
    medium: "Tinta hitam dan pensil tipis",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Tiga laki-laki berjas gelap bertopi bundar berdiri berdekatan dengan kepala saling menunduk seperti sedang merundingkan urusan rahasia atau mengawasi seseorang.",
    connectionToWriting:
      "Membayangi kelompok-kelompok pengawas dan penyewa kamar berjenggot yang berbaris serempak dalam Die Verwandlung dan Der Process.",
    symbolicVectorKind: "three-hats",
  },
  {
    id: "drw-04-fechter",
    catalogNumber: "SKT-04",
    titleIndonesian: "Pemain Anggar yang Mencondongkan Tubuh",
    germanArchivalTitle: "Fechter",
    estimatedPeriod: "Sekitar 1901 sampai 1904",
    medium: "Tinta hitam di kertas sketsa",
    archivalRepository: "Bodleian Library, Universitas Oxford",
    visualDescription:
      "Satu garis melengkung dramatis membentuk tubuh seorang pemain anggar yang menjulurkan pedang tipisnya ke ruang kosong tanpa lawan yang terlihat.",
    connectionToWriting:
      "Alegori visual bagi judul prosa panjang pertamanya, Beschreibung eines Kampfes (Deskripsi Sebuah Perjuangan), di mana lawan sering kali adalah ruang hampa atau diri sendiri.",
    symbolicVectorKind: "fencer",
  },
  {
    id: "drw-05-reiter",
    catalogNumber: "SKT-05",
    titleIndonesian: "Penunggang Kuda yang Hampir Terlempar",
    germanArchivalTitle: "Reiter auf galoppierendem Pferd",
    estimatedPeriod: "Sekitar 1904 sampai 1907",
    medium: "Tinta hitam di lembar lepas",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Sosok kecil berpegangan tegang di leher kuda yang melompat liar melampaui batas horizontal lembar kertas, nyaris tak sanggup mengendalikan arah tunggangannya.",
    connectionToWriting:
      "Mendahului prosa singkat Wunsch, Indianer zu werden (Keinginan Menjadi Orang Indian) dalam Betrachtung serta kuda-kuda tak terkendali dalam Ein Landarzt.",
    symbolicVectorKind: "rider",
  },
  {
    id: "drw-06-verbeugung",
    catalogNumber: "SKT-06",
    titleIndonesian: "Figur yang Membungkuk Hormat secara Berlebihan",
    germanArchivalTitle: "Sich tief verbeugende Gestalt",
    estimatedPeriod: "Sekitar 1902 sampai 1906",
    medium: "Tinta hitam di atas kertas surat",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Tubuh ramping melengkung hampir sembilan puluh derajat dengan topi di tangan dalam sikap hormat yang begitu ekstrem hingga tampak seperti parodi tata krama birokrasi.",
    connectionToWriting:
      "Menampilkan ketajaman satir sosial Kafka terhadap kerendahan hati palsu di hadapan hierarki kekaisaran Austro-Hungaria.",
    symbolicVectorKind: "bowing-figure",
  },
  {
    id: "drw-07-promenade",
    catalogNumber: "SKT-07",
    titleIndonesian: "Pejalan Kaki Berjas Panjang di Tepi Sungai",
    germanArchivalTitle: "Spaziergänger im Mantel",
    estimatedPeriod: "Sekitar 1903 sampai 1907",
    medium: "Pensil grafit di buku sketsa mahasiswa",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Siluet tinggi kurus melangkah sendirian dengan jas panjang berkibar oleh angin, menggambarkan rasa keterpisahan dari kota di sekelilingnya.",
    connectionToWriting:
      "Menggemakan kebiasaan jalan kaki petang Kafka di tepi Sungai Vltava dan bukit Letná sepulang kerja.",
    symbolicVectorKind: "runners",
  },
  {
    id: "drw-08-maschine-hukum",
    catalogNumber: "SKT-08",
    titleIndonesian: "Sketsa Mekanisme & Garis Batas Ruang",
    germanArchivalTitle: "Zeichnungen im Reisetagebuch und Briefen",
    estimatedPeriod: "1909 sampai 1914",
    medium: "Tinta hitam di margin surat kepada Max Brod dan Felice Bauer",
    archivalRepository: "Bodleian Library Oxford & arsip surat S. Fischer",
    visualDescription:
      "Diagram kecil rancangan alat, denah ruangan apartemen, serta siluet garis geometris tajam yang sering diselipkan Kafka di sela paragraf surat pribadinya.",
    connectionToWriting:
      "Sejalan dengan kebiasaan teknisnya menyertakan diagram mesin serut kayu pada laporan keselamatan kerja AUVA 1909 dan sketsa mesin dalam In der Strafkolonie.",
    symbolicVectorKind: "thinker-desk",
  },
  {
    id: "drw-09-duet-gerak",
    catalogNumber: "SKT-09",
    titleIndonesian: "Dua Sosok Saling Berbisik di Bawah Bayangan",
    germanArchivalTitle: "Zwei Figuren im Gespräch",
    estimatedPeriod: "Sekitar 1904 sampai 1906",
    medium: "Tinta hitam dengan arsiran minimal",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Dua figur ramping saling condong seolah menyusun rahasia yang tak boleh didengar ruang sekitarnya; wajah mereka hanya ditandai beberapa titik dan garis lengkung.",
    connectionToWriting:
      "Cikal bakal pasangan ganda yang mendominasi imajinasi visual Kafka dari penjaga Der Process hingga Artur dan Jeremias dalam Das Schloss.",
    symbolicVectorKind: "three-hats",
  },
  {
    id: "drw-10-keseimbangan",
    catalogNumber: "SKT-10",
    titleIndonesian: "Sosok Berdiri di Atas Garis Tipis",
    germanArchivalTitle: "Balancierende Figur",
    estimatedPeriod: "Sekitar 1902 sampai 1905",
    medium: "Tinta hitam pekat",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Figur kecil dengan kedua lengan terentang menjaga keseimbangan di atas seutas garis tipis melayang di tengah kertas kosong.",
    connectionToWriting:
      "Membayangi Aforisme Zürau #1 tentang jalan sejati yang terbentang di atas seutas tali bukan tinggi di udara melainkan tepat di atas tanah agar orang lebih mudah tersandung.",
    symbolicVectorKind: "fencer",
  },
  {
    id: "drw-11-wajah-profil",
    catalogNumber: "SKT-11",
    titleIndonesian: "Deretan Profil Karikatur dalam Buku Kuliah Hukum",
    germanArchivalTitle: "Karikaturen und Gesichtsprofile",
    estimatedPeriod: "1901 sampai 1906",
    medium: "Pensil dan tinta di pinggir catatan kuliah hukum",
    archivalRepository: "National Library of Israel, Yerusalem",
    visualDescription:
      "Wajah-wajah bertopi, hidung panjang, dan ekspresi tercengang yang digambar cepat di sela kuliah hukum perdata dan hukum Romawi di Universitas Karl-Ferdinand.",
    connectionToWriting:
      "Membuktikan ketajaman mata karikaturis dan humor visual Kafka jauh sebelum ia menerbitkan buku pertamanya.",
    symbolicVectorKind: "bowing-figure",
  },
  {
    id: "drw-12-penghapusan",
    catalogNumber: "SKT-12",
    titleIndonesian: "Surat Pengakuan kepada Felice: 'Dahulu Aku Penggambar Hebat'",
    germanArchivalTitle: "Brief an Felice über das Zeichnen (11 Februari 1913)",
    estimatedPeriod: "Februari 1913",
    medium: "Catatan refleksi tentang karya gambarnya sendiri",
    archivalRepository: "Briefe an Felice (S. Fischer Verlag)",
    visualDescription:
      "Dalam surat 11 Februari 1913 kepada Felice Bauer, Kafka mengenang masa kuliah ketika menggambar memberinya kepuasan batin jauh lebih besar daripada hal lain, sebelum ia menyerahkannya kepada Max Brod yang menyelamatkan ratusan lembar sketsa itu dari tempat sampah.",
    connectionToWriting:
      "Sketsa minimalis Kafka membuktikan bahwa cara berpikirnya selalu visual, linear, dan hemat garis, persis seperti arsitektur kalimat prosanya.",
    symbolicVectorKind: "rider",
  },
];
