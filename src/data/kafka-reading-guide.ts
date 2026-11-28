/**
 * Empat Jalur Kurikulum Pembacaan Franz Kafka & 12 Studi Kasus Diagnostik "Kafkaesque"
 * Membantu pembaca memilih urutan membaca yang terarah sekaligus membedakan konsep
 * Kafkaesque sejati dari sekadar kekacauan atau kesuraman biasa.
 */

export interface ReadingPathStep {
  stepOrder: number;
  workTitle: string;
  targetAnchor: string;
  estimatedReading: string;
  focusQuestion: string;
  whyThisOrder: string;
}

export interface CuratedReadingPath {
  id: string;
  code: string;
  audienceTitle: string;
  subtitle: string;
  totalDurationLabel: string;
  openingGuidance: string;
  steps: ReadingPathStep[];
}

export interface DiagnosticCase {
  id: string;
  caseCode: string;
  scenarioTitle: string;
  scenarioDescription: string;
  isTrulyKafkaesque: boolean;
  verdictLabel: string;
  analyticalBreakdown: string;
  kafkaTextParallel: string;
}

export const CURATED_READING_PATHS: CuratedReadingPath[] = [
  {
    id: "path-pemula",
    code: "JALUR-01",
    audienceTitle: "Pembaca Pemula Sastra Kafka",
    subtitle: "Mulai dari parabel singkat menuju novela paling utuh sebelum novel panjang",
    totalDurationLabel: "Sekitar 4 sampai 6 jam bacaan teks asli",
    openingGuidance:
      "Hindari langsung membuka Das Schloss di hari pertama. Mulailah dari teks pendek yang memperlihatkan keseimbangan antara ketenangan bahasa dan keganjilan situasi.",
    steps: [
      {
        stepOrder: 1,
        workTitle: "Kleine Fabel & Vor dem Gesetz",
        targetAnchor: "#karya-utama",
        estimatedReading: "15 menit",
        focusQuestion: "Bagaimana ruang dan waktu menyempit hanya lewat satu kalimat dingin?",
        whyThisOrder:
          "Dua teks terpendek ini langsung memperkenalkan struktur paradoks Kafka tanpa menuntut stamina bacaan panjang.",
      },
      {
        stepOrder: 2,
        workTitle: "Die Verwandlung (Metamorfosis)",
        targetAnchor: "#karya-utama",
        estimatedReading: "2 jam",
        focusQuestion: "Mengapa kepanikan pertama Gregor bukanlah tubuh serangganya, melainkan takut terlambat naik kereta kerja?",
        whyThisOrder:
          "Karya paling utuh, memiliki awal-tengah-akhir jelas, dan sangat kuat secara emosional mengenai keluarga dan kerja modern.",
      },
      {
        stepOrder: 3,
        workTitle: "Ein Bericht für eine Akademie & Ein Hungerkünstler",
        targetAnchor: "#karya-utama",
        estimatedReading: "1 jam",
        focusQuestion: "Apa perbedaan antara 'kebebasan' dan 'jalan keluar' bagi subjek yang terkurung?",
        whyThisOrder:
          "Memperkenalkan sisi humor kering, satir peradaban, dan refleksi tentang seni.",
      },
      {
        stepOrder: 4,
        workTitle: "Der Process (Pengadilan)",
        targetAnchor: "#karya-utama",
        estimatedReading: "3 jam+",
        focusQuestion: "Mengapa Josef K. tetap menghadiri pengadilan yang bahkan tidak pernah menunjukkan surat dakwaan resmi?",
        whyThisOrder:
          "Setelah akrab dengan irama bahasa Kafka, pembaca siap memasuki labirin novel utamanya.",
      },
    ],
  },
  {
    id: "path-hukum-politik",
    code: "JALUR-02",
    audienceTitle: "Filsafat Hukum, Negara & Birokrasi",
    subtitle: "Menelusuri hubungan antara kantor asuransi Praha, hukum, dan kekuasaan modern",
    totalDurationLabel: "Kajian lintas berkas hukum & tiga teks politik kunci",
    openingGuidance:
      "Jalur ini cocok bagi pembaca ilmu hukum, sosiologi, dan teori politik yang ingin melihat bagaimana pengalaman 14 tahun Dr. juris Franz Kafka melahirkan kritik paling tajam terhadap aparatur modern.",
    steps: [
      {
        stepOrder: 1,
        workTitle: "Dossier AUVA (Mesin Serut Kayu 1909 & Tambang 1910)",
        targetAnchor: "#berkas-hukum",
        estimatedReading: "20 menit di arsip ini",
        focusQuestion: "Bagaimana bahasa teknis keselamatan kerja dan banding risiko perusahaan membentuk gaya kalimat Kafka?",
        whyThisOrder:
          "Membuktikan bahwa dunia hukum Kafka berakar pada praktik hukum nyata, bukan sekadar khayalan surealis.",
      },
      {
        stepOrder: 2,
        workTitle: "In der Strafkolonie (Di Koloni Hukuman)",
        targetAnchor: "#karya-utama",
        estimatedReading: "1 jam",
        focusQuestion: "Apa yang terjadi ketika prosedur hukum melampaui asas praduga tak bersalah ('kesalahan selalu tak diragukan')?",
        whyThisOrder:
          "Membedah hubungan antara teknologi eksekusi, tubuh terhukum, dan kesetiaan buta operator sistem.",
      },
      {
        stepOrder: 3,
        workTitle: "Beim Bau der chinesischen Mauer & Eine kaiserliche Botschaft",
        targetAnchor: "#karya-utama",
        estimatedReading: "45 menit",
        focusQuestion: "Bagaimana kekaisaran menjaga ketaatan warga walau pusat kekuasaan tak pernah terlihat?",
        whyThisOrder:
          "Menjelaskan dimensi legitimasi ideologis dan jarak geografis kekuasaan.",
      },
      {
        stepOrder: 4,
        workTitle: "Der Process + Esai Hannah Arendt (1944) & Walter Benjamin (1934)",
        targetAnchor: "#filsafat",
        estimatedReading: "4 jam",
        focusQuestion: "Mengapa Hannah Arendt menyebut dunia Kafka sebagai 'kekuasaan oleh tak seorang pun'?",
        whyThisOrder:
          "Menutup jalur hukum dengan dialog langsung bersama dua filsuf politik terbesar abad ke-20.",
      },
    ],
  },
  {
    id: "path-eksistensial",
    code: "JALUR-03",
    audienceTitle: "Eksistensialisme, Bahasa & Kontemplasi Zürau",
    subtitle: "Menyelami sisi paling hening, metafisik, dan filosofis dari catatan Kafka",
    totalDurationLabel: "Kajian reflektif 109 Aforisme & parabel mitologi",
    openingGuidance:
      "Banyak pembaca tidak mengetahui sisi kontemplatif Kafka yang amat jernih. Jalur ini memusatkan perhatian pada delapan bulan di desa Zürau (1917 sampai 1918) dan dialognya dengan Kierkegaard serta Camus.",
    steps: [
      {
        stepOrder: 1,
        workTitle: "Aforisme Zürau Pilihan (#2, #26, #57, #63, #69, #70/71, #103, #109)",
        targetAnchor: "#malam-dan-surat",
        estimatedReading: "40 menit",
        focusQuestion: "Apa yang dimaksud Kafka dengan 'yang tak terhancurkan' dan 'ketidaksabaran sebagai dosa utama'?",
        whyThisOrder:
          "Menyajikan filsafat Kafka dalam bentuk paling ringkas dan langsung tanpa lapisan plot panjang.",
      },
      {
        stepOrder: 2,
        workTitle: "Das Schweigen der Sirenen & Prometheus",
        targetAnchor: "#karya-utama",
        estimatedReading: "20 menit",
        focusQuestion: "Mengapa kebisuan lebih menakutkan daripada nyanyian, dan mengapa mitos selalu berakhir pada batu karang bisu?",
        whyThisOrder:
          "Memperlihatkan metode Kafka membalik mitologi klasik untuk menguji batas bahasa manusia.",
      },
      {
        stepOrder: 3,
        workTitle: "Forschungen eines Hundes & Der Bau",
        targetAnchor: "#karya-utama",
        estimatedReading: "2 jam",
        focusQuestion: "Bagaimana kesadaran yang terlalu teliti justru terperangkap di dalam batas pengetahuannya sendiri?",
        whyThisOrder:
          "Dua karya akhir ini menguji langsung batas epistemologi dan obsesi keamanan batin.",
      },
      {
        stepOrder: 4,
        workTitle: "Dialog dengan Kierkegaard, Camus & Blanchot",
        targetAnchor: "#filsafat",
        estimatedReading: "30 menit di arsip ini",
        focusQuestion: "Di mana letak perbedaan mendasar antara lompatan iman Kierkegaard, absurdisme Camus, dan kerendahan hati Kafka?",
        whyThisOrder:
          "Menempatkan pemikiran Zürau pada peta filsafat eksistensial Eropa secara presisi.",
      },
    ],
  },
  {
    id: "path-biografi-praha",
    code: "JALUR-04",
    audienceTitle: "Biografi Intim, Surat & Geografi Praha",
    subtitle: "Mengenal Franz Kafka sebagai manusia, putra, kekasih, sahabat, dan warga Praha",
    totalDurationLabel: "Kajian biografis lintas peta Praha, surat & buku harian",
    openingGuidance:
      "Jalur ini membongkar karikatur dingin tentang Kafka dengan membaca surat-suratnya yang hangat, lucu, sekaligus penuh luka bersama topografi kota Praha yang melahirkannya.",
    steps: [
      {
        stepOrder: 1,
        workTitle: "Bab II: Jadwal 24 Jam Kehidupan Ganda & 8 Bab Biografi",
        targetAnchor: "#kehidupan-ganda",
        estimatedReading: "20 menit di arsip ini",
        focusQuestion: "Bagaimana ritme siang-malam antara Na Poříčí dan meja tulis kamar membentuk keseharian Kafka?",
        whyThisOrder:
          "Memberikan kerangka ruang dan waktu nyata sebelum membaca surat-surat pribadinya.",
      },
      {
        stepOrder: 2,
        workTitle: "Brief an den Vater & Das Urteil",
        targetAnchor: "#karya-utama",
        estimatedReading: "2 jam",
        focusQuestion: "Bagaimana konflik meja makan dengan Hermann Kafka menjelma menjadi retorika hukum dan sastra?",
        whyThisOrder:
          "Memperlihatkan langsung jembatan antara pengalaman keluarga dan penciptaan fiksi.",
      },
      {
        stepOrder: 3,
        workTitle: "Arsip Surat (Oskar Pollak, Felice Bauer, Milena Jesenská, Ottla)",
        targetAnchor: "#malam-dan-surat",
        estimatedReading: "45 menit di arsip ini",
        focusQuestion: "Mengapa surat-surat Kafka sering lebih jujur sekaligus lebih menyiksa daripada pertemuan langsung?",
        whyThisOrder:
          "Menyingkap suara manusiawi Kafka yang rapuh, penuh empati, dan tajam dalam menilai dirinya sendiri.",
      },
      {
        stepOrder: 4,
        workTitle: "Peta 20 Lokasi Praha & Sidang Wasiat Max Brod 1924",
        targetAnchor: "#peta-praha",
        estimatedReading: "30 menit di arsip ini",
        focusQuestion: "Mengapa seluruh nasib sastra modern bergantung pada keputusan Max Brod di sebuah apartemen Praha tahun 1924?",
        whyThisOrder:
          "Menutup perjalanan biografis dengan pelarian koper naskah 1939 dan warisan hidupnya hingga kini.",
      },
    ],
  },
];

export const DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: "diag-01",
    caseCode: "KASUS-01",
    scenarioTitle: "Antrean Panjang di Loket Layanan Publik",
    scenarioDescription:
      "Seorang warga harus mengantre tiga jam karena sistem komputer kantor sedang lambat, namun setelah gilirannya tiba, petugas langsung memproses dan menyerahkan dokumennya dengan prosedur jelas.",
    isTrulyKafkaesque: false,
    verdictLabel: "Bukan Kafkaesque (Sekadar Inefisiensi Biasa)",
    analyticalBreakdown:
      "Keterlambatan teknis atau antrean panjang tidak otomatis disebut Kafkaesque. Selama aturan permainannya transparan, tujuan akhir tercapai, dan petugas bertindak sesuai logika masuk akal, itu hanyalah birokrasi yang lamban.",
    kafkaTextParallel:
      "Bandingkan dengan Der Process: Josef K. bahkan tidak pernah diberi tahu isi dakwaan atau lokasi pengadilan tertinggi tempat perkaranya diputuskan.",
  },
  {
    id: "diag-02",
    caseCode: "KASUS-02",
    scenarioTitle: "Akun Diblokir Otomatis dan Formulir Banding Meminta Login",
    scenarioDescription:
      "Akun seorang warga dinonaktifkan oleh sistem otomatis karena 'pelanggaran kebijakan internal tanpa rincian'. Untuk mengajukan banding, ia wajib mengisi formulir daring yang hanya bisa dibuka sesudah masuk ke akun yang sedang diblokir itu.",
    isTrulyKafkaesque: true,
    verdictLabel: "Benar-Benar Kafkaesque (Lingkaran Tertutup Tanpa Wajah)",
    analyticalBreakdown:
      "Terdapat tiga syarat lengkap Kafkaesque di sini: dakwaan tanpa pasal spesifik, kekuasaan anonim tanpa wajah manusia yang dapat diajak berdialog, serta logika prosedur yang secara internal konsisten namun secara praktis menutup setiap jalan keluar.",
    kafkaTextParallel:
      "Sangat sejajar dengan surat-surat kontradiktif dari pejabat Klamm dalam Das Schloss serta parabel Vor dem Gesetz.",
  },
  {
    id: "diag-03",
    caseCode: "KASUS-03",
    scenarioTitle: "Film Horor Monster di Rumah Tua Gelap",
    scenarioDescription:
      "Sebuah film bernuansa suram, penuh bayangan gelap, musik mencekam, dan menampilkan monster yang mengejar tokoh utama di rumah tua terbengkalai.",
    isTrulyKafkaesque: false,
    verdictLabel: "Bukan Kafkaesque (Estetika Gotik / Horor Konvensional)",
    analyticalBreakdown:
      "Banyak orang keliru menyamakan kata 'Kafkaesque' dengan suasana seram atau kelam. Padahal kekuatan Kafka justru muncul di siang hari yang terang, di kamar keluarga biasa atau gedung kantor rapi, di mana hal mustahil diperlakukan secara tenang dan sopan.",
    kafkaTextParallel:
      "Dalam Die Verwandlung, kengerian bukan berasal dari gelapnya rumah hantu, melainkan dari ketenangan dingin keluarga yang tetap memperhitungkan sewa kamar dan pekerjaan.",
  },
  {
    id: "diag-04",
    caseCode: "KASUS-04",
    scenarioTitle: "Karyawan Merasa Bersalah atas Evaluasi Rahasia yang Tak Boleh Ia Baca",
    scenarioDescription:
      "Seorang pegawai diberitahu bahwa dirinya sedang dalam 'masa peninjauan khusus' berdasarkan laporan rahasia yang tidak boleh dilihatnya. Semakin keras ia berusaha membuktikan kinerjanya, semakin tindakannya dicatat sebagai tanda 'kegelisahan mencurigakan'.",
    isTrulyKafkaesque: true,
    verdictLabel: "Benar-Benar Kafkaesque (Rasa Bersalah Mendahului Dakwaan)",
    analyticalBreakdown:
      "Inilah inti penemuan psikologis-politik Kafka sebagaimana dirumuskan Milan Kundera: sistem membalik hukum pembuktian hingga upaya pembelaan diri justru dijadikan bukti tambahan bahwa terdakwa memang bersalah.",
    kafkaTextParallel:
      "Cerminan langsung dari nasihat Pengacara Huld dan Pelukis Titorelli kepada Josef K. dalam Der Process.",
  },
  {
    id: "diag-05",
    caseCode: "KASUS-05",
    scenarioTitle: "Aturan Resmi Mengakui Izin Tinggal Namun Menolak Keberadaan Pemegangnya",
    scenarioDescription:
      "Sebuah desa menerima surat panggilan resmi untuk seorang teknisi, tetapi sesampainya di sana kepala desa menjelaskan bahwa surat itu memang benar berasal dari kantor pusat sepuluh tahun lalu akibat kesalahan arsip, sehingga secara resmi ia diundang namun secara administratif tidak dibutuhkan.",
    isTrulyKafkaesque: true,
    verdictLabel: "Benar-Benar Kafkaesque (Ketepatan Administratif yang Absurd)",
    analyticalBreakdown:
      "Tidak ada penjahat jahat di sini; semua pejabat bersikap sopan dan mengutip arsip secara teliti. Justru kombinasi antara kesopanan prosedural dan kekosongan makna itulah yang melumpuhkan si pendatang dengan sentuhan ironi komik.",
    kafkaTextParallel:
      "Ini adalah situasi pembuka Bab V (Pertemuan dengan Kepala Desa) dalam novel Das Schloss (1922).",
  },
  {
    id: "diag-06",
    caseCode: "KASUS-06",
    scenarioTitle: "Bencana Alam Mendadak Tanpa Campur Tangan Manusia",
    scenarioDescription:
      "Gempa bumi dan badai menghancurkan sebuah pelabuhan secara tiba-tiba, memaksa seluruh warga mengungsi ke dataran tinggi.",
    isTrulyKafkaesque: false,
    verdictLabel: "Bukan Kafkaesque (Tragedi Alam / Murni Fisik)",
    analyticalBreakdown:
      "Dunia Kafkaesque selalu melibatkan sistem bahasa, hukum, keluarga, atau organisasi ciptaan manusia yang berbalik mengasingkan penciptanya sendiri. Bencana alam murni tidak memiliki paradoks prosedural atau tuntutan pembenaran rasional.",
    kafkaTextParallel:
      "Bandingkan dengan In der Strafkolonie, di mana penderitaan bukan akibat alam melainkan rancangan mesin hukum manusia yang dipuja sebagai karya seni.",
  },
];
