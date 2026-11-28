/**
 * Arsip Resepsi Sezaman & Kritik Sastra Historis (1913 sampai 1944)
 * Menggantikan testimoni fiktif (R-18 & C-5) dengan catatan kritik nyata yang
 * terverifikasi sumber, tahun terbit, dan media cetaknya.
 */

export interface HistoricalReceptionRecord {
  id: string;
  year: string;
  criticName: string;
  criticRole: string;
  publicationVenue: string;
  workReviewed: string;
  verifiedSummaryIndonesian: string;
  historicalSignificance: string;
}

export const HISTORICAL_RECEPTION_RECORDS: HistoricalReceptionRecord[] = [
  {
    id: "rec-01-tucholsky-1913",
    year: "27 Januari 1913",
    criticName: "Kurt Tucholsky",
    criticRole: "Jurnalis satiris dan kritikus sastra terkemuka Berlin",
    publicationVenue: "Prager Tagblatt (ulasan buku pertama Betrachtung)",
    workReviewed: "Betrachtung (1912)",
    verifiedSummaryIndonesian:
      "Tucholsky memuji kejernihan prosa Kafka yang melampaui sekadar tiruan Robert Walser dan menangkap kepekaan luar biasa seorang penulis muda yang mengamati gerakan kecil kehidupan dengan presisi kaca pembesar.",
    historicalSignificance:
      "Salah satu pengakuan kritis pertama dari jurnalis besar Berlin saat Kafka hampir belum dikenal di luar lingkaran Praha.",
  },
  {
    id: "rec-02-musil-1914",
    year: "Agustus 1914",
    criticName: "Robert Musil",
    criticRole: "Novelis Austria (kelak pengarang Der Mann ohne Eigenschaften)",
    publicationVenue: "Die Neue Rundschau (Berlin)",
    workReviewed: "Betrachtung & Der Heizer",
    verifiedSummaryIndonesian:
      "Musil mencatat kualitas melankolis yang tenang dan disiplin kalimat luar biasa dalam sketsa awal Kafka, bahkan segera meminta Kafka mengirimkan naskah untuk majalah bergengsi Die Neue Rundschau.",
    historicalSignificance:
      "Pengakuan sejawat dari salah satu novelis modernis terbesar berbahasa Jerman; delapan tahun kemudian Die Neue Rundschau menerbitkan Ein Hungerkünstler (1922).",
  },
  {
    id: "rec-03-hesse-1920",
    year: "1920 dan 1925",
    criticName: "Hermann Hesse",
    criticRole: "Novelis Jerman-Swiss (peraih Nobel Sastra 1946)",
    publicationVenue: "Ulasan literatur di Vivos Voco & Berliner Tageblatt",
    workReviewed: "In der Strafkolonie, Ein Landarzt & Der Process",
    verifiedSummaryIndonesian:
      "Hesse menyebut Kafka sebagai 'raja rahasia prosa Jerman' yang bahasanya mengalir sebening kristal tanpa pretensi, serta memperingatkan pembaca agar tidak memaksakan kunci alegori sempit pada mimpi-mimpinya.",
    historicalSignificance:
      "Membantu menjaga nama Kafka tetap hidup di kalangan pembaca sastra Jerman sebelum kebangkitan global pasca-1945.",
  },
  {
    id: "rec-04-jesenska-1924",
    year: "6 Juni 1924",
    criticName: "Milena Jesenská",
    criticRole: "Jurnalis Ceko dan sahabat terdekat Kafka",
    publicationVenue: "Harian Národní listy, Praha (tiga hari setelah wafat Kafka)",
    workReviewed: "Obituari Franz Kafka",
    verifiedSummaryIndonesian:
      "Milena menulis bahwa hanya sedikit orang mengenalnya karena ia hidup menyendiri, seorang yang pemalu, lembut, dan cerdas, tetapi buku-bukunya kejam dan menyakitkan karena ia melihat dunia penuh iblis tak terlihat dengan kejujuran terlalu telanjang untuk mampu bertahan hidup.",
    historicalSignificance:
      "Obituari paling terkenal dan paling tajam dalam sejarah biografi Kafka, diterjemahkan ke berbagai bahasa sejak pertama terbit.",
  },
  {
    id: "rec-05-tucholsky-1926",
    year: "9 Maret 1926",
    criticName: "Kurt Tucholsky (dengan nama pena Peter Panter)",
    criticRole: "Kritikus Die Weltbühne, Berlin",
    publicationVenue: "Die Weltbühne (ulasan edisi pertama Der Prozeß)",
    workReviewed: "Der Process (1925)",
    verifiedSummaryIndonesian:
      "Mengulas penerbitan anumerta Der Process, Tucholsky mengakui dirinya tercekam oleh kengerian ruang pengadilan yang terasa sepenuhnya nyata tanpa pernah menyebutkan satu pun kejahatan konkret Josef K.",
    historicalSignificance:
      "Menandai momen ketika publik sastra Republik Weimar mulai menyadari bahwa pegawai asuransi Praha yang baru wafat itu telah meninggalkan mahakarya besar.",
  },
  {
    id: "rec-06-mann-1940",
    year: "1940",
    criticName: "Thomas Mann",
    criticRole: "Novelis Jerman di pengasingan (peraih Nobel Sastra 1929)",
    publicationVenue: "Kata Pengantar edisi Amerika The Castle (Alfred A. Knopf, New York)",
    workReviewed: "Das Schloss (The Castle)",
    verifiedSummaryIndonesian:
      "Thomas Mann menyebut Kafka sebagai 'seorang humoris religius' yang menggabungkan kesungguhan pencarian rahmat dengan ketelitian realistis dan komedi dingin yang tak ada bandingannya.",
    historicalSignificance:
      "Dukungan Thomas Mann membuka pintu penerimaan luas karya Kafka di Amerika Serikat dan dunia berbahasa Inggris pada 1940-an.",
  },
  {
    id: "rec-07-benjamin-1934",
    year: "Desember 1934",
    criticName: "Walter Benjamin",
    criticRole: "Filsuf dan kritikus budaya Jerman di pengasingan Paris",
    publicationVenue: "Jüdische Rundschau (Berlin, peringatan 10 tahun wafat Kafka)",
    workReviewed: "Keseluruhan korpus Kafka",
    verifiedSummaryIndonesian:
      "Benjamin membongkar baik pembacaan psikoanalitik dangkal maupun teologi optimistis, lalu menyingkap dunia Kafka sebagai panggung gestur tubuh, hukum yang dilupakan, dan makhluk-makhluk peralihan seperti Odradek.",
    historicalSignificance:
      "Meletakkan fondasi filsafat kritis atas Kafka yang terus menjadi rujukan hingga abad ke-21.",
  },
  {
    id: "rec-08-audens-1941",
    year: "1941",
    criticName: "W. H. Auden",
    criticRole: "Penyair Inggris-Amerika",
    publicationVenue: "Esai The Wandering Jew di The New Republic (New York)",
    workReviewed: "Trilogi Novel & Parabel Kafka",
    verifiedSummaryIndonesian:
      "Auden menyatakan bahwa jika kita harus menunjuk satu penulis yang hubungannya dengan abad ke-20 paling dekat seperti Dante dengan abad ke-14 atau Shakespeare dengan abad ke-16, nama pertama yang terlintas adalah Franz Kafka.",
    historicalSignificance:
      "Mengukuhkan kedudukan kanonik Franz Kafka sebagai pengarang penentu wajah zaman modern.",
  },
];
