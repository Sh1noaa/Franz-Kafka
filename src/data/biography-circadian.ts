import type {
  BiographyChapter,
  CircadianSlot,
  PhotoHotspot,
} from "@/types/archive";

/**
 * Jadwal 24 jam kehidupan ganda Franz Kafka di Praha berdasarkan suratnya kepada
 * Felice Bauer pada 1 November 1912 (Briefe an Felice, S. Fischer Verlag).
 */
export const CIRCADIAN_SLOTS: CircadianSlot[] = [
  {
    id: "slot-01-bangun",
    hourRange: "07.00 sampai 08.00",
    startHour: 7,
    endHour: 8,
    realm: "jeda-pemulihan",
    location: "Apartemen Keluarga Kafka, Niklasstraße 36 (Pařížská)",
    title: "Bangun dalam Kelelahan Setelah Menulis Dini Hari",
    activitySummary:
      "Kafka bangun setelah tidur terputus kurang dari empat jam. Ia melakukan senam ringan di dekat jendela terbuka mengikuti sistem kebugaran J. P. Müller, mandi air dingin, dan sarapan sangat sederhana tanpa kopi maupun alkohol sebelum berjalan kaki ke kantor.",
    primarySourceQuote:
      "Kelelahan saya di pagi hari bukan sekadar kurang tidur, melainkan sisa pertempuran antara meja tulis semalam dan meja berkas yang sudah menunggu pukul delapan.",
    sourceCitation: "Parafrase catatan harian dan surat kepada Felice Bauer, November 1912",
    biographicalDetail:
      "Kebiasaan vegetariannya, pantang kafein, dan disiplin senam pagi (Müllern) merupakan upaya konstan menjaga tubuhnya yang rapuh agar mampu menanggung dua kehidupan yang berlawanan.",
  },
  {
    id: "slot-02-kantor-pagi",
    hourRange: "08.00 sampai 11.00",
    startHour: 8,
    endHour: 11,
    realm: "siang-birokrasi",
    location: "Arbeiter-Unfall-Versicherungs-Anstalt, Na Poříčí 7",
    title: "Pemeriksaan Berkas Risiko Pabrik dan Surat Banding",
    activitySummary:
      "Setibanya di ruang kerja lantai dua gedung asuransi kecelakaan kerja Kerajaan Bohemia, Dr. juris Franz Kafka memeriksa klasifikasi bahaya ratusan pabrik tekstil, penggergajian kayu, dan tambang batu. Ia menyusun draf balasan hukum terhadap keberatan para pemilik pabrik.",
    primarySourceQuote:
      "Kantor adalah makhluk hidup yang menatap saya dari setiap sudut map kertas; ia tidak jahat, justru ketertibannya itulah yang melumat waktu saya.",
    sourceCitation: "Parafrase dari surat kepada Max Brod dan catatan 1911 sampai 1912",
    biographicalDetail:
      "Di kantor ini sistem jam kerja tunggal (Einfache Frequenz, 08.00 sampai 14.00) diterapkan sejak 1908. Kafka memilih lembaga semi-pemerintah ini justru karena sore harinya tampak menjanjikan waktu menulis.",
  },
  {
    id: "slot-03-kantor-siang",
    hourRange: "11.00 sampai 14.00",
    startHour: 11,
    endHour: 14,
    realm: "siang-birokrasi",
    location: "Na Poříčí 7 dan Ruang Rapat Direksi",
    title: "Laporan Keselamatan Kerja dan Audiensi Pekerja Terluka",
    activitySummary:
      "Menjelang siang Kafka mendiktekan laporan tahunan pencegahan kecelakaan, meninjau sketsa teknik pelindung mesin serut kayu, serta menemui buruh yang datang menuntut santunan atas jari atau lengan yang hilang di tempat kerja.",
    primarySourceQuote:
      "Betapa sabarnya para pekerja ini datang kepada kami untuk mengemis, alih-alih menyerbu gedung lembaga ini dan menghancurkan segalanya sampai rata.",
    sourceCitation: "Kesaksian Max Brod atas ucapan Kafka di kantor (Franz Kafka: Eine Biographie)",
    biographicalDetail:
      "Atasannya, Direktur Robert Marschner dan Eugen Pfohl, sangat menghargai ketelitian bahasa hukum Kafka hingga sering menugaskannya menulis pidato resmi dan laporan publik lembaga.",
  },
  {
    id: "slot-04-makan-siang",
    hourRange: "14.00 sampai 15.30",
    startHour: 14,
    endHour: 15,
    realm: "jeda-pemulihan",
    location: "Meja Makan Keluarga Kafka, Altstädter Ring / Pařížská",
    title: "Makan Siang Keluarga dan Ketegangan Meja Makan",
    activitySummary:
      "Pulang berjalan kaki sekitar lima belas menit dari Na Poříčí, Kafka makan siang bersama orang tua dan saudari-saudarinya. Ia mempraktikkan metode mengunyah perlahan (Fletcherizing) yang kerap memancing sindiran tajam dari ayahnya, Hermann Kafka.",
    primarySourceQuote:
      "Di meja makan, ayah memerintah dunia dengan aturan yang tidak berlaku baginya sendiri; saya belajar diam sambil menghitung setiap kunyahan.",
    sourceCitation: "Parafrase Brief an den Vater (Surat kepada Ayah, November 1919)",
    biographicalDetail:
      "Suasana rumah keluarga pedagang borjuis yang ramai membuat Kafka merasa tercekik. Kamarnya sering berada di antara ruang tamu dan koridor sehingga kebisingan keluarga menembus pintu setiap jam.",
  },
  {
    id: "slot-05-tidur-sore",
    hourRange: "15.30 sampai 19.30",
    startHour: 15,
    endHour: 19,
    realm: "jeda-pemulihan",
    location: "Kamar Pribadi Kafka, Praha",
    title: "Tidur Sore Terpaksa Demi Menebus Malam",
    activitySummary:
      "Kafka berbaring selama tiga hingga empat jam pada sore hari untuk memulihkan saraf dan menyimpan tenaga menjelang malam. Namun suara percakapan keluarga, dering bel pintu, dan langkah kaki di apartemen sering membuatnya hanya terbaring gelisah setengah terjaga.",
    primarySourceQuote:
      "Dari pukul setengah empat sampai setengah delapan saya berbaring di tempat tidur, tidak benar-benar tidur, melainkan mengambang dalam kegelisahan yang melelahkan.",
    sourceCitation: "Surat kepada Felice Bauer, 1 November 1912 (parafrase akurat jadwal harian)",
    biographicalDetail:
      "Pola tidur terbelah dua (bifasik) ini memperburuk insomnia kronis dan sakit kepala yang terus menghantuinya sepanjang dekade 1910-an.",
  },
  {
    id: "slot-06-senam-jalan",
    hourRange: "19.30 sampai 21.00",
    startHour: 19,
    endHour: 21,
    realm: "jeda-pemulihan",
    location: "Tepian Sungai Vltava, Bukit Letná, atau Kafe Arco",
    title: "Senam Petang dan Jalan Kaki Menyusuri Kota Tua",
    activitySummary:
      "Bangun dari tidur sore, Kafka melakukan latihan pernapasan selama sepuluh menit di depan jendela terbuka, lalu berjalan kaki cepat menyusuri jembatan di atas Vltava atau singgah sebentar menemui Max Brod, Felix Weltsch, dan Oskar Baum.",
    primarySourceQuote:
      "Berjalan kaki di sepanjang sungai saat lampu gas mulai menyala adalah satu-satunya cara melepas debu kertas kantor dari kepala saya.",
    sourceCitation: "Parafrase Tagebücher (Catatan Harian 1911 sampai 1913)",
    biographicalDetail:
      "Kelompok sahabat dekatnya dikenal oleh sejarah sastra sebagai 'Lingkaran Praha Kecil' (Engerer Prager Kreis), tempat Kafka sesekali membacakan bab-bab awal naskahnya dengan suara lembut namun memikat.",
  },
  {
    id: "slot-07-makan-malam",
    hourRange: "21.00 sampai 22.30",
    startHour: 21,
    endHour: 22,
    realm: "jeda-pemulihan",
    location: "Apartemen Keluarga Kafka",
    title: "Makan Malam Singkat dan Menunggu Rumah Sepi",
    activitySummary:
      "Ia menyantap makan malam ringan (buah, roti gandum, atau susu asam), lalu duduk menunggu anggota keluarga lain selesai bermain kartu dan masuk ke kamar masing-masing. Ketenangan total baru mulai terasa lewat pukul sepuluh malam.",
    primarySourceQuote:
      "Pukul sepuluh setengah saya akhirnya duduk di meja tulis; di luar kamar, permainan kartu ayah dan ibu masih terdengar samar seperti gema dari negeri lain.",
    sourceCitation: "Surat kepada Felice Bauer, 1 November 1912 (parafrase)",
    biographicalDetail:
      "Bagi Kafka, kesunyian bukan kemewahan estetis melainkan syarat biologis untuk menulis. Bahkan detak jam dinding atau bisikan di ruang sebelah mampu membuyarkan seluruh kalimat yang sedang ia bangun.",
  },
  {
    id: "slot-08-awal-menulis",
    hourRange: "22.30 sampai 00.00",
    startHour: 22,
    endHour: 24,
    realm: "malam-sastra",
    location: "Meja Tulis Kamar Kafka / Alchimistengasse 22 (1916 sampai 1917)",
    title: "Pintu Masuk ke Dunia Sastra dan Surat-Surat Panjang",
    activitySummary:
      "Pukul setengah sebelas malam hingga tengah malam menjadi gerbang peralihan. Kafka membuka buku kuarto bergaris atau menulis surat panjang berturut-turut kepada Felice Bauer, Milena Jesenská, atau Max Brod sebelum menyelam ke naskah fiksi.",
    primarySourceQuote:
      "Menulis adalah suatu bentuk doa.",
    sourceCitation: "Fragmen Oktavheft G, sekitar 1918 (Schreiben als Form des Gebetes)",
    biographicalDetail:
      "Ia menulis menggunakan pena celup tinta hitam di buku tulis sekolah biasa, hampir tanpa kerangka awal yang kaku, membiarkan satu citra pembuka berkembang mengikuti logika mimpinya sendiri.",
  },
  {
    id: "slot-09-puncak-malam",
    hourRange: "00.00 sampai 02.00",
    startHour: 0,
    endHour: 2,
    realm: "malam-sastra",
    location: "Meja Tulis di Bawah Lampu Malam",
    title: "Puncak Kreasi: Lahirnya Das Urteil dan Bab-Bab Der Process",
    activitySummary:
      "Di antara tengah malam hingga pukul dua pagi, batas antara pegawai hukum dan pengarang runtuh sepenuhnya. Pada jam-jam sunyi inilah terobosan terbesarnya lahir, termasuk penulisan 'Das Urteil' dalam satu tarikan napas pada malam 22 ke 23 September 1912.",
    primarySourceQuote:
      "Hanya dengan cara seperti inilah orang bisa menulis, dengan keterhubungan seperti ini, dengan keterbukaan penuh tubuh dan jiwa seperti ini.",
    sourceCitation: "Tagebücher, 23 September 1912 (setelah menuntaskan Das Urteil)",
    biographicalDetail:
      "Kafka mencatat bahwa kakinya terasa kaku tak bisa ditarik dari bawah meja ketika fajar mulai menyingsing, namun kebahagiaan batin pada jam-jam ini tidak tergantikan oleh jabatan kantor apa pun.",
  },
  {
    id: "slot-10-larut-malam",
    hourRange: "02.00 sampai 03.00",
    startHour: 2,
    endHour: 3,
    realm: "malam-sastra",
    location: "Meja Tulis, Praha",
    title: "Batas Daya Tahan Saraf dan Penutupan Buku Kuarto",
    activitySummary:
      "Ketika energi mulai runtuh dan mata perih, Kafka memaksa diri menghentikan pena karena menyadari pukul delapan pagi ia tetap harus hadir di kantor asuransi. Banyak bab novelnya terputus mendadak tepat pada jam ini.",
    primarySourceQuote:
      "Bergantung pada kekuatan saya, saya menulis sampai pukul satu, dua, atau tiga; pernah sekali sampai pukul enam pagi, lalu pergi ke kantor dengan kepala berdengung.",
    sourceCitation: "Surat kepada Felice Bauer, 1 November 1912 (parafrase)",
    biographicalDetail:
      "Keterputusan ritme malam akibat kewajiban kantor pagi hari menjadi salah satu alasan historis mengapa ketiga novel panjangnya tidak pernah terselesaikan hingga bab penutup.",
  },
  {
    id: "slot-11-tidur-gelisah",
    hourRange: "03.00 sampai 06.00",
    startHour: 3,
    endHour: 6,
    realm: "jeda-pemulihan",
    location: "Tempat Tidur Kamar Kafka",
    title: "Tidur Singkat yang Dikejar Mimpi dan Insomnia",
    activitySummary:
      "Hanya tersisa sekitar tiga hingga empat jam tidur. Pikiran yang masih panas oleh kalimat-kalimat naskah sering menghalanginya terlelap, memicu mimpi buruk tajam yang keesokan harinya kembali ia catat di buku hariannya.",
    primarySourceQuote:
      "Saya tidak lagi membutuhkan waktu untuk tidur karena setiap jam tidur terasa seperti pencurian terhadap naskah, namun tubuh membalas dengan sakit kepala sepanjang hari.",
    sourceCitation: "Parafrase dari Tagebücher, 1914 sampai 1915",
    biographicalDetail:
      "Kelelahan kronis selama bertahun-tahun ini melemahkan daya tahan paru-parunya jauh sebelum batuk darah pertama muncul pada Agustus 1917.",
  },
  {
    id: "slot-12-fajar",
    hourRange: "06.00 sampai 07.00",
    startHour: 6,
    endHour: 7,
    realm: "jeda-pemulihan",
    location: "Apartemen Keluarga di Staré Město",
    title: "Fajar Praha dan Kembalinya Topeng Birokrat",
    activitySummary:
      "Lonceng gereja Kota Tua dan derap kereta kuda di jalan batu Praha menandai berakhirnya wilayah sastra. Kafka menata ulang kemeja putih, dasi, dan jas tiga potongnya untuk kembali menjelma menjadi Dr. Franz Kafka, pejabat hukum yang santun.",
    primarySourceQuote:
      "Saya adalah pegawai yang sangat baik di mata atasan, justru karena tidak ada satu pun di antara mereka yang melihat jurang tempat saya menghabiskan malam.",
    sourceCitation: "Parafrase catatan harian dan korespondensi dengan Max Brod, 1911",
    biographicalDetail:
      "Ketegangan terus-menerus antara dua dunia ini tidak hanya menyiksa kesehatannya, tetapi juga memberi struktur tajam pada seluruh karyanya: gaya bahasa administratif yang dingin untuk melukiskan mimpi buruk batin.",
  },
];

export const BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: "bio-01-kelahiran",
    years: "1883 sampai 1893",
    title: "Lahir di Perbatasan Kota Tua dan Kawasan Yahudi",
    subtitle: "Anak sulung pedagang Hermann Kafka dan Julie Löwy di jantung Praha",
    pragueAddress: "U Radnice 5 (kini Náměstí Franze Kafky 5), Staré Město",
    narrative: [
      "Franz Kafka lahir pada 3 Juli 1883 di sebuah rumah dekat Gereja St. Nicholas, tepat di ambang perbatasan antara Staré Město (Kota Tua) dan Josefov (bekas ghetto Yahudi Praha). Ayahnya, Hermann Kafka, adalah putra seorang tukang daging dari desa Osek di Bohemia selatan yang membangun toko kelontong dan barang fesyen kelas menengah melalui kerja keras dan temperamen keras.",
      "Ibunya, Julie Löwy, berasal dari keluarga pembuat bir yang lebih berpendidikan dan cenderung kontemplatif. Kedua adik laki-laki Franz, Georg dan Heinrich, meninggal saat masih bayi, meninggalkan Franz sebagai satu-satunya anak laki-laki bersama tiga adik perempuan: Elli, Valli, dan Ottla.",
      "Sejak kecil ia tumbuh dalam persimpangan tiga identitas yang saling bergesekan: minoritas berbahasa Jerman di tengah mayoritas warga Ceko, sekaligus keluarga Yahudi asimilasi di bawah Kekaisaran Austro-Hungaria yang Katolik.",
    ],
    definingTension:
      "Jarak psikologis yang lebar antara tubuh besar dan suara keras sang ayah dengan watak pemalu, kurus, dan perenung milik Franz kecil.",
    historicalArtifact:
      "Catatan kelahiran komunitas Yahudi Praha, 3 Juli 1883, serta foto keluarga di depan toko Hermann Kafka bertanda burung gagak (kavka dalam bahasa Ceko).",
  },
  {
    id: "bio-02-gymnasium",
    years: "1893 sampai 1901",
    title: "Bangku Sekolah Altstädter Gymnasium di Istana Kinský",
    subtitle: "Pendidikan klasik berbahasa Jerman, bahasa Yunani-Latin, dan penemuan sastra",
    pragueAddress: "Istana Kinský, Staroměstské náměstí (Alun-Alun Kota Tua)",
    narrative: [
      "Selama delapan tahun Kafka menempuh pendidikan ketat di Staatsgymnasium mit deutscher Unterrichtssprache di dalam Istana Kinský, gedung yang sama tempat ayahnya kelak membuka toko grosir di lantai dasar. Setiap hari ia menatap alun-alun utama Praha dari jendela kelas.",
      "Ia mempelajari bahasa Latin dan Yunani Kuno, membaca Goethe, Flaubert, Nietzsche, serta terbitan majalah budaya modern seperti Der Kunstwart. Meski merasa terasing dari sebagian teman sekelasnya, ia membangun persahabatan intelektual awal dengan Oskar Pollak dan Hugo Bergmann.",
      "Di masa remaja akhir ini ia mulai menolak ketaatan agama formal ayahnya yang dianggapnya dangkal, sambil diam-diam menyusun percobaan prosa pertama yang sebagian besar kemudian ia musnahkan sendiri.",
    ],
    definingTension:
      "Kepatuhan lahiriah sebagai murid teladan berhadapan dengan pemberontakan sunyi terhadap nilai dagang dan tradisi keluarga.",
    historicalArtifact:
      "Ijazah Matura tahun 1901 dan surat-surat awal kepada Oskar Pollak mengenai makna sastra.",
  },
  {
    id: "bio-03-hukum-brod",
    years: "1901 sampai 1906",
    title: "Studi Hukum dan Persahabatan Seumur Hidup dengan Max Brod",
    subtitle: "Dari kimia dua pekan ke gelar Doktor Hukum Universitas Karl-Ferdinand",
    pragueAddress: "Clementinum dan Carolinum, Universitas Jerman Praha",
    narrative: [
      "Setelah mencoba kuliah kimia selama dua minggu dan sempat mempertimbangkan sastra Jerman, Kafka memilih ilmu hukum atas pertimbangan praktis: hukum memberinya kebebasan memilih pekerjaan kantoran tanpa menuntut kesetiaan batin, sehingga menyisakan ruang mental bagi sastra.",
      "Pada 23 Oktober 1902, usai kuliah tentang Arthur Schopenhauer di Lese- und Redehalle der deutschen Studenten, ia bertemu Max Brod. Percakapan malam sepanjang perjalanan pulang itu melahirkan persahabatan sastra paling menentukan dalam sejarah abad ke-20.",
      "Pada 18 Juni 1906, Kafka resmi meraih gelar Doktor Hukum (Dr. juris) di bawah bimbingan profesor hukum pidana dan hukum perdata Alfred Weber, lalu menjalani tahun magang pengadilan wajib tanpa gaji di Pengadilan Negeri dan Pengadilan Pidana Praha.",
    ],
    definingTension:
      "Memilih disiplin hukum demi menjaga jarak emosional, namun bahasa dakwaan dan prosedur pengadilan justru meresap ke dasar imajinasinya.",
    historicalArtifact:
      "Disertasi ujian rigorosum hukum dan catatan pertemuan pertama dengan Max Brod, Oktober 1902.",
  },
  {
    id: "bio-04-asuransi",
    years: "1907 sampai 1911",
    title: "Masuk ke Mesin Birokrasi Asuransi dan Lahirnya Catatan Harian",
    subtitle: "Dari Assicurazioni Generali ke Lembaga Asuransi Kecelakaan Pekerja",
    pragueAddress: "Václavské náměstí 19 lalu Na Poříčí 7, Nové Město",
    narrative: [
      "Pekerjaan pertamanya di perusahaan swasta Assicurazioni Generali (Oktober 1907 sampai Juli 1908) menuntut jam kerja hingga malam hari dan membuatnya putus asa. Ia segera pindah ke Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen, lembaga publik dengan jam kerja tunggal pukul 08.00 sampai 14.00.",
      "Pada 1909 ia mulai rutin mengisi buku harian (Tagebücher) dan terbit pertama kali lewat delapan sketsa prosa di majalah Hyperion. Tahun 1911 ia menyaksikan pertunjukan kelompok teater Yiddish dari Eropa Timur pimpinan Jizchak Löwy di Kafe Savoy, yang membuka kesadaran baru atas akar budaya Yahudi Timur yang hidup dan hangat.",
      "Bersama Max Brod ia juga melakukan perjalanan ke Paris, Milan, Weimar, dan Riva del Garda, membuktikan bahwa Kafka bukan pertapa murung sepenuhnya, melainkan pengamat tajam yang gemar humor kering, renang, dan sinema bisu awal.",
    ],
    definingTension:
      "Keberhasilan karier administratif sebagai pegawai teladan berbenturan dengan rasa bersalah karena jam siang terampas dari sastra.",
    historicalArtifact:
      "Laporan keselamatan mesin serut kayu tahun 1909 dengan diagram teknis yang disusun Kafka sendiri.",
  },
  {
    id: "bio-05-terobosan-felice",
    years: "1912 sampai 1915",
    title: "Malam Terobosan Sastra, Felice Bauer, dan Awal Perang Dunia I",
    subtitle: "Das Urteil, Die Verwandlung, Der Process, dan dua pertunangan yang retak",
    pragueAddress: "Niklasstraße 36 dan Kamar Sewa di Bilekgasse / Langegasse",
    narrative: [
      "Agustus 1912 Kafka bertemu Felice Bauer dari Berlin di rumah keluarga Max Brod. Korespondensi ratusan surat yang meledak sesudahnya memicu lonjakan kreatif paling dahsyat dalam hidupnya: dalam beberapa bulan lahir Das Urteil (September 1912), sebagian besar Der Verschollene, dan Die Verwandlung (November sampai Desember 1912).",
      "Namun hasrat akan pernikahan bertabrakan keras dengan keyakinannya bahwa penulis membutuhkan kesendirian mutlak. Pertunangan pertama pada Juni 1914 dibatalkan sebulan kemudian dalam pertemuan menyakitkan di Hotel Askanischer Hof Berlin yang ia gambarkan seperti 'sidang pengadilan'.",
      "Beberapa minggu setelah pembatalan itu dan pecahnya Perang Dunia I pada Agustus 1914, Kafka mulai menulis Der Process dan In der Strafkolonie, menyalurkan luka batin dan bayang-bayang kekuasaan negara ke dalam prosa modernis paling tajam.",
    ],
    definingTension:
      "Kerinduan mendalam akan keluarga dan stabilitas hidup bertarung habis-habisan melawan kebutuhan radikal akan kesunyian menulis.",
    historicalArtifact:
      "Surat-surat kepada Felice Bauer (lebih dari 500 pucuk surat dan kartu pos) serta edisi pertama Die Verwandlung tahun 1915.",
  },
  {
    id: "bio-06-zurau",
    years: "1916 sampai 1919",
    title: "Lorong Emas No. 22, Diagnosis Tuberkulosis, dan Musim Dingin Zürau",
    subtitle: "Pendarahan paru Agustus 1917, 109 Aforisme Zürau, dan Surat kepada Ayah",
    pragueAddress: "Zlatá ulička 22 (Hradčany) dan Desa Zürau (Siřem), Bohemia Barat",
    narrative: [
      "Antara November 1916 dan Maret 1917, adiknya Ottla menyewakan rumah mungil bernomor 22 di Lorong Emas (Alchimistengasse) dekat Kastel Praha agar Franz bisa menulis dalam sunyi mutlak. Di sana lahir kumpulan cerpen Ein Landarzt.",
      "Pada malam 9 ke 10 Agustus 1917 Kafka mengalami batuk darah hebat dan didiagnosis menderita tuberkulosis paru-paru. Alih-alih semata-mata ketakutan, ia menafsirkan penyakit itu sebagai 'luka spiritual' yang memaksanya mengakhiri pertunangan kedua dengan Felice dan mengambil cuti panjang delapan bulan di peternakan Ottla di desa Zürau.",
      "Di Zürau ia nyaris berhenti menulis fiksi panjang dan menyusun 109 aforisme filosofis di lembaran kertas bernomor. Pada November 1919 di Schelesen, ia menulis Brief an den Vater setebal lebih dari seratus halaman tulis tangan yang tidak pernah disampaikan kepada ayahnya.",
    ],
    definingTension:
      "Tubuh yang mulai runtuh oleh tuberkulosis justru melahirkan kejernihan filosofis paling tenang dalam seluruh hidupnya.",
    historicalArtifact:
      "Seratus sembilan lembar kertas bernomor Aforisme Zürau dan naskah asli Brief an den Vater.",
  },
  {
    id: "bio-07-milena-schloss",
    years: "1920 sampai 1922",
    title: "Milena Jesenská, Pensiun Dini, dan Dunia Beku Das Schloss",
    subtitle: "Penerjemah Ceko yang memahaminya, musim dingin Spindlermühle, dan pensiun 1922",
    pragueAddress: "Merano, Praha, Tatranské Matliary, Spindlermühle, dan Planá",
    narrative: [
      "Pada 1920 jurnalis Ceko muda Milena Jesenská meminta izin menerjemahkan cerita-cerita pendek Kafka ke dalam bahasa Ceko. Surat-menyurat mereka yang intens di antara Merano, Praha, dan Wina menjadi salah satu dokumen cinta dan kejujuran psikologis paling tajam abad ke-20.",
      "Meski mereka hanya bertemu dua kali secara langsung (empat hari di Wina dan satu hari di kota perbatasan Gmünd), Milena melihat inti diri Kafka dengan kejernihan langka: ia menulis kepada Max Brod bahwa Frank tidak mampu hidup dalam kebohongan sekecil apa pun.",
      "Awal 1922 di desa bersalju Spindlermühle ia mulai menulis novel terakhirnya, Das Schloss, dan pada 1 Juli 1922 resmi pensiun dini dari lembaga asuransi. Pada musim panas di Planá ia menuntaskan Ein Hungerkünstler sebelum kondisi paru-parunya memburuk.",
    ],
    definingTension:
      "Kedekatan batin terdalam dengan Milena sekaligus memperlihatkan ketakutannya yang tak tersembuhkan terhadap keterikatan fisik sehari-hari.",
    historicalArtifact:
      "Briefe an Milena (terbit 1952) dan buku kuarto naskah Das Schloss yang terhenti di tengah kalimat.",
  },
  {
    id: "bio-08-berlin-kierling",
    years: "1923 sampai 1924",
    title: "Kebebasan Singkat di Berlin bersama Dora Diamant dan Akhir di Kierling",
    subtitle: "Enam bulan keluar dari bayang Praha menuju keheningan sanatorium",
    pragueAddress: "Berlin-Steglitz (Miquelstraße 8) dan Sanatorium Hoffmann, Kierling",
    narrative: [
      "Musim panas 1923 di tepi Laut Baltik (Müritz), Kafka bertemu Dora Diamant, perempuan muda asal Polandia berusia 25 tahun yang mewarisi kehangatan tradisi Yahudi Timur. Pada September 1923, untuk pertama kali dalam hidupnya, Kafka meninggalkan rumah orang tuanya di Praha dan tinggal bersama Dora di Berlin.",
      "Meski Berlin dilanda hiperinflasi parah dan musim dingin mencekam tanpa pemanas cukup, bulan-bulan ini menjadi masa paling merdeka secara emosional baginya; ia menulis Der Bau dan mulai mempelajari bahasa Ibrani secara tekun. Namun infeksi menjalar ke tenggorokannya (tuberkulosis laring).",
      "Pada April 1924 ia dirawat di Sanatorium Dr. Hoffmann di Kierling dekat Wina. Tak mampu lagi berbicara tanpa rasa sakit hebat, ia berkomunikasi melalui 'lembar percakapan' tertulis sambil mengoreksi cetak coba Ein Hungerkünstler hingga wafat pada 3 Juni 1924. Ia dimakamkan di Pemakaman Yahudi Baru Praha-Olšany pada 11 Juni 1924.",
    ],
    definingTension:
      "Keberhasilan membebaskan diri dari Praha dan menemukan cinta yang tenang datang tepat ketika penyakit merampas suaranya.",
    historicalArtifact:
      "Gesprächsblätter (lembar-lembar percakapan bisu Kierling) dan dua catatan wasiat kepada Max Brod.",
  },
];

export const COLUMN_SUIT_HOTSPOTS: PhotoHotspot[] = [
  {
    id: "col-01-senyum",
    xPercent: 55,
    yPercent: 21,
    label: "Senyum Tenang di Luar Stereotip Murung",
    detail:
      "Foto ini membantah klise populer bahwa Kafka selalu muram. Sahabat-sahabatnya di Praha, termasuk Max Brod dan Milena Jesenská, berkali-kali mencatat humor kering, sopan santun yang memikat, dan tawa tak tertahankan Kafka saat membacakan bab pertama Der Process.",
    archiveCode: "FOT-III-01",
  },
  {
    id: "col-02-jas",
    xPercent: 45,
    yPercent: 54,
    label: "Setelan Tiga Potong Pegawai Hukum Praha",
    detail:
      "Potongan jas wol rapi, rompi berkancing, kerah kemeja kaku, dan saputangan saku mencerminkan penampilan harian Dr. juris Franz Kafka saat melangkah menuju gedung Arbeiter-Unfall-Versicherungs-Anstalt di Na Poříčí.",
    archiveCode: "FOT-III-02",
  },
  {
    id: "col-03-tangan",
    xPercent: 40,
    yPercent: 85,
    label: "Jari Panjang yang Terkepal Rapat",
    detail:
      "Jari-jari kurus yang saling mengunci ini menyusun ribuan halaman laporan keselamatan industri di siang hari sekaligus menulis buku kuarto fiksi pada dini hari dengan pena tinta hitam.",
    archiveCode: "FOT-III-03",
  },
  {
    id: "col-04-pilar",
    xPercent: 82,
    yPercent: 48,
    label: "Pilar Batu dan Kerai Jendela Kota",
    detail:
      "Arsitektur batu berat dan kerai jendela vertikal membingkai sosok Kafka yang condong santai, menghadirkan kontras antara struktur institusi yang kaku dan keluwesan individu yang diam-diam mengamatainya.",
    archiveCode: "FOT-III-04",
  },
];

export const YOUNG_ATELIER_HOTSPOTS: PhotoHotspot[] = [
  {
    id: "yng-01-rambut",
    xPercent: 54,
    yPercent: 18,
    label: "Potret Studio Masa Awal Karier",
    detail:
      "Diambil pada periode awal kedewasaannya di Praha sekitar masa promosi Doktor Hukum hingga tahun-tahun awal bekerja, ketika ia mulai mencari jalan keluar dari ekspektasi toko keluarga.",
    archiveCode: "FOT-II-01",
  },
  {
    id: "yng-02-tatapan",
    xPercent: 46,
    yPercent: 34,
    label: "Tatapan Tajam Pengamat",
    detail:
      "Mata gelap dan alis tegas menjadi ciri paling sering disebut oleh orang-orang sezamannya. Milena Jesenská kelak menulis bahwa tatapan Kafka menembus langsung setiap kepura-puraan sosial.",
    archiveCode: "FOT-II-02",
  },
  {
    id: "yng-03-kerah",
    xPercent: 49,
    yPercent: 72,
    label: "Kerah Kemeja dan Dasi Bergaris",
    detail:
      "Kerapian berpakaian ini juga hadir dalam kesaksian rekan kantornya: Kafka tidak tampil sebagai seniman bohemia, melainkan profesional muda yang tenang dan nyaris tak mencolok di jalanan Praha.",
    archiveCode: "FOT-II-03",
  },
  {
    id: "yng-04-latar",
    xPercent: 82,
    yPercent: 55,
    label: "Latar Studio Gelatin Perak",
    detail:
      "Potret studio awal abad ke-20 di Praha lazim menggunakan latar kain buram netral agar seluruh perhatian tertuju pada struktur tulang wajah dan keseriusan pose subjek.",
    archiveCode: "FOT-II-04",
  },
];

export const NIGHT_CUP_HOTSPOTS: PhotoHotspot[] = [
  {
    id: "ngt-01-mata",
    xPercent: 49,
    yPercent: 44,
    label: "Interpretasi Artistik Insomnia Malam",
    detail:
      "Karya ilustrasi kontemporer bergaya sketsa ekspresionis ini bukan foto historis, melainkan tafsiran visual atas jam-jam hening pukul 01.00 sampai 03.00 pagi ketika Kafka terjaga menghadapi naskah dan surat-suratnya.",
    archiveCode: "ILU-VI-01",
  },
  {
    id: "ngt-02-cangkir",
    xPercent: 48,
    yPercent: 60,
    label: "Cangkir Hangat di Meja Malam",
    detail:
      "Secara historis Kafka menghindari kopi dan alkohol karena alasan kesehatan saraf, lalu lebih sering meminum susu hangat atau air mineral saat terjaga larut malam menulis di kamarnya.",
    archiveCode: "ILU-VI-02",
  },
  {
    id: "ngt-03-jendela",
    xPercent: 18,
    yPercent: 32,
    label: "Jendela dan Tirai Biru Gelap",
    detail:
      "Jendela merupakan motif berulang dalam buku harian Kafka: batas tipis antara kamar sempit tempat kesadaran bekerja dan kota Praha yang tertidur di luar.",
    archiveCode: "ILU-VI-03",
  },
  {
    id: "ngt-04-mantel",
    xPercent: 72,
    yPercent: 78,
    label: "Goresan Gelap Arang Ekspresionis",
    detail:
      "Sapuan arsiran gelap yang kasar mengingatkan pada estetika seni cetak cukil kayu ekspresionis Jerman dekade 1910-an yang sejaman dengan penerbit Kurt Wolff Verlag.",
    archiveCode: "ILU-VI-04",
  },
];

export const PRAGUE_WINDOW_HOTSPOTS: PhotoHotspot[] = [
  {
    id: "prg-01-profil",
    xPercent: 42,
    yPercent: 34,
    label: "Lukisan Profil Kafka Menghadap Praha",
    detail:
      "Lukisan interpretatif modern ini menempatkan profil Kafka di sisi dalam jendela yang redup, menegaskan jarak sekaligus keterikatan emosionalnya pada kota kelahirannya.",
    archiveCode: "LUK-VII-01",
  },
  {
    id: "prg-02-menara",
    xPercent: 63,
    yPercent: 35,
    label: "Menara Gotik Kota Tua dan Hradčany",
    detail:
      "Siluet menara gereja dan Katedral St. Vitus di balik kabut mengingatkan pada kalimat terkenal Kafka kepada Oskar Pollak tahun 1902: 'Ibu kecil ini memiliki cakar.'",
    archiveCode: "LUK-VII-02",
  },
  {
    id: "prg-03-atap",
    xPercent: 79,
    yPercent: 64,
    label: "Lautan Atap Genteng Merah Staré Město",
    detail:
      "Hampir seluruh alamat tinggal keluarga Kafka, sekolahnya, universitasnya, dan kantor asuransinya terletak dalam radius jalan kaki kurang dari dua kilometer di antara atap-atap ini.",
    archiveCode: "LUK-VII-03",
  },
  {
    id: "prg-04-bingkai",
    xPercent: 50,
    yPercent: 68,
    label: "Kuseng Jendela sebagai Ambang",
    detail:
      "Bagi Kafka, berada di Praha berarti terus-menerus hidup di ambang antara ingin melarikan diri ke Berlin atau Palestina dan ketidakmampuan memutus tarikan gravitasi kotanya sendiri.",
    archiveCode: "LUK-VII-04",
  },
];
