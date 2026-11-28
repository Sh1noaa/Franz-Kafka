/**
 * Enam Esai Monografi Tematik Mendalam tentang Franz Kafka dan Modernitas
 * Membahas Praha tiga-identitas, humor gelap, hukum & administrasi, tubuh & tuberkulosis,
 * etika hewan, serta relevansi Kafka di era pengawasan algoritmik abad ke-21.
 */

export interface DeepThematicEssay {
  id: string;
  essayNumber: string;
  title: string;
  subtitle: string;
  keywords: string[];
  abstract: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  primaryReferences: string[];
}

export const DEEP_THEMATIC_ESSAYS: DeepThematicEssay[] = [
  {
    id: "ess-01-praha-tiga-identitas",
    essayNumber: "ESAI I",
    title: "Tiga Identitas yang Saling Mengiris di Praha Akhir Kekaisaran",
    subtitle: "Bagaimana posisi minoritas rangkap tiga membentuk ketajaman bahasa Franz Kafka",
    keywords: ["Praha", "Habsburg", "Bahasa Jerman", "Ceko", "Yiddish", "Sastra Minor"],
    abstract:
      "Untuk memahami kejernihan dingin bahasa Franz Kafka, kita harus melihat peta demografi Praha sekitar 1900: seorang Yahudi berbahasa Jerman yang hidup di tengah kebangkitan nasionalisme Ceko sekaligus ketegangan antisemitisme di bawah monarki Austro-Hungaria.",
    sections: [
      {
        heading: "1. Minoritas di Dalam Minoritas",
        paragraphs: [
          "Menjelang pergantian abad ke-20, penutur bahasa Jerman di Praha kurang dari sepuluh persen total penduduk kota, dan hampir separuh dari komunitas berbahasa Jerman itu adalah warga Yahudi. Bagi mayoritas Ceko yang tengah memperjuangkan kedaulatan bahasa dan politik, keluarga Kafka sering dicurigai sebagai wakil kebudayaan Jerman kekaisaran; sebaliknya, di mata kaum nasionalis Jerman garis keras, orang Yahudi tetap dianggap bukan bagian sejati dari bangsa Jerman.",
          "Keberadaan di antara dua dinding identitas yang saling curiga itu membuat Kafka sejak usia sekolah tidak pernah memiliki rasa 'pulang' yang polos terhadap bendera, kelompok etnis, ataupun agama formal. Di dalam suratnya kepada Max Brod pada Juni 1921, ia memetakan kondisi itu dengan kejujuran menusuk sebagai 'empat ketidakmungkinan' penulis Yahudi berbahasa Jerman di Praha.",
        ],
      },
      {
        heading: "2. Bahasa Jerman Praha yang Kering dan Presisi",
        paragraphs: [
          "Karena terputus dari tanah pedesaan dialek Jerman yang alami, bahasa Jerman yang digunakan kaum terpelajar Praha cenderung bersifat 'bahasa kertas' (Papierdeutsch): jernih, ketat, bersumber pada buku klasik Goethe, koran, dan dokumen hukum kekaisaran. Alih-alih menjadi kelemahan, keterbatasan ini diubah Kafka menjadi kekuatan estetika paling luar biasa abad ke-20.",
          "Tanpa hiasan puitis daerah yang sentimentil, setiap kalimat Kafka bekerja seperti pisau bedah atau akta pengadilan. Ketika sebuah peristiwa mimpi buruk diceritakan dengan tata bahasa sebersih berita acara resmi, kontrasnya menciptakan ketegangan yang tidak dapat ditiru oleh gaya romantis biasa.",
        ],
      },
      {
        heading: "3. Jembatan Ceko dan Kehangatan Yiddish",
        paragraphs: [
          "Kesalahpahaman umum mengira Kafka membenci lingkungan sekitarnya. Kenyataannya ia fasih berbahasa Ceko sejak kecil, berhubungan amat hangat dengan rekan-rekan Ceko di lembaga asuransi, membaca majalah sastra Ceko, dan menjalin komunikasi jiwa terdalam dengan jurnalis Ceko Milena Jesenská.",
          "Sementara itu, perjumpaannya dengan aktor Yiddish Jizchak Löwy pada 1911 membuka cakrawala komunitas yang hangat, penuh nyanyian, dan tak terikat gengsi borjuis. Ketegangan antara keteraturan bahasa hukum Jerman, keakraban jalanan Ceko, dan daya hidup teater Yiddish terus berdenyut di balik setiap parabelnya.",
        ],
      },
    ],
    primaryReferences: [
      "Surat kepada Max Brod, Juni 1921 (Matliary)",
      "Catatan Harian 25 Desember 1911 (Schema zur Charakteristik kleiner Literaturen)",
      "Gilles Deleuze & Félix Guattari, Kafka: Pour une littérature mineure (1975)",
    ],
  },
  {
    id: "ess-02-humor-gelap",
    essayNumber: "ESAI II",
    title: "Tawa di Ruang Sidang: Membongkar Mitos Kafka yang Tanpa Senyum",
    subtitle: "Mengapa komedi slapstick dan ironi dingin merupakan jantung dari yang Kafkaesque",
    keywords: ["Humor Gelap", "Slapstick", "Komedi", "Der Process", "Das Schloss", "Sinema Bisu"],
    abstract:
      "Pasca-Perang Dunia II, pembacaan muram atas totalitarianisme menenggelamkan fakta historis yang dicatat sahabat-sahabat Kafka sendiri: prosanya dipenuhi humor kering, adegan slapstick ala film bisu, dan ironi sosial yang mengundang tawa getir.",
    sections: [
      {
        heading: "1. Tawa yang Menghentikan Pembacaan Bab Pertama Der Process",
        paragraphs: [
          "Max Brod dan Felix Weltsch meninggalkan kesaksian langsung yang sangat berharga: ketika Kafka membacakan bab pembuka Der Process di ruang tamu Praha, seluruh sahabatnya tertawa terbahak-bahak, dan Kafka sendiri berkali-kali terpaksa berhenti membaca karena tak sanggup menahan tawanya sendiri. Mengapa adegan penangkapan yang kelak berujung eksekusi itu terasa lucu?",
          "Karena logika adegan tersebut dibangun di atas ketidakselarasan komik murni: dua petugas misterius menerobos kamar tidur seorang pejabat bank terhormat, memakan roti mentega dan selai sarapannya, lalu menasihatinya agar mengenakan jas hitam resmi untuk menghadapi interogasi yang bahkan tidak jelas siapa penuntutnya.",
        ],
      },
      {
        heading: "2. Pengaruh Sinema Bisu dan Teater Varietas",
        paragraphs: [
          "Kafka adalah penonton setia bioskop awal dan panggung varietas di Praha. Gerak-gerik kaku dua asisten Artur dan Jeremias yang berdesakan di balik jendela bersalju dalam Das Schloss, dua bola seluloid yang memantul serempak di lantai parket Blumfeld, serta adegan kejar-kejaran canggung di sekitar meja makan keluarga Samsa meminjam langsung koreografi komedi fisik Charlie Chaplin dan Buster Keaton.",
          "Sebagaimana ditekankan Milan Kundera, di dunia Kafka komedi bukan jeda selingan di samping tragedi; justru kekonyolan prosedural itulah yang membuat ketidakberdayaan tokoh terasa semakin telanjang dan tak tertanggungkan.",
        ],
      },
      {
        heading: "3. Humor sebagai Jarak Kritis dari Keputusasaan",
        paragraphs: [
          "David Foster Wallace dalam esainya mengenai mengajar Kafka kepada mahasiswa menulis bahwa lelucon Kafka adalah jenis humor paling sulit sekaligus paling membebaskan: lelucon tentang betapa seriusnya manusia modern membela aturan yang tak masuk akal. Tertawa bersama Kafka berarti menolak ditelan sepenuhnya oleh ketakutan terhadap mesin kuasa.",
        ],
      },
    ],
    primaryReferences: [
      "Max Brod, Franz Kafka: Eine Biographie (1937)",
      "Felix Weltsch, Religion und Humor im Leben und Werk Franz Kafkas (1957)",
      "Milan Kundera, L'Art du roman (1986)",
    ],
  },
  {
    id: "ess-03-hukum-dan-mesin",
    essayNumber: "ESAI III",
    title: "Dari Mesin Serut Kayu ke Garu Koloni Hukuman: Hukum, Tubuh, dan Risiko",
    subtitle: "Bagaimana empat belas tahun di lembaga asuransi kecelakaan kerja membentuk arsitektur fiksi Kafka",
    keywords: ["Hukum", "Asuransi", "AUVA", "In der Strafkolonie", "Der Process", "Birokrasi"],
    abstract:
      "Penelitian arsip kepegawaian Praha sejak akhir abad ke-20 membuktikan bahwa pekerjaan siang hari Dr. Franz Kafka bukan pengganggu steril di luar sastra, melainkan sumber langsung bagi pemahamannya tentang tubuh pekerja, risiko industri, dan absurditas hukum modern.",
    sections: [
      {
        heading: "1. Tubuh yang Terpotong oleh Efisiensi Industri",
        paragraphs: [
          "Di Arbeiter-Unfall-Versicherungs-Anstalt (1908 sampai 1922), tugas utama Kafka mencakup analisis kecelakaan kerja di bengkel kayu, pabrik tekstil, dan tambang batu Bohemia Utara. Pada laporan tahunan 1909, ia melampirkan ilustrasi rinci tentang jari-jari buruh yang terpotong habis oleh poros persegi mesin serut kayu, lalu memperjuangkan kewajiban pemasangan poros silinder pengaman.",
          "Pemandangan harian berupa tubuh manusia yang dirusak oleh gigi mesin dan kemudian direduksi menjadi persentase santunan finansial ('hilangnya tiga ruas jari setara sekian persen upah tahunan') tertanam amat dalam pada kesadaran moralnya.",
        ],
      },
      {
        heading: "2. Prosedur yang Menggantikan Keadilan",
        paragraphs: [
          "Sebagai ahli hukum administrasi, Kafka menyaksikan setiap hari bagaimana para pemilik pabrik mengajukan surat banding berbelit demi menurunkan kelas risiko iuran mereka, sementara para pekerja yang cacat harus menunggu bertahun-tahun menghadapi formulir dan komisi penilai. Pengalaman itu menjelaskan mengapa hukum dalam Der Process dan Das Schloss tampil sebagai lautan berkas yang bergerak mengikuti inersianya sendiri.",
          "Keahliannya menyusun teks resmi yang sopan, dingin, dan tidak memihak justru memberi kekuatan mematikan pada In der Strafkolonie: Sang Perwira memuji mesin penyiksa berjarum kaca dengan nada antusias yang identik dengan insinyur pameran teknologi industri awal abad ke-20.",
        ],
      },
    ],
    primaryReferences: [
      "Stanley Corngold, Jack Greenberg & Benno Wagner, Franz Kafka: The Office Writings (2009)",
      "Laporan Tahunan AUVA Praha 1909 tentang Holzhobelmaschinen",
      "Hannah Arendt, Franz Kafka: A Revaluation (1944)",
    ],
  },
  {
    id: "ess-04-tubuh-dan-penyakit",
    essayNumber: "ESAI IV",
    title: "Tubuh sebagai Medan Tempur: Vegetarianisme, Insomnia, dan Tuberkulosis",
    subtitle: "Membaca disiplin jasmani Kafka hingga lembar percakapan bisu di Kierling 1924",
    keywords: ["Tubuh", "Tuberkulosis", "Insomnia", "Asketisme", "Kierling", "Gesprächsblätter"],
    abstract:
      "Sepanjang hidupnya, Franz Kafka memperlakukan tubuh kurusnya bukan sekadar wadah biologis, melainkan alat musik yang terlalu peka sekaligus panggung pergulatan antara tuntutan hidup normal dan pengabdian pada sastra.",
    sections: [
      {
        heading: "1. Disiplin Alamiah dan Penolakan Rangsangan",
        paragraphs: [
          "Jauh sebelum gaya hidup sehat modern populer, Kafka adalah pendukung teguh vegetarianisme, renang di sungai terbuka, senam jendela terbuka sistem J. P. Müller, serta pantang total terhadap kopi, teh, alkohol, dan tembakau. Ia meyakini bahwa sarafnya yang sudah terlalu tegang oleh pekerjaan menulis tidak boleh diperkeruh oleh zat perangsang kimiawi.",
          "Namun ironisnya, disiplin ketat itu tak mampu mengatasi kerusakan yang ditimbulkan oleh jadwal tidur bifasik dan stres kronis antara kantor siang hari dan menulis dini hari.",
        ],
      },
      {
        heading: "2. Luka Paru 1917 dan Lembar Percakapan 1924",
        paragraphs: [
          "Ketika pendarahan paru-paru menyerangnya pada Agustus 1917, Kafka menolak membacanya semata-mata sebagai kecelakaan bakteri; ia melihatnya sebagai penyelesaian paksa tubuh atas kebuntuan lima tahun konflik pertunangan dan pekerjaan kantor. Susan Sontag dalam 'Illness as Metaphor' kelak mengutip surat-surat Kafka sebagai contoh klasik kecenderungan abad ke-19 dan awal ke-20 memetaforakan tuberkulosis sebagai penyakit jiwa.",
          "Pada bulan-bulan terakhir di Sanatorium Kierling (April sampai Juni 1924), ketika tuberkulosis laring memadamkan suaranya total, keheningan fisik itu melahirkan dokumen paling mengharukan dalam korpusnya: ratusan carik 'Gesprächsblätter' yang penuh kelembutan, permintaan memindahkan bunga ke cahaya matahari, serta perhatian kecil kepada Dora Diamant dan Robert Klopstock.",
        ],
      },
    ],
    primaryReferences: [
      "Susan Sontag, Illness as Metaphor (1978)",
      "Gesprächsblätter aus Kierling (April sampai Juni 1924, Kritische Ausgabe)",
      "Reiner Stach, Kafka: Die Jahre der Erkenntnis (2008)",
    ],
  },
  {
    id: "ess-05-kafka-abad-21",
    essayNumber: "ESAI V",
    title: "Kafka di Abad ke-21: Algoritma Tanpa Wajah, Data Pribadi, dan Gerbang Digital",
    subtitle: "Mengapa pemikiran pegawai asuransi tahun 1914 justru terasa paling mutakhir hari ini",
    keywords: ["Abad ke-21", "Algoritma", "Pengawasan", "Privasi", "Birokrasi Digital", "Media"],
    abstract:
      "Lebih dari satu abad sesudah wafatnya di Kierling, istilah Kafkaesque justru menemukan medan aktualisasinya yang paling nyata dalam sistem penilaian otomatis, pemblokiran akun tanpa penjelasan manusia, dan komunikasi jarak jauh yang merenggangkan kehadiran tubuh.",
    sections: [
      {
        heading: "1. Dari Ruang Kepaniteraan Loteng ke Kotak Hitam Algoritmik",
        paragraphs: [
          "Pakar hukum privasi seperti Daniel J. Solove menunjukkan bahwa metafora paling tepat bagi arsitektur pengumpulan data modern bukanlah semata 'Big Brother' karya George Orwell (pengawas tunggal yang menatap langsung), melainkan dunia Der Process karya Franz Kafka: ratusan pangkalan data otomatis mengumpulkan potongan informasi tentang warga, mengambil keputusan mengenai kredit, visa, atau status kerja tanpa pernah menjelaskan pasal dasar ataupun memberi alamat manusia tempat banding bisa diajukan.",
          "Ketika seseorang menerima pesan otomatis 'permohonan Anda ditolak oleh sistem sesuai kebijakan internal tanpa rincian lebih lanjut', seluruh pengalaman Josef K. dan Juru Ukur K. berulang dengan kecepatan milidetik.",
        ],
      },
      {
        heading: "2. Hantu-Hantu Media Jarak Jauh",
        paragraphs: [
          "Surat Kafka kepada Milena Jesenská pada Maret 1922 tentang bagaimana surat-surat menciptakan 'para hantu' yang meminum keintiman manusia di tengah jalan, serta pengamatannya bahwa umat manusia terus menemukan kereta api, mobil, pesawat, dan telegraf demi melawan hantu tetapi justru melahirkan hantu-hantu baru, terbaca hari ini bagai ramalan langsung mengenai media sosial dan keterasingan layar digital.",
          "Dengan membaca kembali Kafka secara jernih dan tidak tergesa-gesa, pembaca abad ke-21 tidak diajak menyerah pada keputusasaan, melainkan dilatih mempertahankan kewaspadaan kritis, humor sehat, dan keberanian bertanya di hadapan setiap sistem yang menuntut kepatuhan bisu.",
        ],
      },
    ],
    primaryReferences: [
      "Daniel J. Solove, The Digital Person: Technology and Privacy in the Information Age (2004)",
      "Briefe an Milena, Maret 1922 (tentang hantu-hantu komunikasi jarak jauh)",
      "Aforisme Zürau #103 dan #109 (etika keterlibatan dan keheningan)",
    ],
  },
];
