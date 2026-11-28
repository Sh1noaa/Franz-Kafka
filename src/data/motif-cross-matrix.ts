/**
 * Matriks Motif Lintas-Karya & Sejarah Penerjemahan Internasional Franz Kafka
 * Memetakan bagaimana tema yang sama berevolusi dari sketsa awal Praha (1904)
 * hingga cerita-cerita akhir Berlin dan Kierling (1924).
 */

export interface CrossWorkMotifRecord {
  id: string;
  motifCode: string;
  motifName: string;
  germanKeyword: string;
  coreThesis: string;
  evolutionSummary: string;
  appearances: {
    workTitle: string;
    year: string;
    transformation: string;
  }[];
}

export interface TranslationComparisonRecord {
  id: string;
  workTitle: string;
  passageLabel: string;
  germanOriginal: string;
  variants: {
    translatorAndYear: string;
    language: string;
    rendering: string;
    philologicalNote: string;
  }[];
}

export const CROSS_WORK_MOTIFS: CrossWorkMotifRecord[] = [
  {
    id: "mtf-01-pintu",
    motifCode: "MTF-01",
    motifName: "Pintu, Ambang & Gerbang Terbuka",
    germanKeyword: "Tür / Eingang / Schwelle",
    coreThesis:
      "Pintu dalam dunia Kafka jarang dikunci dengan gembok fisik; penghalang sejati adalah kesepakatan diam dan rasa takut melewati ambang.",
    evolutionSummary:
      "Bermula dari pintu kamar terkunci Gregor Samsa (1912), meluas menjadi gerbang terbuka Hukum dalam Vor dem Gesetz (1914), lalu berubah menjadi pintu penginapan dan ruang kantor yang terus tertutup di depan K. dalam Das Schloss (1922).",
    appearances: [
      {
        workTitle: "Die Verwandlung",
        year: "1912",
        transformation:
          "Gregor mengunci pintu dari dalam karena kebiasaan pelancong bisnis, lalu kesulitan membuka kunci dengan rahangnya sendiri saat berubah wujud.",
      },
      {
        workTitle: "Vor dem Gesetz",
        year: "1914",
        transformation:
          "Gerbang Hukum terbuka lebar seumur hidup pria desa, namun kata 'tidak sekarang' menahannya sampai pintu ditutup menjelang ajalnya.",
      },
      {
        workTitle: "Das Schloss",
        year: "1922",
        transformation:
          "K. mengetuk ratusan pintu desa dan lorong pejabat, namun setiap akses selalu mengarah ke ruang tunggu lain yang lebih buram.",
      },
    ],
  },
  {
    id: "mtf-02-hewan",
    motifCode: "MTF-02",
    motifName: "Hewan sebagai Cermin Subjektivitas Manusia",
    germanKeyword: "Tier / Ungeziefer / Affe / Hund / Maus",
    coreThesis:
      "Kafka tidak menulis fabel moral tradisional di mana binatang melambangkan sifat tunggal, melainkan memakai tubuh hewan untuk melucuti kesombongan rasio manusia.",
    evolutionSummary:
      "Dari hama bisu yang diusir keluarga (Gregor), berlanjut ke kera orator yang menyindir Eropa (Rotpeter), anjing filsuf pencari asal makanan, makhluk penggali tanah paranoid (Der Bau), hingga penyanyi bangsa tikus (Josefine).",
    appearances: [
      {
        workTitle: "Die Verwandlung",
        year: "1912",
        transformation:
          "Tubuh hama menyingkap bahwa nilai Gregor di mata keluarganya semata-mata bergantung pada gaji bulanannya.",
      },
      {
        workTitle: "Ein Bericht für eine Akademie",
        year: "1917",
        transformation:
          "Kera Rotpeter meniru kebiasaan dangkal manusia demi keluar dari kandang, membalik tatapan kolonial atas peradaban Eropa.",
      },
      {
        workTitle: "Forschungen eines Hundes & Josefine",
        year: "1922 sampai 1924",
        transformation:
          "Hewan menjadi filsuf epistemologi dan seniman rapuh yang merenungkan kebebasan, musik, dan kefanaan di dalam komunitasnya.",
      },
    ],
  },
  {
    id: "mtf-03-ayah",
    motifCode: "MTF-03",
    motifName: "Figur Ayah, Hakim & Otoritas Tak Terbantahkan",
    germanKeyword: "Vater / Richter / Herr",
    coreThesis:
      "Kekuasaan politik dan hukum dalam fiksi Kafka selalu membawa sisa aroma meja makan keluarga tempat sang ayah adalah pembuat aturan sekaligus hakim tertinggi.",
    evolutionSummary:
      "Meledak dramatis dalam vonis mati ayah di Das Urteil dan lemparan apel di Die Verwandlung, meluas menjadi sistem pengadilan anonim Der Process, lalu dibedah secara analitis telanjang dalam Brief an den Vater.",
    appearances: [
      {
        workTitle: "Das Urteil",
        year: "1912",
        transformation:
          "Ayah tua yang tampak lemah mendadak bangkit raksasa di atas tempat tidur dan menjatuhkan vonis tenggelam yang langsung dipatuhi anaknya.",
      },
      {
        workTitle: "Brief an den Vater",
        year: "1919",
        transformation:
          "Analisis seratus halaman mengenai bagaimana otoritas Hermann Kafka menguasai seluruh peta dunia emosional Franz sejak masa kanak-kanak.",
      },
      {
        workTitle: "Das Schloss",
        year: "1922",
        transformation:
          "Pejabat tinggi Klamm mewarisi wibawa patriarkal yang sekaligus dingin, berubah-ubah wujudnya di mata saksi, dan tak pernah dijangkau langsung.",
      },
    ],
  },
  {
    id: "mtf-04-makanan",
    motifCode: "MTF-04",
    motifName: "Makanan, Kelaparan & Penolakan Dunia Material",
    germanKeyword: "Speise / Hunger / Nahrung",
    coreThesis:
      "Ketidakmampuan menyantap makanan normal melambangkan keterasingan jiwa yang mencari gizi rohani namun hanya disodori kompromi duniawi.",
    evolutionSummary:
      "Gregor Samsa mendadak muak pada susu segar kesukaannya; anjing peneliti berpuasa mencari asal makanan; dan puncaknya sang Seniman Lapar mengaku berpuasa karena tak pernah menemukan makanan yang ia sukai.",
    appearances: [
      {
        workTitle: "Die Verwandlung",
        year: "1912",
        transformation:
          "Gregor hanya menyentuh sisa sayuran busuk lalu perlahan berhenti makan sama sekali, sementara tiga penyewa kamar melahap daging di ruang makan.",
      },
      {
        workTitle: "Ein Hungerkünstler",
        year: "1922",
        transformation:
          "Kelaparan diangkat menjadi seni pertunjukan asketis yang akhirnya runtuh oleh pengakuan paling jujur tentang ketidakcocokan dengan dunia.",
      },
      {
        workTitle: "Forschungen eines Hundes",
        year: "1922",
        transformation:
          "Puasa ekstrem dipakai sebagai metode eksperimen ilmiah demi membuktikan apakah makanan turun dari langit atau muncul dari tanah.",
      },
    ],
  },
  {
    id: "mtf-05-surat",
    motifCode: "MTF-05",
    motifName: "Surat, Utusan & Kegagalan Komunikasi",
    germanKeyword: "Brief / Botschaft / Bote",
    coreThesis:
      "Semakin banyak saluran pesan dan utusan dikerahkan oleh birokrasi atau cinta jarak jauh, semakin jauh kebenaran dari penerimanya.",
    evolutionSummary:
      "Dari surat bisnis yang disembunyikan Georg Bendemann, utusan Kaisar yang terjebak di halaman istana tak berujung, kurir Barnabas yang membawa surat usang dari Klamm, hingga pengakuan Kafka kepada Milena bahwa hantu meminum ciuman tertulis.",
    appearances: [
      {
        workTitle: "Eine kaiserliche Botschaft",
        year: "1917",
        transformation:
          "Pesan pribadi dari Kaisar yang sekarat mustahil menembus labirin ibu kota dan hanya bisa dimimpikan penerimanya saat senja.",
      },
      {
        workTitle: "Das Schloss",
        year: "1922",
        transformation:
          "Dua surat dari Klamm yang dibawa Barnabas dipenuhi pujian atas pekerjaan ukur tanah yang bahkan belum pernah dimulai K.",
      },
      {
        workTitle: "Briefe an Milena",
        year: "1922",
        transformation:
          "Refleksi teori media paling tajam Kafka tentang bagaimana surat-menyurat memberi makan 'para hantu' alih-alih menyatukan manusia.",
      },
    ],
  },
  {
    id: "mtf-06-kembar",
    motifCode: "MTF-06",
    motifName: "Pasangan Kembar & Komedi Pengawasan",
    germanKeyword: "Paare / Gehilfen / Wächter",
    coreThesis:
      "Otoritas Kafka sering hadir bukan sebagai satu diktator megah, melainkan sepasang sosok konyol, saling meniru, dan mengganggu ruang pribadi dengan tingkah slapstick.",
    evolutionSummary:
      "Dimulai dari dua penjaga Franz dan Willem serta dua algojo bertopi tinggi di Der Process, memantul menjadi dua bola seluloid dan dua asisten magang di Blumfeld, hingga memuncak pada Artur dan Jeremias di Das Schloss.",
    appearances: [
      {
        workTitle: "Der Process",
        year: "1914",
        transformation:
          "Dua penjaga memakan sarapan Josef K. di awal novel, dan dua algojo berwajah aktor teater murahan menjemputnya di bab terakhir.",
      },
      {
        workTitle: "Blumfeld, ein älterer Junggeselle",
        year: "1915",
        transformation:
          "Dua bola seluloid bergaris biru di apartemen sejajar secara komik dengan dua asisten magang kikuk di pabrik linen.",
      },
      {
        workTitle: "Das Schloss",
        year: "1922",
        transformation:
          "Artur dan Jeremias diutus Kastil sebagai asisten K., mengintip lewat jendela dan meniru gerak-geriknya tanpa pernah membawa alat ukur.",
      },
    ],
  },
  {
    id: "mtf-07-kamar",
    motifCode: "MTF-07",
    motifName: "Kamar Sempit, Loteng & Liang Perlindungan",
    germanKeyword: "Zimmer / Dachboden / Bau",
    coreThesis:
      "Ruang tertutup yang semula diharapkan menjadi tempat berlindung dari dunia luar selalu berubah menjadi perangkap klaustrofobik.",
    evolutionSummary:
      "Kamar tidur Gregor menjadi ruang isolasi dan gudang barang bekas; kantor pengadilan Der Process berdesakan di loteng pengap rumah sewa; dan Der Bau memperluas kamar itu menjadi labirin tanah penuh kecemasan.",
    appearances: [
      {
        workTitle: "Die Verwandlung",
        year: "1912",
        transformation:
          "Saat perabotan kamarnya dikosongkan, Gregor memeluk gambar perempuan berbulu di dinding demi mempertahankan sisa identitas manusianya.",
      },
      {
        workTitle: "Der Process",
        year: "1914",
        transformation:
          "Udara pengap ruang kepaniteraan di loteng membuat Josef K. nyaris pingsan sementara para pegawai pengadilan justru merasa nyaman di dalamnya.",
      },
      {
        workTitle: "Der Bau",
        year: "1923",
        transformation:
          "Seluruh ruang bawah tanah yang dirancang sempurna runtuh ketenangannya oleh satu bunyi desis samar yang tak terdeteksi sumbernya.",
      },
    ],
  },
  {
    id: "mtf-08-waktu",
    motifCode: "MTF-08",
    motifName: "Waktu yang Membeku & Penundaan Tak Berujung",
    germanKeyword: "Aufschub / Verschleppung / Ewigkeit",
    coreThesis:
      "Dalam dunia Kafka, waktu linear kemajuan modern mogok total: satu perjalanan sepuluh mil selesai sekejap, sementara perjalanan pulang berlangsung selamanya.",
    evolutionSummary:
      "Tampak pada perjalanan salju abadi sang Dokter Desa, penantian puluhan tahun di bangku penjaga gerbang, serta nasihat Titorelli tentang penguluran perkara (Verschleppung) tanpa vonis.",
    appearances: [
      {
        workTitle: "Ein Landarzt",
        year: "1917",
        transformation:
          "Berangkat dengan kuda gaib dalam satu kedipan mata, tetapi pulang melintasi gurun salju dengan langkah lamban tanpa akhir.",
      },
      {
        workTitle: "Der Process",
        year: "1914",
        transformation:
          "Proses berlangsung tepat satu tahun dari ulang tahun ke-30 hingga malam ulang tahun ke-31 Josef K., namun di dalamnya waktu terasa berputar di tempat.",
      },
      {
        workTitle: "Aforisme Zürau #64/65",
        year: "1918",
        transformation:
          "Pengusiran dari Firdaus dipahami bukan sebagai peristiwa masa lalu, melainkan keadaan kekal yang terus berlangsung di setiap detik.",
      },
    ],
  },
];

export const TRANSLATION_COMPARISONS: TranslationComparisonRecord[] = [
  {
    id: "tr-01-verwandlung",
    workTitle: "Die Verwandlung (1915)",
    passageLabel: "Kalimat pembuka tentang perubahan Gregor Samsa",
    germanOriginal:
      "Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.",
    variants: [
      {
        translatorAndYear: "Willa & Edwin Muir (1933, Inggris)",
        language: "Inggris Klasik",
        rendering:
          "As Gregor Samsa awoke one morning from uneasy dreams he found himself transformed in his bed into a gigantic insect.",
        philologicalNote:
          "Pilihan 'gigantic insect' amat populer dan mudah dibayangkan, tetapi menghilangkan konotasi najis, kotor, dan ketidakpastian spesies pada kata asli 'Ungeziefer'.",
      },
      {
        translatorAndYear: "Stanley Corngold / Susan Bernofsky (1972 / 2014, Inggris)",
        language: "Inggris Modern",
        rendering:
          "When Gregor Samsa woke up one morning from unsettling dreams, he found himself changed in his bed into a monstrous vermin.",
        philologicalNote:
          "Kata 'vermin' menjaga ketakpastian biologis sekaligus nuansa keterbuangan sosial yang sangat penting bagi Kafka.",
      },
      {
        translatorAndYear: "Terjemahan Filologis Arsip Ini (Bahasa Indonesia)",
        language: "Bahasa Indonesia",
        rendering:
          "Ketika Gregor Samsa suatu pagi terbangun dari mimpi-mimpi yang gelisah, ia mendapati dirinya di atas tempat tidurnya telah berubah menjadi seekor hama raksasa yang mengerikan.",
        philologicalNote:
          "Mempertahankan kata 'hama' agar tidak memaksa pembaca membayangkan satu spesies kecoak tertentu sesuai larangan Kafka kepada Kurt Wolff tahun 1915.",
      },
    ],
  },
  {
    id: "tr-02-process",
    workTitle: "Der Process (1914 sampai 1915)",
    passageLabel: "Kalimat pembuka tentang penangkapan Josef K.",
    germanOriginal:
      "Jemand mußte Josef K. verleumdet haben, denn ohne daß er etwas Böses getan hätte, wurde er eines Morgens verhaftet.",
    variants: [
      {
        translatorAndYear: "Willa & Edwin Muir (1937, Inggris)",
        language: "Inggris Klasik",
        rendering:
          "Someone must have been telling lies about Joseph K., for without having done anything wrong he was arrested one fine morning.",
        philologicalNote:
          "Penambahan kata sifat 'fine' ('one fine morning') tidak ada dalam naskah Jerman Kafka; gaya asli Kafka jauh lebih kering, kaku, dan hukum-sentris.",
      },
      {
        translatorAndYear: "Breon Mitchell (1998, berbasis Kritische Ausgabe)",
        language: "Inggris Kritis",
        rendering:
          "Someone must have slandered Josef K., for one morning, without having done anything truly wrong, he was arrested.",
        philologicalNote:
          "Mempertahankan ejaan asli 'Josef' dan memilih kata hukum 'slandered' untuk 'verleumdet' (memfitnah), serta menjaga nada subjungtif ragu ('hätte').",
      },
      {
        translatorAndYear: "Terjemahan Filologis Arsip Ini (Bahasa Indonesia)",
        language: "Bahasa Indonesia",
        rendering:
          "Seseorang pastilah telah memfitnah Josef K., sebab tanpa ia berbuat sesuatu yang jahat, pada suatu pagi ia pun ditangkap.",
        philologicalNote:
          "Menjaga kata 'memfitnah' (verleumdet) dan konstruksi ragu bahwa kalimat ini bisa dibaca sebagai pikiran subjektif Josef K. sendiri, bukan jaminan kepolosan mutlak dari narator.",
      },
    ],
  },
  {
    id: "tr-03-gesetz",
    workTitle: "Vor dem Gesetz (1915)",
    passageLabel: "Penyingkapan penutup sang Penjaga Gerbang",
    germanOriginal:
      "Hier konnte niemand sonst Einlaß erhalten, denn dieser Eingang war nur für dich bestimmt. Ich gehe jetzt und schließe ihn.",
    variants: [
      {
        translatorAndYear: "Willa & Edwin Muir (1937, Inggris)",
        language: "Inggris Klasik",
        rendering:
          "No one else could ever be admitted here, since this gate was made only for you. I am now going to shut it.",
        philologicalNote:
          "Memakai kata 'gate' yang dramatis untuk 'Eingang' (pintu masuk), meski dalam bahasa Jerman kata itu lebih netral dan administratif.",
      },
      {
        translatorAndYear: "Terjemahan Filologis Arsip Ini (Bahasa Indonesia)",
        language: "Bahasa Indonesia",
        rendering:
          "Tak seorang pun lain dapat memperoleh izin masuk di sini, sebab pintu masuk ini diperuntukkan semata-mata bagimu. Aku pergi sekarang dan menutupnya.",
        philologicalNote:
          "Mempertahankan ketegangan antara istilah prosedural 'Einlaß erhalten' (memperoleh izin masuk) dan sapaan personal intim 'für dich' (khusus untukmu).",
      },
    ],
  },
];
