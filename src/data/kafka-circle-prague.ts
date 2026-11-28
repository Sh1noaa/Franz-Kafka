/**
 * Lingkaran Manusia Franz Kafka (1883 sampai 1924): 14 Tokoh Historis Utama
 * Memperlihatkan jaringan keluarga, sahabat sastra, koresponden cinta, dan kolega
 * yang membentuk kehidupan nyata dan pantulan tokoh-tokoh fiksi Kafka.
 */

export type CircleRoleGroup =
  | "keluarga"
  | "lingkaran-praha"
  | "koresponden-cinta"
  | "penerbit-dan-rekan";

export interface PragueCirclePerson {
  id: string;
  name: string;
  lifespan: string;
  group: CircleRoleGroup;
  relationToKafka: string;
  biographicalPortrait: string;
  literaryImprint: string;
  historicalFate: string;
}

export const CIRCLE_GROUP_LABELS: Record<CircleRoleGroup, string> = {
  keluarga: "Keluarga Kafka",
  "lingkaran-praha": "Lingkaran Sastra Praha",
  "koresponden-cinta": "Koresponden & Pasangan",
  "penerbit-dan-rekan": "Penerbit, Kantor & Masa Akhir",
};

export const PRAGUE_CIRCLE_PEOPLE: PragueCirclePerson[] = [
  {
    id: "per-01-brod",
    name: "Max Brod",
    lifespan: "1884 sampai 1968",
    group: "lingkaran-praha",
    relationToKafka: "Sahabat terdekat sejak 1902, pengarang, dan pelaksana warisan naskah",
    biographicalPortrait:
      "Sastrawan, kritikus musik, dan intelektual Zionis terkemuka di Praha yang mengenali kejeniusan Kafka sejak masa mahasiswa. Meskipun sifat mereka bertolak belakang (Brod terbuka, lincah, dan produktif; Kafka pendiam dan peragu), keduanya bertemu hampir setiap hari selama dua puluh tahun.",
    literaryImprint:
      "Menyelamatkan dan menyunting Der Process, Das Schloss, Der Verschollene, Aforisme Zürau, serta menulis biografi pertama Kafka (1937).",
    historicalFate:
      "Lolos dari Praha dengan kereta terakhir pada 14 Maret 1939 membawa koper naskah Kafka, menetap di Tel Aviv sebagai dramaturg Teater Habima hingga wafat 1968.",
  },
  {
    id: "per-02-hermann",
    name: "Hermann Kafka",
    lifespan: "1852 sampai 1931",
    group: "keluarga",
    relationToKafka: "Ayah kandung, pemilik toko grosir barang fesyen di Praha",
    biographicalPortrait:
      "Lahir dari keluarga tukang daging miskin di desa Osek, Bohemia Selatan, ia mendaki tangga sosial kelas menengah Praha melalui kerja fisik keras, tekad baja, dan suara menggelegar. Ia bangga atas keberhasilan materi keluarganya namun gagal memahami kepekaan sastra putra sulungnya.",
    literaryImprint:
      "Menjadi arketipe kuasa patriarkal yang melatarbelakangi Brief an den Vater, ayah dalam Das Urteil, serta Tuan Samsa dalam Die Verwandlung.",
    historicalFate:
      "Wafat pada 1931 di Praha dan dimakamkan bersama Franz serta istrinya Julie di Pemakaman Yahudi Baru Olšany.",
  },
  {
    id: "per-03-julie",
    name: "Julie Kafka (née Löwy)",
    lifespan: "1856 sampai 1934",
    group: "keluarga",
    relationToKafka: "Ibu kandung",
    biographicalPortrait:
      "Berasal dari keluarga pedagang bir terpelajar asal Poděbrady yang melahirkan para cendekiawan, dokter, dan eksentrik. Meski lembut dan penyayang, kesetiaan totalnya pada suami membuat ia selalu berperan sebagai penengah tanpa pernah mampu membela ruang batin Franz secara otonom.",
    literaryImprint:
      "Penerima titipan naskah Brief an den Vater yang memilih mengembalikannya kepada Franz demi menjaga keutuhan keluarga.",
    historicalFate:
      "Wafat di Praha pada 1934, lima tahun sebelum pendudukan Nazi.",
  },
  {
    id: "per-04-ottla",
    name: "Ottilie 'Ottla' Kafka",
    lifespan: "1892 sampai 1943",
    group: "keluarga",
    relationToKafka: "Adik perempuan bungsu dan sekutu terdekat Franz",
    biographicalPortrait:
      "Pribadi mandiri yang berani melawan dominasi ayahnya dengan memilih sekolah pertanian dan menikahi seorang pengacara Ceko non-Yahudi, Josef David. Ia menyewakan rumah mungil Lorong Emas No. 22 untuk Franz dan merawatnya delapan bulan di desa Zürau.",
    literaryImprint:
      "Tanpa ketenangan rumah sewaan dan peternakan Ottla, Ein Landarzt dan 109 Aforisme Zürau mungkin tak pernah lahir.",
    historicalFate:
      "Bercerai secara formal demi melindungi suami dan anak-anaknya dari hukum rasial Nazi, dideportasi ke Theresienstadt, lalu secara sukarela mendampingi anak-anak Polandia menuju Auschwitz dan gugur pada Oktober 1943.",
  },
  {
    id: "per-05-felice",
    name: "Felice Bauer",
    lifespan: "1887 sampai 1960",
    group: "koresponden-cinta",
    relationToKafka: "Eksekutif bisnis di Berlin, dua kali bertunangan dengan Kafka (1914 dan 1917)",
    biographicalPortrait:
      "Perempuan modern yang cekatan, praktis, dan mandiri secara ekonomi di perusahaan mesin dikte Carl Lindström di Berlin. Selama lima tahun ia menerima lebih dari lima ratus surat dan kartu pos dari Franz yang memicu konflik antara kerinduan rumah tangga dan isolasi penulis.",
    literaryImprint:
      "Katalisator utama malam kelahiran Das Urteil, Die Verwandlung, serta sidang pemutusan pertunangan di Askanischer Hof yang melahirkan Der Process.",
    historicalFate:
      "Menikah dengan pengusaha Berlin pada 1919, beremigrasi ke Swiss lalu Amerika Serikat pada 1936, dan menjual surat-surat Kafka kepada Schocken Books pada 1955 demi biaya pengobatan.",
  },
  {
    id: "per-06-milena",
    name: "Milena Jesenská",
    lifespan: "1896 sampai 1944",
    group: "koresponden-cinta",
    relationToKafka: "Jurnalis Ceko, penerjemah pertama karya Kafka, dan koresponden 1920 sampai 1923",
    biographicalPortrait:
      "Intelektual dan jurnalis Ceko paling cemerlang di generasinya, berwatak berani, hangat, dan tajam secara politik. Ia menerjemahkan cerita-cerita Kafka ke bahasa Ceko dan langsung memahami inti kejujuran radikal Kafka melampaui semua orang lain.",
    literaryImprint:
      "Penerima surat-surat paling intim Kafka (Briefe an Milena), penjaga sementara buku harian Kafka, serta penulis obituari paling mengharukan tentang Kafka di harian Národní listy (6 Juni 1924).",
    historicalFate:
      "Aktif dalam gerakan bawah tanah anti-Nazi menyelamatkan pengungsi Yahudi dan penerbang Ceko, ditangkap Gestapo 1939, dan wafat di kamp konsentrasi Ravensbrück pada 17 Mei 1944; diakui Yad Vashem sebagai 'Righteous Among the Nations'.",
  },
  {
    id: "per-07-dora",
    name: "Dora Diamant",
    lifespan: "1898 sampai 1952",
    group: "koresponden-cinta",
    relationToKafka: "Pasangan hidup tahun terakhir di Berlin-Steglitz dan perawat di Kierling (1923 sampai 1924)",
    biographicalPortrait:
      "Lahir dari keluarga Hasidik Polandia yang taat, ia memberontak menuju Berlin dan bekerja di perkemahan anak-anak Yahudi di Laut Baltik tempat ia bertemu Kafka pada Juli 1923. Kehangatan dan keberaniannya membuat Kafka berani meninggalkan Praha untuk pertama kali dalam hidupnya.",
    literaryImprint:
      "Mendampingi penulisan Der Bau dan Josefine serta menjaga Kafka setiap jam hingga napas terakhirnya di Kierling.",
    historicalFate:
      "Buku catatan Kafka yang disimpannya disita Gestapo pada 1933; sempat mengungsi ke Uni Soviet lalu lolos ke London pada 1939 dan wafat di sana pada 1952.",
  },
  {
    id: "per-08-weltsch",
    name: "Felix Weltsch",
    lifespan: "1884 sampai 1964",
    group: "lingkaran-praha",
    relationToKafka: "Filsuf, pustakawan universitas, dan anggota Lingkaran Praha Kecil",
    biographicalPortrait:
      "Sahabat sejak masa sekolah dan kuliah, editor mingguan Selbstwehr (yang menerbitkan Vor dem Gesetz pada 1915), serta filsuf penulis teori kehendak bebas dan humor.",
    literaryImprint:
      "Menulis studi penting 'Religion und Humor im Leben und Werk Franz Kafkas' (1957) yang menegaskan unsur komik-filosofis dalam karya sahabatnya.",
    historicalFate:
      "Berhasil melarikan diri bersama Max Brod pada Maret 1939 menuju Palestina dan menjadi pustakawan senior di Universitas Ibrani Yerusalem.",
  },
  {
    id: "per-09-baum",
    name: "Oskar Baum",
    lifespan: "1883 sampai 1941",
    group: "lingkaran-praha",
    relationToKafka: "Novelis, pianis tunanetra, dan anggota Lingkaran Praha Kecil",
    biographicalPortrait:
      "Kehilangan penglihatan sejak usia sebelas tahun akibat perkelahian jalanan di Praha, namun tumbuh menjadi penulis, kritikus musik, dan tuan rumah pertemuan sastra Minggu sore tempat Kafka kerap membacakan naskah-naskah barunya.",
    literaryImprint:
      "Rumahnya di Praha menjadi ruang uji akustik bagi bab-bab awal Der Process dan Die Verwandlung sebelum diterbitkan.",
    historicalFate:
      "Wafat di Praha pada Maret 1941 setelah operasi medis darurat sebelum rencana deportasi Nazi terhadap komunitas Yahudi Praha dilaksanakan.",
  },
  {
    id: "per-10-pollak",
    name: "Oskar Pollak",
    lifespan: "1883 sampai 1915",
    group: "lingkaran-praha",
    relationToKafka: "Sahabat karib masa Gymnasium dan sejarawan seni Barok",
    biographicalPortrait:
      "Teman diskusi intelektual pertama Kafka yang mengenalkannya pada majalah seni Der Kunstwart dan menerima surat-surat masa muda terpenting Kafka, termasuk kalimat 'Ibu kecil Praha memiliki cakar' dan 'kapak bagi lautan beku'.",
    literaryImprint:
      "Tanpa korespondensi awal dengan Pollak (1902 sampai 1904), kita hampir tak memiliki dokumen tentang pembentukan estetika awal Kafka.",
    historicalFate:
      "Gugur sebagai prajurit di front Sungai Isonzo dalam Perang Dunia I pada 11 Juni 1915 dalam usia 31 tahun.",
  },
  {
    id: "per-11-loewy",
    name: "Jizchak Löwy",
    lifespan: "1887 sampai 1942",
    group: "lingkaran-praha",
    relationToKafka: "Aktor teater Yiddish asal Warsawa dan guru budaya Yahudi Timur bagi Kafka",
    biographicalPortrait:
      "Pimpinan rombongan teater Yiddish keliling yang tampil di Kafe Savoy Praha pada musim gugur 1911. Persahabatan intens mereka membuat Kafka mengenal sastra, legenda, dan vitalitas bahasa Yiddish.",
    literaryImprint:
      "Mengilhami pidato Kafka tentang bahasa Yiddish (1912) serta kepekaan teatrikal gestur tubuh yang kelak dianalisis Walter Benjamin.",
    historicalFate:
      "Kembali ke Warsawa, terperangkap di Ghetto Warsawa pada Perang Dunia II, dan dibunuh Nazi di kamp pemusnahan Treblinka pada 1942.",
  },
  {
    id: "per-12-klopstock",
    name: "Robert Klopstock",
    lifespan: "1899 sampai 1972",
    group: "penerbit-dan-rekan",
    relationToKafka: "Mahasiswa kedokteran Hongaria, sahabat muda, dan perawat di Kierling",
    biographicalPortrait:
      "Bertemu Kafka pada 1921 di sanatorium Matliary saat keduanya dirawat karena tuberkulosis. Kafka sangat menghargai kejernihan intelektualnya dan berkirim surat tentang 'Abraham yang lain' kepadanya.",
    literaryImprint:
      "Mendampingi Dora Diamant merawat Kafka pada bulan-bulan terakhir di Wina dan Kierling, serta menjadi penerima banyak lembar percakapan bisu (Gesprächsblätter).",
    historicalFate:
      "Menjadi dokter bedah paru terkemuka, beremigrasi ke Amerika Serikat pada 1938, dan mengajar di New York hingga wafat 1972.",
  },
  {
    id: "per-13-wolff",
    name: "Kurt Wolff",
    lifespan: "1887 sampai 1963",
    group: "penerbit-dan-rekan",
    relationToKafka: "Penerbit utama karya ekspresionis Jerman di Leipzig dan Munich",
    biographicalPortrait:
      "Penerbit visioner yang meyakini mutu prosa Kafka bahkan ketika penjualannya sangat rendah, menerbitkan Der Heizer, Die Verwandlung, Das Urteil, In der Strafkolonie, dan Ein Landarzt.",
    literaryImprint:
      "Menghormati tuntutan ketat Kafka soal ukuran huruf besar dan larangan menggambar serangga di sampul Die Verwandlung.",
    historicalFate:
      "Beremigrasi ke Amerika Serikat pada 1941 dan mendirikan Pantheon Books di New York yang kelak menerbitkan banyak karya sastra Eropa bagi pembaca berbahasa Inggris.",
  },
  {
    id: "per-14-marschner",
    name: "Dr. Robert Marschner",
    lifespan: "1865 sampai 1934",
    group: "penerbit-dan-rekan",
    relationToKafka: "Direktur Lembaga Asuransi Kecelakaan Pekerja Kerajaan Bohemia (AUVA)",
    biographicalPortrait:
      "Ahli hukum sosial progresif yang merekrut Franz Kafka pada 1908, sangat mengagumi kejernihan bahasa laporan hukumnya, dan melindunginya dari tuntutan wajib militer pada Perang Dunia I agar ia tetap bertugas di Praha.",
    literaryImprint:
      "Pengalaman bekerja di bawah sistem administratif modern Marschner memberikan Kafka pemahaman langsung tentang prosedur, klasifikasi risiko, dan keadilan industrial.",
    historicalFate:
      "Pensiun dari lembaga asuransi Praha pada masa Republik Cekoslowakia pertama dan tetap dikenang sebagai pelindung karier profesional Kafka.",
  },
];
