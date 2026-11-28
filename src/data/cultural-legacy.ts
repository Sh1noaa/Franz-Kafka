/**
 * Warisan Kultural Franz Kafka di Sastra Dunia, Sinema, dan Musik Abad ke-20 & ke-21
 * Seluruh karya, sutradara, komponis, dan tahun rilis terverifikasi secara historis.
 */

export type CulturalMedium = "sastra-dunia" | "sinema" | "musik-dan-opera";

export interface CulturalLegacyEntry {
  id: string;
  code: string;
  medium: CulturalMedium;
  creatorName: string;
  originCountry: string;
  workTitle: string;
  year: string;
  connectionToKafka: string;
  analyticalNote: string;
  echoedKafkaWork: string;
}

export const CULTURAL_MEDIUM_LABELS: Record<CulturalMedium, string> = {
  "sastra-dunia": "Sastra Dunia",
  sinema: "Sinema & Animasi",
  "musik-dan-opera": "Musik & Opera",
};

export const CULTURAL_LEGACY_ENTRIES: CulturalLegacyEntry[] = [
  {
    id: "leg-01-borges",
    code: "WAR-01",
    medium: "sastra-dunia",
    creatorName: "Jorge Luis Borges",
    originCountry: "Argentina",
    workTitle: "Kafka y sus precursores (Kafka dan Para Pendahulunya)",
    year: "1951",
    connectionToKafka:
      "Borges menerjemahkan cerpen-cerpen Kafka ke bahasa Spanyol sejak 1938 dan merumuskan esai terkenal bahwa setiap penulis besar menciptakan para pendahulunya sendiri: baru sesudah membaca Kafka kita melihat unsur 'Kafkaesque' pada paradoks Zeno, Han Yu, dan Kierkegaard.",
    analyticalNote:
      "Esai pendek Borges mengubah sejarah teori sastra modern dengan menunjukkan bahwa pengaruh tidak hanya bergerak maju dalam waktu, melainkan mengubah cara kita membaca masa lalu.",
    echoedKafkaWork: "Beim Bau der chinesischen Mauer & Vor dem Gesetz",
  },
  {
    id: "leg-02-marquez",
    code: "WAR-02",
    medium: "sastra-dunia",
    creatorName: "Gabriel García Márquez",
    originCountry: "Kolombia",
    workTitle: "Cien años de soledad (Seratus Tahun Kesunyian) & memoar Vivir para contarla",
    year: "1967 / 2002",
    connectionToKafka:
      "García Márquez berulang kali mengenang bahwa malam ketika ia berusia tujuh belas tahun di Bogotá dan membaca kalimat pembuka Die Verwandlung, ia tersentak sadar bahwa sastra boleh memperlakukan peristiwa mustahil dengan nada senormal laporan berita.",
    analyticalNote:
      "Nada datar dan tenang Kafka ketika Gregor bangun sebagai hama menjadi salah satu kunci lahirnya Realisme Magis Amerika Latin.",
    echoedKafkaWork: "Die Verwandlung (1915)",
  },
  {
    id: "leg-03-kobo-abe",
    code: "WAR-03",
    medium: "sastra-dunia",
    creatorName: "Kobo Abe",
    originCountry: "Jepang",
    workTitle: "Suna no Onna (Perempuan di Bukit Pasir)",
    year: "1962",
    connectionToKafka:
      "Seorang entomolog yang terjebak di dasar lubang pasir sebuah desa terpencil dan dipaksa menyekop pasir tanpa henti demi mempertahankan rumah yang mengurungnya merupakan perpanjangan langsung dari absurditas ruang tertutup Kafka.",
    analyticalNote:
      "Abe menggabungkan logika ilmiah yang dingin dengan keterperangkapan birokratis dan eksistensial masyarakat pascaperang Jepang.",
    echoedKafkaWork: "Das Schloss & Der Bau",
  },
  {
    id: "leg-04-murakami",
    code: "WAR-04",
    medium: "sastra-dunia",
    creatorName: "Haruki Murakami",
    originCountry: "Jepang",
    workTitle: "Umibe no Kafuka (Kafka on the Shore) & Samsa in Love",
    year: "2002 / 2013",
    connectionToKafka:
      "Selain menamai protagonis remaja pelariannya 'Kafka Tamura', Murakami menulis cerpen 'Samsa in Love' (2013) yang membalik premis Die Verwandlung: seekor serangga bangun suatu pagi dan mendapati dirinya berubah menjadi manusia bernama Gregor Samsa.",
    analyticalNote:
      "Murakami juga menerima Penghargaan Franz Kafka di Praha pada 2006 dan dalam pidato penerimaannya memuji mesin imajinasi Kafka yang tak lekang oleh abad.",
    echoedKafkaWork: "Die Verwandlung & In der Strafkolonie",
  },
  {
    id: "leg-05-coetzee",
    code: "WAR-05",
    medium: "sastra-dunia",
    creatorName: "J. M. Coetzee",
    originCountry: "Afrika Selatan / Australia",
    workTitle: "Life & Times of Michael K & Waiting for the Barbarians",
    year: "1980 / 1983",
    connectionToKafka:
      "Inisial tokoh Michael K., tubuh kurus yang menolak makan di kamp penahanan negara, serta pejabat perbatasan yang menanti suku barbar tak terlihat menautkan langsung politik apartheid dan kekuasaan kolonial dengan dunia Kafka.",
    analyticalNote:
      "Coetzee juga menulis esai akademik mendalam mengenai sintaksis waktu dalam Der Bau, menganalisis bagaimana tata bahasa Jerman Kafka membangun ketegangan psikologis.",
    echoedKafkaWork: "Ein Hungerkünstler, Beim Bau der chinesischen Mauer & Der Bau",
  },
  {
    id: "leg-06-saramago",
    code: "WAR-06",
    medium: "sastra-dunia",
    creatorName: "José Saramago",
    originCountry: "Portugal",
    workTitle: "Todos os Nomes (Semua Nama)",
    year: "1997",
    connectionToKafka:
      "Mengisahkan Senhor José, juru tulis rendahan di Kantor Catatan Sipil Pusat yang terobsesi melacak arsip satu perempuan tak dikenal di tengah lautan rak kartu nama orang hidup dan orang mati.",
    analyticalNote:
      "Arsitektur kantor catatan sipil Saramago yang berdebu, tak berujung, dan penuh hierarki adalah keturunan langsung dari ruang kepaniteraan loteng dalam Der Process.",
    echoedKafkaWork: "Der Process & Das Schloss",
  },
  {
    id: "leg-07-beckett",
    code: "WAR-07",
    medium: "sastra-dunia",
    creatorName: "Samuel Beckett",
    originCountry: "Irlandia / Prancis",
    workTitle: "En attendant Godot (Menunggu Godot) & Trilogi Molloy",
    year: "1952",
    connectionToKafka:
      "Penantian tanpa ujung akan otoritas atau utusan yang tak pernah tiba serta pasangan tokoh konyol yang terjebak dalam komedi gelap eksistensial meneruskan jalur yang dirintis Kafka ke panggung teater absurd.",
    analyticalNote:
      "Beckett sendiri pernah membandingkan dirinya dengan Kafka dalam wawancara 1956: menurutnya, bahasa Kafka masih terasa tenang seperti permukaan cermin di atas kengerian, sedangkan bahasanya sendiri memilih runtuh berantakan.",
    echoedKafkaWork: "Vor dem Gesetz & Das Schloss",
  },
  {
    id: "leg-08-sebald",
    code: "WAR-08",
    medium: "sastra-dunia",
    creatorName: "W. G. Sebald",
    originCountry: "Jerman / Inggris",
    workTitle: "Schwindel. Gefühle (Vertigo)",
    year: "1990",
    connectionToKafka:
      "Bab berjudul 'Dr. K.s Badereise nach Riva' menelusuri ulang perjalanan nyata Dr. Franz Kafka ke Wina, Venesia, dan sanatorium Riva del Garda pada 1913 dengan perpaduan sejarah arsip, fotografi lama, dan melankolia Eropa Tengah.",
    analyticalNote:
      "Sebald membaca Kafka sebagai saksi terakhir dunia Eropa Tengah sebelum kehancuran dua perang dunia.",
    echoedKafkaWork: "Der Jäger Gracchus & Reisetagebücher 1913",
  },
  {
    id: "leg-09-buzzati",
    code: "WAR-09",
    medium: "sastra-dunia",
    creatorName: "Dino Buzzati",
    originCountry: "Italia",
    workTitle: "Il deserto dei Tartari (Gurun Tartar)",
    year: "1940",
    connectionToKafka:
      "Letnan Giovanni Drogo menghabiskan seluruh masa mudanya hingga menua di Benteng Bastiani menunggu serangan musuh dari gurun utara yang tak kunjung datang, cerminan langsung penantian pria desa di depan Gerbang Hukum.",
    analyticalNote:
      "Novel klasik Italia ini mengubah birokrasi militer dan penantian kosong menjadi alegori paling menyayat tentang berlalunya waktu manusia.",
    echoedKafkaWork: "Vor dem Gesetz & Beim Bau der chinesischen Mauer",
  },
  {
    id: "leg-10-welles",
    code: "WAR-10",
    medium: "sinema",
    creatorName: "Orson Welles",
    originCountry: "Amerika Serikat / Prancis",
    workTitle: "The Trial (Le Procès), dibintangi Anthony Perkins",
    year: "1962",
    connectionToKafka:
      "Adaptasi sinematik paling termasyhur atas Der Process, direkam di bekas stasiun kereta raksasa Gare d'Orsay Paris dan Zagreb, dibuka langsung dengan animasi layar jarum karya Alexandre Alexeieff atas parabel Vor dem Gesetz.",
    analyticalNote:
      "Welles menerjemahkan rasa sesak koridor dan ketimpangan skala birokrasi lewat sudut kamera lebar ekstrem dan arsitektur modernis yang mengerdilkan tubuh manusia.",
    echoedKafkaWork: "Der Process & Vor dem Gesetz",
  },
  {
    id: "leg-11-soderbergh",
    code: "WAR-11",
    medium: "sinema",
    creatorName: "Steven Soderbergh",
    originCountry: "Amerika Serikat",
    workTitle: "Kafka (dibintangi Jeremy Irons)",
    year: "1991",
    connectionToKafka:
      "Film hitam-putih bergaya ekspresionis yang memadukan biografi nyata Franz Kafka sebagai pegawai asuransi di Praha tahun 1919 dengan elemen fiksi dari Der Process dan Das Schloss.",
    analyticalNote:
      "Direkam langsung di jalanan batu Praha tak lama setelah Revolusi Beludru 1989, menghidupkan kembali atmosfer lorong berkabut Kota Tua dan Hradčany.",
    echoedKafkaWork: "Biografi Praha, Der Process & Das Schloss",
  },
  {
    id: "leg-12-haneke",
    code: "WAR-12",
    medium: "sinema",
    creatorName: "Michael Haneke",
    originCountry: "Austria",
    workTitle: "Das Schloß (dibintangi Ulrich Mühe)",
    year: "1997",
    connectionToKafka:
      "Adaptasi paling setia terhadap teks Das Schloss karya Kafka: Haneke menolak menciptakan akhir cerita buatan dan bahkan memutus layar seketika tepat di tengah kalimat tempat manuskrip asli Kafka berhenti.",
    analyticalNote:
      "Penggunaan narator suara datar yang membacakan prosa asli Kafka menjaga irama dingin dan kelelahan musim dingin desa Bohemia tanpa melodrama Hollywood.",
    echoedKafkaWork: "Das Schloss (1922)",
  },
  {
    id: "leg-13-yamamura",
    code: "WAR-13",
    medium: "sinema",
    creatorName: "Koji Yamamura",
    originCountry: "Jepang",
    workTitle: "Inaka Isha (Franz Kafka's A Country Doctor)",
    year: "2007",
    connectionToKafka:
      "Film animasi pendek pemenang berbagai festival internasional yang menerjemahkan distorsi ruang dan waktu mimpi buruk Ein Landarzt melalui garis gambar tangan yang terus melentur dan berubah proporsi.",
    analyticalNote:
      "Membuktikan bahwa medium animasi ekspresif sangat cocok menangkap logika mimpi surealis Kafka tanpa harus terjebak realisme harfiah.",
    echoedKafkaWork: "Ein Landarzt (1919)",
  },
  {
    id: "leg-14-kurtag",
    code: "WAR-14",
    medium: "musik-dan-opera",
    creatorName: "György Kurtág",
    originCountry: "Hongaria",
    workTitle: "Kafka-Fragmente, Op. 24 (untuk Soprano dan Biola)",
    year: "1985 sampai 1987",
    connectionToKafka:
      "Siklus empat puluh miniatur musikal yang memilih empat puluh potongan pendek dari buku harian, surat, dan Aforisme Zürau Kafka, berlangsung antara beberapa detik hingga beberapa menit per fragmen.",
    analyticalNote:
      "Dianggap salah satu mahakarya musik kamar akhir abad ke-20 karena ketajaman penghematannya sejajar sempurna dengan kepadatan kalimat Kafka.",
    echoedKafkaWork: "Tagebücher, Briefe & Aforisme Zürau",
  },
  {
    id: "leg-15-glass",
    code: "WAR-15",
    medium: "musik-dan-opera",
    creatorName: "Philip Glass",
    originCountry: "Amerika Serikat",
    workTitle: "In the Penal Colony (Opera Kamar)",
    year: "2000",
    connectionToKafka:
      "Opera kamar untuk kuartet gesek dan penyanyi (libretto Rudolph Wurlitzer) yang mengubah ketegangan antara Sang Perwira dan Penjelajah di depan mesin eksekusi menjadi ritme repetitif minimalis yang menghipnotis.",
    analyticalNote:
      "Pola musik berulang Philip Glass secara langsung menggemakan putaran mekanis jarum mesin garu yang terus bekerja meski keyakinan moral di baliknya telah runtuh.",
    echoedKafkaWork: "In der Strafkolonie (1914)",
  },
  {
    id: "leg-16-norgard",
    code: "WAR-16",
    medium: "musik-dan-opera",
    creatorName: "Poul Ruders & Aribert Reimann",
    originCountry: "Denmark / Jerman",
    workTitle: "Kafka's Trial (2005) & Das Schloß (1992)",
    year: "1992 dan 2005",
    connectionToKafka:
      "Dua adaptasi opera besar Eropa modern: Aribert Reimann menggarap Das Schloß untuk Bayerische Staatsoper Munich, sementara Poul Ruders menyatukan alur Der Process dengan peristiwa biografis nyata Kafka di Kopenhagen.",
    analyticalNote:
      "Menunjukkan daya tahan dramatis dialog-dialog Kafka ketika dipindahkan ke panggung musik orkestra besar.",
    echoedKafkaWork: "Der Process & Das Schloss",
  },
];
