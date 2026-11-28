/**
 * Katalog Novel dan Novela Utama Franz Kafka (KF-01 sampai KF-06)
 *
 * Sumber rujukan:
 * 1. Franz Kafka, Schriften Tagebücher Briefe: Kritische Ausgabe, ed. Jürgen Born,
 *    Gerhard Neumann, Malcolm Pasley & Jost Schillemeit (Frankfurt am Main:
 *    S. Fischer Verlag, 1982-).
 * 2. Reiner Stach, Kafka: Die Jahre der Entscheidungen (2002), Die Jahre der
 *    Erkenntnis (2008), Die frühen Jahre (2014).
 * 3. Malcolm Pasley, "Die Handschriften Franz Kafkas", catatan edisi kritis.
 *
 * Kutipan Jerman diambil dari teks domain publik (Kafka wafat 1924).
 * Terjemahan Indonesia disusun oleh tim penyunting arsip ini.
 */

import type { LiteraryWork } from "@/types/archive";

export const KAFKA_NOVELS_AND_MAJOR: LiteraryWork[] = [
  {
    id: "der-process",
    catalogCode: "KF-01",
    germanTitle: "Der Process",
    indonesianTitle: "Proses",
    yearWritten: "1914-1915",
    yearPublished: "1925",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Verlag Die Schmiede, Berlin",
    category: "novel-anumerta",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Naskah tulisan tangan diserahkan Kafka kepada Max Brod pada 1920 sebagai bundel bab lepas tanpa urutan pasti. Brod menyusun urutan bab sendiri untuk edisi 1925. Naskah itu dibawa Brod ke Palestina pada 1939, kemudian berpindah ke Esther Hoffe, dan dilelang di Sotheby's London pada 1988. Deutsches Literaturarchiv Marbach membelinya dan menyimpannya hingga kini.",
    openingThesis:
      "Seorang pegawai bank ditangkap pada pagi hari ulang tahunnya yang ketiga puluh tanpa pernah diberi tahu kesalahannya, dan selama setahun ia berusaha membela diri di hadapan pengadilan yang tidak pernah menampakkan diri.",
    synopsis:
      "Josef K., kepala bagian (Prokurist) di sebuah bank besar, terbangun dan mendapati dua penjaga di kamar kosnya. Ia dinyatakan ditahan, tetapi boleh tetap bekerja dan hidup seperti biasa. Pengadilan yang menuntutnya bersidang di loteng-loteng gedung sewaan di pinggiran kota, para hakimnya membaca buku bergambar cabul, dan berkas perkaranya tidak pernah bisa dibaca terdakwa. K. mencari bantuan dari pamannya, pengacara Huld yang terbaring sakit, pelukis pengadilan Titorelli, dan sejumlah perempuan yang dianggapnya punya pengaruh. Di katedral, seorang pastor penjara menceritakan parabel penjaga pintu hukum kepadanya. Pada malam sebelum ulang tahunnya yang ketiga puluh satu, dua pria bermantel hitam menjemputnya ke sebuah tambang batu di luar kota dan menikamnya.",
    philosophicalExegesis: [
      "Kalimat pembuka novel ini memuat seluruh logikanya: kata kerja 'mußte' (pastilah) menandakan bahwa narator sendiri hanya bisa menduga. Tidak ada pihak yang tahu kesalahan K., termasuk pencerita. Kafka tidak menulis tentang pengadilan yang zalim dalam arti politis sederhana, melainkan tentang keadaan ketika tuduhan mendahului pelanggaran. Rasa bersalah bukan akibat perbuatan, tetapi kondisi awal keberadaan. Itulah sebabnya pembelaan K. selalu gagal: ia membela diri terhadap dakwaan yang tidak pernah dirumuskan.",
      "Pengadilan dalam novel ini tidak memiliki pusat. Hakim tertinggi tidak terjangkau, pengacara hanya mengenal pejabat rendahan, dan Titorelli menjelaskan bahwa yang tersedia hanya 'pembebasan semu' atau 'penundaan berlarut', tidak pernah pembebasan sejati. Struktur ini mencerminkan pengalaman Kafka sebagai ahli hukum di Lembaga Asuransi Kecelakaan Kerja di Praha, tempat berkas berpindah dari meja ke meja tanpa seorang pun memegang keputusan akhir. Kekuasaan di sini tersebar, dan justru karena tersebar ia tidak bisa dilawan.",
      "Adegan di katedral memindahkan persoalan dari hukum positif ke wilayah tafsir. Setelah parabel 'Vor dem Gesetz', K. dan pastor berdebat tentang apakah penjaga pintu menipu si orang desa. Pastor menolak setiap tafsir tunggal: 'Die richtige Auffassung einer Sache und das Mißverstehen der gleichen Sache schließen einander nicht vollständig aus.' Novel ini dengan demikian juga merupakan pelajaran membaca: makna tidak pernah hadir sepenuhnya, dan pembaca yang menuntut kepastian akan bernasib seperti K., mati 'wie ein Hund' dengan rasa malu yang tampak akan hidup lebih lama dari dirinya.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Penangkapan (Verhaftung)",
        tensionLevel: 6,
        summary:
          "Dua penjaga, Franz dan Willem, menduduki kamar kos K. dan memakan sarapannya. Seorang pengawas memeriksa K. di kamar Fräulein Bürstner dan menyatakan ia ditahan, namun bebas bekerja.",
        philosophicalPivot:
          "Penahanan tanpa pengurungan: kebebasan lahiriah K. tetap utuh, tetapi seluruh hidupnya kini berada di bawah tanda tanya.",
      },
      {
        order: "II",
        title: "Pemeriksaan Pertama dan Ruang Sidang Kosong",
        tensionLevel: 5,
        summary:
          "K. mencari ruang sidang di sebuah rumah susun di pinggir kota dan berpidato menentang sistem. Pada kunjungan berikutnya ia menemukan buku hukum yang ternyata berisi gambar cabul.",
        philosophicalPivot:
          "Ketika K. menyerang pengadilan, ia sekaligus mengakui keberadaannya. Perlawanan menjadi bentuk keterlibatan.",
      },
      {
        order: "III",
        title: "Pengacara, Pelukis, dan Pedagang Block",
        tensionLevel: 7,
        summary:
          "Paman Karl membawa K. kepada pengacara Huld. Titorelli menguraikan tiga kemungkinan hasil perkara. Pedagang Block memperlihatkan terdakwa yang telah lima tahun merendahkan diri di hadapan pengacaranya.",
        philosophicalPivot:
          "Pengetahuan tentang pengadilan hanya tersedia dalam bentuk desas-desus. Setiap penasihat justru memperdalam ketergantungan.",
      },
      {
        order: "IV",
        title: "Di Katedral (Im Dom)",
        tensionLevel: 8,
        summary:
          "K. menunggu seorang klien Italia di katedral yang gelap. Pastor penjara memanggil namanya dari mimbar kecil dan menceritakan parabel penjaga pintu hukum.",
        philosophicalPivot:
          "Hukum berubah dari institusi menjadi teks. Pertanyaan 'apakah aku bersalah' bergeser menjadi 'bagaimana aku harus membaca'.",
      },
      {
        order: "V",
        title: "Akhir (Ende)",
        tensionLevel: 10,
        summary:
          "Pada malam sebelum ulang tahun ketiga puluh satu, dua pria bermantel dan bertopi tinggi membawa K. ke tambang batu. Salah satunya menusukkan pisau ke jantungnya dan memutarnya dua kali.",
        philosophicalPivot:
          "K. tidak melawan dan tidak pula menusuk dirinya sendiri. Rasa malu menjadi satu-satunya hal yang tersisa setelah tubuhnya berakhir.",
      },
    ],
    keyMotifs: [
      {
        motif: "Loteng dan udara pengap",
        symbolism:
          "Kantor pengadilan menempati loteng rumah sewaan yang sesak dan berdebu. Hukum tidak bertakhta di istana, tetapi bersarang di ruang sisa kehidupan sehari-hari.",
      },
      {
        motif: "Pintu dan ambang",
        symbolism:
          "K. terus-menerus berdiri di depan pintu: pintu kamar Fräulein Bürstner, gudang tempat Prügler mencambuk penjaga, ruang kerja Titorelli. Ambang adalah tempat hukum bekerja.",
      },
      {
        motif: "Berkas (Akten) yang tak terbaca",
        symbolism:
          "Dakwaan tertulis tidak pernah ditunjukkan. Teks menjadi kekuasaan karena tidak bisa diakses oleh orang yang paling berkepentingan.",
      },
      {
        motif: "Perempuan sebagai perantara",
        symbolism:
          "Leni, istri juru sidang, dan Fräulein Bürstner tampak menawarkan jalan masuk ke pengadilan. Harapan K. pada mereka menunjukkan keinginan akan jalan pintas yang tidak pernah ada.",
      },
    ],
    characters: [
      {
        id: "josef-k",
        name: "Josef K.",
        role: "Protagonis, Prokurist sebuah bank",
        allegoricalFunction:
          "Subjek modern yang percaya pada rasionalitas dan prosedur, lalu menemukan bahwa prosedur itu sendiri adalah dakwaan.",
        relationToProtagonist: "Pusat narasi; seluruh cerita disaring melalui kesadarannya.",
      },
      {
        id: "fraulein-burstner",
        name: "Fräulein Bürstner",
        role: "Tetangga kamar kos, juru ketik",
        allegoricalFunction:
          "Kemungkinan kehidupan pribadi yang wajar, yang terus bergeser menjauh setelah penangkapan.",
        relationToProtagonist:
          "K. menciumnya dengan rakus pada malam pertama, lalu ia menghindarinya; sosoknya muncul kembali samar-samar pada perjalanan ke tempat eksekusi.",
      },
      {
        id: "advokat-huld",
        name: "Advokat Huld",
        role: "Pengacara yang sakit dan terbaring di ranjang",
        allegoricalFunction:
          "Pembelaan sebagai ritual tanpa hasil. Namanya berarti 'rahmat', tetapi ia menawarkan ketundukan.",
        relationToProtagonist: "K. akhirnya memecatnya, satu-satunya tindakan tegas K. sepanjang perkara.",
      },
      {
        id: "titorelli",
        name: "Titorelli",
        role: "Pelukis potret para hakim",
        allegoricalFunction:
          "Seni yang hidup dari pesanan kekuasaan dan memahami sistem dari dalam tanpa bisa mengubahnya.",
        relationToProtagonist:
          "Menjelaskan kepada K. perbedaan antara pembebasan sejati, pembebasan semu, dan penundaan berlarut.",
      },
      {
        id: "gefangniskaplan",
        name: "Pastor Penjara (Gefängniskaplan)",
        role: "Rohaniwan yang bekerja untuk pengadilan",
        allegoricalFunction:
          "Suara tafsir: ia menuturkan parabel hukum dan menolak memberi kesimpulan pasti.",
        relationToProtagonist:
          "Satu-satunya tokoh pengadilan yang berbicara kepada K. dengan sungguh-sungguh, tetapi tetap melepaskannya ke kegelapan katedral.",
      },
    ],
    excerpts: [
      {
        id: "process-incipit",
        contextLabel: "Kalimat pembuka, bab 'Verhaftung'",
        germanOriginal:
          "Jemand mußte Josef K. verleumdet haben, denn ohne daß er etwas Böses getan hätte, wurde er eines Morgens verhaftet.",
        indonesianTranslation:
          "Pastilah seseorang telah memfitnah Josef K., sebab tanpa ia berbuat jahat apa pun, pada suatu pagi ia ditangkap.",
        literaryNote:
          "Konjungtiv 'getan hätte' menyiratkan keraguan: narator tidak menjamin bahwa K. benar-benar tak bersalah. Ambiguitas tata bahasa ini sering hilang dalam terjemahan.",
      },
      {
        id: "process-dom",
        contextLabel: "Kata-kata terakhir pastor, bab 'Im Dom'",
        germanOriginal:
          "Das Gericht will nichts von dir. Es nimmt dich auf, wenn du kommst, und es entläßt dich, wenn du gehst.",
        indonesianTranslation:
          "Pengadilan tidak menginginkan apa-apa darimu. Ia menerimamu bila kau datang, dan melepaskanmu bila kau pergi.",
        literaryNote:
          "Kalimat ini membalik seluruh pengalaman K.: pengadilan tampak pasif, dan kegigihan K. sendirilah yang mengikatnya pada perkara.",
      },
      {
        id: "process-ende",
        contextLabel: "Kalimat penutup, bab 'Ende'",
        germanOriginal: "»Wie ein Hund!« sagte er, es war, als sollte die Scham ihn überleben.",
        indonesianTranslation: "'Seperti anjing!' katanya, seolah-olah rasa malu itu akan hidup lebih lama darinya.",
        literaryNote:
          "Rasa malu adalah sisa terakhir kesadaran moral. K. mati tanpa vonis, tetapi dengan pengakuan batin yang tidak pernah ia ucapkan di sidang.",
      },
    ],
    historicalContext:
      "Kafka mulai menulis novel ini pada Agustus 1914, beberapa minggu setelah pertunangannya dengan Felice Bauer diputus dalam pertemuan di Hotel Askanischer Hof, Berlin, yang ia sebut dalam buku hariannya sebagai 'pengadilan di hotel'. Perang Dunia I baru pecah. Ia menulis bab pertama dan bab terakhir lebih dahulu, lalu mengisi bagian tengah hingga Januari 1915 sebelum berhenti. Satu-satunya bagian yang terbit semasa hidupnya adalah parabel 'Vor dem Gesetz'. Brod menerbitkan novel ini setahun setelah Kafka wafat, melanggar permintaan tertulis sahabatnya agar semua naskah dibakar.",
  },
  {
    id: "das-schloss",
    catalogCode: "KF-02",
    germanTitle: "Das Schloss",
    indonesianTitle: "Puri",
    yearWritten: "1922",
    yearPublished: "1926",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Kurt Wolff Verlag, München",
    category: "novel-anumerta",
    period: "tahun-akhir-1920-1924",
    manuscriptFate:
      "Naskah ditulis di Spindlermühle (Špindlerův Mlýn) dan Planá nad Lužnicí pada 1922, berhenti di tengah kalimat. Brod menyelamatkannya ke Palestina pada 1939. Pada 1961 naskah-naskah yang dimiliki ahli waris Kafka, termasuk 'Das Schloss', dipindahkan dari Swiss ke Bodleian Library, Oxford, atas prakarsa Malcolm Pasley, dan tetap tersimpan di sana.",
    openingThesis:
      "Seorang pria yang mengaku dipanggil sebagai juru ukur tanah tiba di desa bersalju di bawah sebuah puri, dan seluruh usahanya untuk mendapat pengakuan dari puri itu tidak pernah berhasil.",
    synopsis:
      "K. tiba larut malam di sebuah desa yang dikuasai administrasi puri Graf Westwest. Ia mengaku sebagai juru ukur yang dipanggil, tetapi Gemeindevorsteher (kepala desa) menjelaskan bahwa pemanggilan itu berasal dari kekeliruan berkas lama dan desa tidak memerlukan juru ukur. K. merebut Frieda, pelayan bar dan kekasih pejabat tinggi Klamm, dengan harapan mendekati Klamm. Ia diberi dua pembantu konyol, Artur dan Jeremias, dan pekerjaan sementara sebagai penjaga sekolah. Kurir Barnabas membawakan surat-surat dari Klamm yang isinya tidak sesuai keadaan. Dari Olga, saudari Barnabas, K. mendengar kisah Amalia yang menolak surat cabul pejabat Sortini sehingga keluarganya dikucilkan. Pada malam hari K. tanpa sengaja masuk ke kamar sekretaris Bürgel, yang menjelaskan cara menembus birokrasi tepat ketika K. tertidur. Novel berhenti tanpa penyelesaian.",
    philosophicalExegesis: [
      "Jika 'Der Process' adalah kisah tentang seseorang yang dipanggil oleh hukum tanpa menghendakinya, 'Das Schloss' adalah kebalikannya: K. menghendaki panggilan itu, tetapi puri tidak pernah benar-benar mengundangnya. Hubungan subjek dengan otoritas di sini berupa kerinduan akan pengakuan. K. tidak ingin dibebaskan; ia ingin diterima dan diberi tempat. Itu sebabnya desa memandangnya sebagai orang asing yang berbahaya, karena ia menuntut sesuatu yang oleh penduduk desa sendiri tidak pernah dituntut.",
      "Puri bukan bangunan megah. Dari dekat ia tampak seperti 'kota kecil yang menyedihkan' dengan menara yang mengingatkan K. pada menara gereja di kampung halamannya. Kekuasaan di sini tidak menakutkan karena keagungannya, melainkan karena jaraknya yang tak tertempuh. Telepon dari puri hanya mengeluarkan dengung seperti nyanyian dari jauh. Para pejabat bekerja siang malam, berkas menumpuk dan tertukar, dan kekeliruan administratif bisa menentukan nasib orang selama bertahun-tahun, seperti dialami keluarga Barnabas.",
      "Adegan Bürgel adalah inti ironis novel ini. Sekretaris itu menerangkan bahwa seorang pemohon yang datang pada tengah malam ke kamar sekretaris yang tidak berwenang justru memiliki peluang memaksa sistem mengabulkan permohonannya. K. sedang berada tepat dalam keadaan itu, tetapi ia tertidur karena kelelahan. Kafka menggambarkan bahwa kemungkinan keselamatan memang ada, bahkan diucapkan dengan jelas, tetapi tubuh manusia tidak mampu tetap terjaga untuk menerimanya. Novel yang tidak selesai ini dengan begitu tetap setia pada logikanya: penyelesaian selalu tertunda.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Kedatangan di Desa Bersalju",
        tensionLevel: 4,
        summary:
          "K. tiba larut malam dan menginap di Brückenhof. Putra seorang kastelan menelepon puri untuk memastikan statusnya; jawaban pertama menyangkal, jawaban kedua mengakui dia sebagai juru ukur.",
        philosophicalPivot:
          "Pengakuan yang diberikan lewat telepon bersifat ironis: puri menerima klaim K. tanpa pernah mengakui orangnya.",
      },
      {
        order: "II",
        title: "Frieda dan Herrenhof",
        tensionLevel: 6,
        summary:
          "Di penginapan para pejabat, K. mengintip Klamm melalui lubang kecil di pintu. Ia bercinta dengan Frieda di lantai bar di antara genangan bir.",
        philosophicalPivot:
          "Cinta menjadi alat strategi. K. tidak pernah bisa memisahkan perasaannya pada Frieda dari keinginannya menembus puri.",
      },
      {
        order: "III",
        title: "Kepala Desa dan Berkas yang Tertukar",
        tensionLevel: 5,
        summary:
          "Gemeindevorsteher membongkar lemari berisi berkas untuk menjelaskan bahwa pemanggilan K. adalah kesalahan dari surat-menyurat lama antara instansi.",
        philosophicalPivot:
          "Keberadaan K. bergantung pada kekeliruan. Identitasnya sebagai juru ukur hanya hidup di sela-sela arsip.",
      },
      {
        order: "IV",
        title: "Kisah Amalia",
        tensionLevel: 8,
        summary:
          "Olga menceritakan bagaimana Amalia merobek surat Sortini dan mengapa sejak itu keluarganya dijauhi seluruh desa, meskipun puri tidak pernah menjatuhkan hukuman resmi.",
        philosophicalPivot:
          "Hukuman dijalankan oleh masyarakat sendiri. Ketakutan pada kekuasaan lebih kejam daripada kekuasaan itu.",
      },
      {
        order: "V",
        title: "Bürgel dan Naskah yang Terputus",
        tensionLevel: 7,
        summary:
          "K. tertidur saat Bürgel membeberkan celah dalam sistem. Setelah itu ia bertemu Erlanger, lalu Pepi, dan pemilik penginapan. Naskah berhenti di tengah kalimat.",
        philosophicalPivot:
          "Ketidakselesaian naskah menjadi bentuk akhir karya: tidak ada pengarang yang dapat menuliskan kedatangan ke puri.",
      },
    ],
    keyMotifs: [
      {
        motif: "Salju",
        symbolism:
          "Salju yang tebal memperlambat setiap langkah K. dan menghapus jalan. Lanskap menjadi bagian dari birokrasi yang menghalangi.",
      },
      {
        motif: "Telepon dan surat",
        symbolism:
          "Komunikasi dengan puri hanya terjadi lewat perantara yang tidak bisa dipercaya: dengung telepon, surat yang usang, kurir yang belum pernah melihat Klamm secara langsung.",
      },
      {
        motif: "Menara puri",
        symbolism:
          "Menara itu dibandingkan dengan menara gereja kampung K. Kerinduan religius dan kerinduan pada rumah melebur dalam satu bentuk arsitektur.",
      },
      {
        motif: "Tidur dan keterjagaan",
        symbolism:
          "Para pejabat bekerja malam hari, sedangkan K. selalu lelah. Kesempatan menuntut keterjagaan yang melampaui batas tubuh.",
      },
    ],
    characters: [
      {
        id: "k-landvermesser",
        name: "K.",
        role: "Protagonis yang mengaku juru ukur tanah",
        allegoricalFunction:
          "Orang asing yang menuntut tempat dalam tatanan yang tidak membutuhkannya. Ukuran tanah menjadi kiasan untuk usaha menetapkan batas dan hak.",
        relationToProtagonist: "Pusat kesadaran narasi; awalnya ditulis dalam orang pertama, lalu diubah Kafka menjadi 'K.'.",
      },
      {
        id: "klamm",
        name: "Klamm",
        role: "Kepala kantor X di puri",
        allegoricalFunction:
          "Otoritas yang hampir tidak terlihat. Penampakannya berbeda-beda di mata setiap orang yang mengaku pernah melihatnya.",
        relationToProtagonist: "Tujuan yang ingin dicapai K., tetapi tidak pernah ditemui secara langsung.",
      },
      {
        id: "frieda",
        name: "Frieda",
        role: "Pelayan bar di Herrenhof, kekasih Klamm",
        allegoricalFunction:
          "Ikatan antara desa dan puri. Ia meninggalkan kedudukannya demi K., lalu kembali karena K. memperlakukannya sebagai sarana.",
        relationToProtagonist: "Tunangan K. untuk sementara, kemudian meninggalkannya bersama Jeremias.",
      },
      {
        id: "barnabas",
        name: "Barnabas",
        role: "Kurir puri",
        allegoricalFunction:
          "Perantara yang diragukan keabsahannya. Seragamnya dijahit sendiri oleh saudarinya, dan ia tidak yakin bahwa pejabat yang ia temui benar-benar Klamm.",
        relationToProtagonist: "Membawa pesan untuk K. dan menjadi satu-satunya jalur komunikasi K. dengan puri.",
      },
      {
        id: "amalia",
        name: "Amalia",
        role: "Saudari Barnabas",
        allegoricalFunction:
          "Penolakan moral yang tegas terhadap kekuasaan, dan harga sosial yang harus dibayar karenanya.",
        relationToProtagonist: "Tokoh paling tenang dan paling sulit dipahami K.; kisahnya diceritakan oleh Olga.",
      },
    ],
    excerpts: [
      {
        id: "schloss-incipit",
        contextLabel: "Paragraf pembuka, bab pertama",
        germanOriginal:
          "Es war spätabends, als K. ankam. Das Dorf lag in tiefem Schnee. Vom Schloßberg war nichts zu sehen, Nebel und Finsternis umgaben ihn, auch nicht der schwächste Lichtschein deutete das große Schloß an.",
        indonesianTranslation:
          "Hari sudah larut malam ketika K. tiba. Desa itu terbenam dalam salju tebal. Bukit puri tak tampak sama sekali, kabut dan kegelapan menyelimutinya, bahkan seberkas cahaya paling redup pun tidak menandakan keberadaan puri besar itu.",
        literaryNote:
          "Puri pertama kali hadir sebagai ketiadaan. Tujuan seluruh novel diperkenalkan melalui kalimat negatif.",
      },
      {
        id: "schloss-brucke",
        contextLabel: "Lanjutan paragraf pembuka",
        germanOriginal:
          "Lange stand K. auf der Holzbrücke, die von der Landstraße zum Dorfe führte, und blickte in die scheinbare Leere empor.",
        indonesianTranslation:
          "Lama K. berdiri di atas jembatan kayu yang menghubungkan jalan raya dengan desa, dan menatap ke atas, ke kekosongan yang hanya tampaknya kosong.",
        literaryNote:
          "Kata 'scheinbare' (yang tampaknya) memberi tahu pembaca bahwa kekosongan itu menipu. Jembatan menandai ambang antara dunia luar dan wilayah puri.",
      },
    ],
    historicalContext:
      "Kafka menulis 'Das Schloss' setelah mengalami kolaps saraf pada Januari 1922 dan selama cuti panjang dari kantor karena tuberkulosis. Ia memulainya di Spindlermühle di Pegunungan Raksasa, lalu melanjutkannya di rumah adiknya Ottla di Planá. Pada Juli 1922 ia dipensiunkan dari Lembaga Asuransi Kecelakaan Kerja. Pada September 1922 ia menulis kepada Brod bahwa ia terpaksa meninggalkan cerita puri itu untuk selamanya. Hubungannya dengan Milena Jesenská, yang suaminya sering mengunjungi kafe-kafe para birokrat di Wina, kerap dibaca sebagai latar bagi segitiga K., Frieda, dan Klamm.",
  },
  {
    id: "der-verschollene",
    catalogCode: "KF-03",
    germanTitle: "Der Verschollene (Amerika)",
    indonesianTitle: "Yang Hilang (Amerika)",
    yearWritten: "1912-1914",
    yearPublished: "1927",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Kurt Wolff Verlag, München",
    category: "novel-anumerta",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Bab pertama, 'Der Heizer', terbit semasa hidup Kafka pada 1913 dalam seri Der Jüngste Tag dari Kurt Wolff dan meraih Fontane-Preis 1915 melalui Carl Sternheim yang menyerahkan hadiahnya. Sisa naskah diterbitkan Brod pada 1927 dengan judul 'Amerika'. Kafka sendiri menyebutnya 'Der Verschollene' dalam buku harian dan surat. Edisi kritis 1983 oleh Jost Schillemeit memulihkan judul asli itu. Naskahnya kini disimpan di Bodleian Library, Oxford.",
    openingThesis:
      "Seorang remaja enam belas tahun diusir orang tuanya ke Amerika, dan setiap tempat yang memberinya perlindungan berakhir dengan pengusiran berikutnya.",
    synopsis:
      "Karl Roßmann dikirim ke New York setelah seorang pembantu rumah tangga menggodanya dan melahirkan anaknya. Di kapal ia membela seorang juru api yang merasa diperlakukan tidak adil dan secara kebetulan bertemu pamannya, Senator Edward Jakob, yang kaya raya. Sang paman mengasuhnya, tetapi mengusirnya karena Karl mengunjungi rumah pedesaan Pollunder tanpa izin. Karl kemudian berjalan bersama dua gelandangan, Delamarche dari Prancis dan Robinson dari Irlandia. Ia mendapat pekerjaan sebagai anak lift di Hotel Occidental berkat kebaikan kepala juru masak, tetapi dipecat setelah Robinson datang dalam keadaan mabuk. Ia lalu menjadi pelayan bagi penyanyi gemuk Brunelda. Fragmen terakhir menggambarkan Karl mendaftar di 'Teater Alam Oklahama' yang konon menerima siapa saja, dan menaiki kereta menuju barat.",
    philosophicalExegesis: [
      "Novel ini sering dianggap sebagai karya Kafka yang paling terang dan paling dekat dengan Dickens, sebagaimana diakui Kafka sendiri dalam buku hariannya. Namun di balik nada petualangan terdapat pola yang sama dengan novel-novel lain: seorang anak muda yang terus-menerus diadili. Setiap tempat persinggahan Karl, dari kapal sampai hotel, memiliki hierarkinya sendiri, dan setiap kali ia berhadapan dengan atasan, ia dijatuhi hukuman atas kesalahan yang tidak sepenuhnya miliknya.",
      "Amerika dalam novel ini bukan Amerika yang dikunjungi Kafka, sebab ia tidak pernah ke sana. Ia membangunnya dari laporan perjalanan, terutama buku Arthur Holitscher 'Amerika heute und morgen' (1912), dan dari cerita kerabat yang beremigrasi. Patung Liberty membawa pedang, bukan obor. Pergeseran kecil ini menandakan bahwa kebebasan di dunia baru dijaga dengan ancaman. Kota modern dengan lalu lintas tanpa henti dan hotel raksasa menjadi gambaran mesin sosial yang menelan orang tanpa memperhatikan nasib mereka.",
      "Bab Oklahama tetap menjadi teka-teki tafsir. Teater yang menjanjikan tempat bagi setiap orang tampak seperti surga, tetapi sistem pendaftarannya berupa birokrasi berlapis, dan Karl mendaftar dengan nama julukan 'Negro'. Brod membaca bab ini sebagai akhir yang penuh harapan, sedangkan Kafka, menurut catatan buku harian 30 September 1915, membayangkan bahwa Karl Roßmann akan 'dihukum' seperti Josef K. Ketegangan antara kedua tafsir itu membuat novel ini tetap terbuka.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Juru Api (Der Heizer)",
        tensionLevel: 5,
        summary:
          "Karl membela juru api di hadapan kapten kapal. Senator Jakob ternyata pamannya dan membawanya pergi, meninggalkan juru api tanpa pembelaan.",
        philosophicalPivot:
          "Keadilan bagi orang lain dikorbankan demi keberuntungan pribadi. Karl naik derajat dan sekaligus kehilangan sesuatu.",
      },
      {
        order: "II",
        title: "Rumah Paman dan Rumah Pedesaan Pollunder",
        tensionLevel: 6,
        summary:
          "Karl belajar berkuda dan bahasa Inggris. Ia menginap di rumah Pollunder, digoda Klara, lalu menerima surat pengusiran dari pamannya tepat tengah malam.",
        philosophicalPivot:
          "Keluarga berfungsi seperti pengadilan: kepatuhan adalah syarat kasih sayang, dan pelanggaran kecil berakibat pengusiran mutlak.",
      },
      {
        order: "III",
        title: "Hotel Occidental",
        tensionLevel: 7,
        summary:
          "Karl bekerja sebagai anak lift dua belas jam sehari. Kepala pelayan dan kepala portir memecatnya dalam sidang dadakan karena ia meninggalkan posnya untuk Robinson.",
        philosophicalPivot:
          "Hierarki modern menuntut pengawasan tanpa celah. Bukti dan alasan tidak berarti ketika atasan telah memutuskan.",
      },
      {
        order: "IV",
        title: "Brunelda",
        tensionLevel: 8,
        summary:
          "Karl dikurung sebagai pelayan di apartemen sempit Brunelda bersama Delamarche dan Robinson, di atas jalan tempat kampanye pemilihan hakim berlangsung.",
        philosophicalPivot:
          "Kebebasan Amerika berubah menjadi perbudakan rumah tangga. Demokrasi di jalan bersanding dengan penindasan di balkon.",
      },
      {
        order: "V",
        title: "Teater Alam Oklahama",
        tensionLevel: 5,
        summary:
          "Di arena pacuan kuda Clayton, Karl diterima sebagai pekerja teknik setelah melewati serangkaian meja pendaftaran. Ia naik kereta menuju barat.",
        philosophicalPivot:
          "Janji penerimaan universal muncul untuk pertama kali, namun bentuknya tetap administratif dan masa depannya tidak dituliskan.",
      },
    ],
    keyMotifs: [
      {
        motif: "Patung Liberty dengan pedang",
        symbolism:
          "Kafka mengganti obor dengan pedang. Kebebasan tampil sebagai kekuatan yang menghukum, bukan menerangi.",
      },
      {
        motif: "Koper dan payung yang hilang",
        symbolism:
          "Karl terus kehilangan barang bawaannya. Benda dari Eropa adalah sisa identitas yang terkikis di negeri baru.",
      },
      {
        motif: "Lift dan tangga",
        symbolism:
          "Gerak naik turun di hotel menggambarkan mobilitas sosial yang tampak mungkin tetapi berlangsung dalam ruang tertutup.",
      },
      {
        motif: "Sidang-sidang kecil",
        symbolism:
          "Kapten kapal, paman, dan kepala pelayan masing-masing menggelar pemeriksaan. Novel ini adalah rangkaian proses pengadilan dalam skala kecil.",
      },
    ],
    characters: [
      {
        id: "karl-rossmann",
        name: "Karl Roßmann",
        role: "Protagonis, imigran berusia enam belas tahun",
        allegoricalFunction:
          "Kepolosan yang terus diuji. Ia satu-satunya protagonis novel Kafka yang memiliki nama lengkap.",
        relationToProtagonist: "Pusat narasi.",
      },
      {
        id: "heizer",
        name: "Juru Api (Der Heizer)",
        role: "Awak kapal Jerman",
        allegoricalFunction:
          "Pekerja kecil yang merasa dirugikan oleh atasannya. Ia mewakili tuntutan keadilan yang tidak pernah dipenuhi.",
        relationToProtagonist: "Karl membelanya dan merasakan ikatan seperti anak dengan ayah sebelum harus meninggalkannya.",
      },
      {
        id: "onkel-jakob",
        name: "Senator Edward Jakob",
        role: "Paman Karl, pengusaha di New York",
        allegoricalFunction:
          "Figur ayah yang kaya dan disiplin. Kasih sayangnya bergantung pada kepatuhan terhadap prinsip.",
        relationToProtagonist: "Mengangkat Karl lalu membuangnya dengan sepucuk surat.",
      },
      {
        id: "delamarche-robinson",
        name: "Delamarche dan Robinson",
        role: "Dua gelandangan, Prancis dan Irlandia",
        allegoricalFunction:
          "Pasangan pengganggu yang menempel pada Karl, mendahului pasangan pembantu Artur dan Jeremias dalam 'Das Schloss'.",
        relationToProtagonist: "Menyebabkan Karl dipecat dari hotel dan kemudian memperbudaknya di rumah Brunelda.",
      },
      {
        id: "oberkochin",
        name: "Kepala Juru Masak (Oberköchin)",
        role: "Pengelola dapur Hotel Occidental, berasal dari Wina",
        allegoricalFunction:
          "Kebaikan keibuan dalam dunia kerja yang keras, namun tidak cukup kuat menahan aturan hierarki.",
        relationToProtagonist: "Memberi Karl pekerjaan dan berusaha membelanya ketika ia dipecat.",
      },
    ],
    excerpts: [
      {
        id: "verschollene-incipit",
        contextLabel: "Kalimat pembuka, bab 'Der Heizer'",
        germanOriginal:
          "Als der sechzehnjährige Karl Roßmann, der von seinen armen Eltern nach Amerika geschickt worden war, weil ihn ein Dienstmädchen verführt und ein Kind von ihm bekommen hatte, in dem schon langsam gewordenen Schiff in den Hafen von New York einfuhr, erblickte er die schon längst beobachtete Statue der Freiheitsgöttin wie in einem plötzlich stärker gewordenen Sonnenlicht.",
        indonesianTranslation:
          "Ketika Karl Roßmann yang berusia enam belas tahun, yang dikirim orang tuanya yang miskin ke Amerika karena seorang pembantu rumah tangga telah menggodanya dan mendapat anak darinya, memasuki pelabuhan New York di atas kapal yang lajunya sudah melambat, ia melihat patung Dewi Kebebasan, yang sudah lama ia amati, seolah-olah dalam cahaya matahari yang tiba-tiba menguat.",
        literaryNote:
          "Kalimat panjang ini menumpuk latar belakang hukuman Karl sebelum ia sempat melihat Amerika. Kesalahan yang bukan miliknya menjadi alasan keberangkatannya.",
      },
      {
        id: "verschollene-schwert",
        contextLabel: "Lanjutan paragraf pembuka",
        germanOriginal:
          "Ihr Arm mit dem Schwert ragte wie neuerdings empor, und um ihre Gestalt wehten die freien Lüfte.",
        indonesianTranslation:
          "Lengannya yang memegang pedang menjulang seolah baru saja diangkat, dan di sekeliling sosoknya berembus udara bebas.",
        literaryNote:
          "Pedang menggantikan obor. Para penafsir masih memperdebatkan apakah ini kekeliruan disengaja atau tanda awal dunia yang menghukum.",
      },
      {
        id: "verschollene-oklahama",
        contextLabel: "Poster perekrutan, fragmen Oklahama",
        germanOriginal: "Das große Theater in Oklahama ruft euch!",
        indonesianTranslation: "Teater Agung di Oklahama memanggil kalian!",
        literaryNote:
          "Ejaan 'Oklahama' berasal dari buku Holitscher dan dipertahankan dalam edisi kritis. Panggilan terbuka ini adalah kebalikan dari puri yang tidak pernah memanggil.",
      },
    ],
    historicalContext:
      "Kafka memulai versi pertama novel ini pada musim panas 1911 dan menghancurkannya, lalu menulis ulang sejak September 1912, dalam masa yang sama dengan 'Das Urteil' dan 'Die Verwandlung'. Penulisan terhenti pada Januari 1913 dan dilanjutkan sebentar pada Oktober 1914 dengan bab Oklahama. Banyak kerabat Kafka dari pihak ibu beremigrasi ke Amerika, dan gambaran kota modern dalam novel ini mencerminkan perhatian Kafka pada teknologi, ritme kerja industri, dan migrasi massal sebelum Perang Dunia I.",
  },
  {
    id: "die-verwandlung",
    catalogCode: "KF-04",
    germanTitle: "Die Verwandlung",
    indonesianTitle: "Metamorfosis",
    yearWritten: "1912",
    yearPublished: "1915",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Kurt Wolff Verlag, Leipzig (seri Der Jüngste Tag, jilid 22/23)",
    category: "novela",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Naskah tulisan tangan ditulis antara 17 November dan 7 Desember 1912. Cerita terbit pertama kali pada Oktober 1915 dalam majalah Die weißen Blätter yang disunting René Schickele, lalu sebagai buku pada November 1915. Naskah aslinya kini disimpan di Bodleian Library, Oxford.",
    openingThesis:
      "Seorang pedagang keliling terbangun sebagai serangga raksasa, dan yang paling ia cemaskan adalah keterlambatan kerja serta nasib keuangan keluarganya.",
    synopsis:
      "Gregor Samsa, penopang ekonomi keluarganya sejak usaha ayahnya bangkrut, mendapati dirinya berubah menjadi serangga raksasa. Kepala kantor datang menagih alasan keterlambatannya dan melarikan diri ketakutan saat melihatnya. Ayah Gregor menggiringnya kembali ke kamar dengan tongkat. Adiknya, Grete, awalnya merawatnya dan memberinya makanan sisa, sedangkan ibunya pingsan ketika melihatnya. Keluarga mulai bekerja, menyewakan kamar kepada tiga penghuni kos, dan menyingkirkan perabot Gregor. Sang ayah melemparinya dengan apel, dan satu apel tertanam membusuk di punggungnya. Ketika Gregor keluar karena terpikat permainan biola Grete, para penghuni kos membatalkan sewa. Grete menyatakan bahwa makhluk itu harus disingkirkan. Gregor mati malam itu. Keluarga berjalan-jalan ke luar kota dengan trem dan memikirkan masa depan Grete yang tumbuh dewasa.",
    philosophicalExegesis: [
      "Keganjilan terbesar novela ini bukan transformasinya, melainkan ketenangan nadanya. Narator tidak menjelaskan sebab perubahan Gregor, dan Gregor sendiri lebih risau tentang kereta pagi yang terlewat daripada tentang tubuhnya. Kafka membalik struktur dongeng metamorfosis: tidak ada kutukan, tidak ada penebusan, dan tidak ada pelajaran moral. Perubahan itu hanya membuka kenyataan yang selama ini tersembunyi, yaitu bahwa nilai Gregor bagi keluarganya terletak sepenuhnya pada penghasilannya.",
      "Kata 'Ungeziefer' dalam bahasa Jerman lama merujuk pada binatang kotor yang tidak layak dikorbankan. Kafka menolak keras usulan penerbit untuk menggambarkan serangga di sampul buku, dan menulis kepada Kurt Wolff pada Oktober 1915 bahwa serangga itu sendiri tidak boleh digambar. Sampul karya Ottomar Starke akhirnya menampilkan seorang pria yang menutup wajah di depan pintu terbuka. Penolakan ini menjaga agar 'Ungeziefer' tetap menjadi status, bukan spesies: Gregor menjadi sesuatu yang tidak lagi diakui sebagai manusia.",
      "Kematian Gregor diikuti oleh kebangkitan keluarganya. Ayah yang tadinya lemah kini berseragam dan berwibawa, dan Grete berubah dari gadis menjadi perempuan dewasa. Pembaca dihadapkan pada pertanyaan yang tidak nyaman: apakah pengorbanan Gregor selama bertahun-tahun justru menahan keluarganya dalam ketergantungan? Kafka tidak memberi jawaban. Ia menutup cerita dengan tubuh muda Grete yang meregang di bawah sinar matahari, gambaran kehidupan yang terus berjalan dengan tenang setelah satu anggota keluarga disingkirkan.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Pagi Transformasi",
        tensionLevel: 7,
        summary:
          "Gregor terbangun, berusaha bangkit dari ranjang, dan mendengar kepala kantor tiba. Ia membuka pintu dengan rahang, dan ayahnya mengusirnya kembali ke kamar dengan tongkat hingga ia terluka.",
        philosophicalPivot:
          "Pertemuan pertama dengan dunia luar membuktikan bahwa bahasa Gregor tidak lagi dipahami. Ia tetap berpikir sebagai manusia, tetapi diperlakukan sebagai hewan.",
      },
      {
        order: "II",
        title: "Perawatan Grete dan Pengosongan Kamar",
        tensionLevel: 6,
        summary:
          "Grete menguji makanan apa yang disukai Gregor. Ia dan ibunya mengosongkan kamar agar Gregor leluasa merayap. Gregor menempel pada gambar wanita bermantel bulu. Ayah melemparinya dengan apel.",
        philosophicalPivot:
          "Pengosongan kamar adalah penghapusan masa lalu manusiawi Gregor. Apel yang membusuk di punggungnya menjadi luka yang tidak pernah sembuh.",
      },
      {
        order: "III",
        title: "Penghuni Kos dan Biola",
        tensionLevel: 9,
        summary:
          "Tiga penghuni kos tinggal di rumah. Gregor keluar mendengar Grete bermain biola, para penghuni kos marah, dan Grete menuntut agar makhluk itu disingkirkan.",
        philosophicalPivot:
          "Musik membangkitkan kerinduan Gregor yang paling manusiawi tepat pada saat ia paling ditolak.",
      },
      {
        order: "IV",
        title: "Kematian di Fajar",
        tensionLevel: 8,
        summary:
          "Gregor mengenang keluarganya dengan haru dan cinta, lalu mati saat menara jam berdentang tiga. Pembantu tua menemukan jasadnya yang kering dan menyapunya.",
        philosophicalPivot:
          "Kematian Gregor disetujui oleh Gregor sendiri. Ia menginternalisasi keputusan keluarganya.",
      },
      {
        order: "V",
        title: "Perjalanan Trem",
        tensionLevel: 2,
        summary:
          "Keluarga Samsa mengambil cuti, mengusir para penghuni kos, dan naik trem ke luar kota. Mereka melihat Grete telah menjadi gadis cantik yang siap dinikahkan.",
        philosophicalPivot:
          "Ketegangan turun ke titik nol. Kelegaan keluarga adalah penutup paling dingin dalam karya Kafka.",
      },
    ],
    keyMotifs: [
      {
        motif: "Pintu kamar Gregor",
        symbolism:
          "Pintu yang dikunci, dibuka, dan dibanting menjadi batas antara manusia dan bukan manusia. Siapa yang menguasai pintu, menguasai Gregor.",
      },
      {
        motif: "Apel",
        symbolism:
          "Buah dari kisah kejatuhan manusia dilemparkan oleh sang ayah. Ia menjadi tanda hukuman patriarkal yang tertanam di tubuh anak.",
      },
      {
        motif: "Biola Grete",
        symbolism:
          "Gregor pernah berencana menyekolahkan Grete ke konservatori. Musik adalah satu-satunya hal yang masih menghubungkan Gregor dengan kemanusiaannya.",
      },
      {
        motif: "Jendela dan rumah sakit di seberang jalan",
        symbolism:
          "Penglihatan Gregor memburuk hingga rumah sakit di seberang tak terlihat lagi. Dunia luar menghilang bersama kemampuan tubuhnya.",
      },
    ],
    characters: [
      {
        id: "gregor-samsa",
        name: "Gregor Samsa",
        role: "Protagonis, pedagang keliling kain",
        allegoricalFunction:
          "Pekerja yang identitasnya habis untuk melayani utang keluarga. Nama 'Samsa' memiliki pola vokal yang sama dengan 'Kafka'.",
        relationToProtagonist: "Pusat narasi hingga kematiannya; setelah itu sudut pandang beralih ke keluarga.",
      },
      {
        id: "grete-samsa",
        name: "Grete Samsa",
        role: "Adik Gregor, tujuh belas tahun",
        allegoricalFunction:
          "Peralihan dari belas kasihan ke penolakan. Ia satu-satunya yang merawat Gregor dan juga yang pertama menuntut ia disingkirkan.",
        relationToProtagonist: "Orang yang paling dicintai Gregor.",
      },
      {
        id: "vater-samsa",
        name: "Ayah Samsa",
        role: "Kepala keluarga yang bangkrut",
        allegoricalFunction:
          "Otoritas patriarkal yang bangkit kembali saat anaknya jatuh. Ia mengenakan seragam pelayan bank dan tidur dengan seragam itu.",
        relationToProtagonist: "Mengusir Gregor dengan tongkat dan melukainya dengan apel.",
      },
      {
        id: "mutter-samsa",
        name: "Ibu Samsa",
        role: "Ibu yang menderita asma",
        allegoricalFunction:
          "Kasih yang tak berdaya. Ia memohon agar suaminya tidak membunuh Gregor, tetapi tidak mampu melindunginya.",
        relationToProtagonist: "Pingsan ketika melihat Gregor; tetap menyebutnya sebagai anaknya.",
      },
    ],
    excerpts: [
      {
        id: "verwandlung-incipit",
        contextLabel: "Kalimat pembuka, bagian I",
        germanOriginal:
          "Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.",
        indonesianTranslation:
          "Ketika Gregor Samsa terbangun pada suatu pagi dari mimpi-mimpi yang gelisah, ia mendapati dirinya di atas ranjang telah berubah menjadi seekor serangga raksasa yang mengerikan.",
        literaryNote:
          "'Ungeheuer' dan 'Ungeziefer' sama-sama diawali awalan negatif 'un-'. Keduanya menandai sesuatu yang berada di luar tatanan, bukan sekadar hewan tertentu.",
      },
      {
        id: "verwandlung-kein-traum",
        contextLabel: "Paragraf kedua, bagian I",
        germanOriginal: "»Was ist mit mir geschehen?« dachte er. Es war kein Traum.",
        indonesianTranslation: "'Apa yang terjadi padaku?' pikirnya. Itu bukan mimpi.",
        literaryNote:
          "Tiga kata 'Es war kein Traum' menutup kemungkinan tafsir yang menenangkan. Kafka menolak memberi jalan keluar melalui mimpi.",
      },
      {
        id: "verwandlung-schluss",
        contextLabel: "Kalimat penutup, bagian III",
        germanOriginal:
          "Und es war ihnen wie eine Bestätigung ihrer neuen Träume und guten Absichten, als am Ziele ihrer Fahrt die Tochter als erste sich erhob und ihren jungen Körper dehnte.",
        indonesianTranslation:
          "Dan bagi mereka terasa seperti penegasan atas mimpi-mimpi baru dan niat baik mereka ketika, di akhir perjalanan, sang putri yang pertama bangkit dan meregangkan tubuh mudanya.",
        literaryNote:
          "Kata 'Träume' kembali muncul: novela dibuka dengan mimpi gelisah Gregor dan ditutup dengan mimpi baru keluarganya.",
      },
    ],
    historicalContext:
      "Kafka menulis 'Die Verwandlung' sambil menghentikan sementara penulisan 'Der Verschollene', dalam masa awal korespondensinya yang intens dengan Felice Bauer. Ia bekerja di kantor asuransi pada siang hari dan menulis di malam hari di kamarnya di apartemen orang tua di Niklasstraße, Praha. Pada 24 November 1912 ia membacakan bagian awal cerita kepada teman-temannya. Penerbitan sempat tertunda karena pecahnya perang, sampai Schickele memuatnya di Die weißen Blätter pada 1915.",
  },
  {
    id: "in-der-strafkolonie",
    catalogCode: "KF-05",
    germanTitle: "In der Strafkolonie",
    indonesianTitle: "Di Koloni Hukuman",
    yearWritten: "1914",
    yearPublished: "1919",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Kurt Wolff Verlag, Leipzig",
    category: "novela",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Ditulis pada Oktober 1914 saat Kafka mengambil cuti dua minggu untuk melanjutkan 'Der Process'. Kurt Wolff ragu menerbitkannya karena dianggap terlalu mengerikan. Kafka membacakannya di Galerie Goltz, München, pada 10 November 1916, dan beberapa pendengar dilaporkan meninggalkan ruangan. Terbit sebagai buku pada 1919. Naskah tulisan tangan tidak ditemukan; yang tersisa hanya bukti cetak.",
    openingThesis:
      "Seorang perwira memperagakan dengan penuh semangat mesin eksekusi yang menuliskan putusan hukuman di tubuh terpidana, kepada seorang penjelajah yang diundang untuk menyaksikannya.",
    synopsis:
      "Di sebuah koloni hukuman tropis, seorang Forschungsreisender (penjelajah peneliti) diundang menyaksikan eksekusi seorang serdadu yang dituduh tidur saat jaga dan melawan atasannya. Perwira yang menjalankan mesin itu menjelaskan cara kerjanya: terpidana dibaringkan di Bett, lalu Egge (garu) berjarum menuliskan pasal yang dilanggar ke kulitnya selama dua belas jam. Terpidana tidak diberi tahu hukumannya karena ia akan 'mengalaminya di tubuhnya'. Perwira itu setia pada komandan lama yang merancang mesin, sedangkan komandan baru ingin menghapus sistem tersebut. Ketika penjelajah menolak mendukung, perwira membebaskan terpidana dan membaringkan dirinya sendiri di mesin dengan tulisan 'Sei gerecht!' (Berlaku adillah!). Mesin rusak, berantakan, dan membunuhnya secara langsung tanpa memberi pencerahan yang dijanjikan. Penjelajah mengunjungi makam komandan lama di bawah meja kedai teh, lalu pergi dengan perahu sambil mencegah serdadu dan terpidana ikut melompat.",
    philosophicalExegesis: [
      "Mesin dalam cerita ini adalah gambaran paling harfiah dari gagasan Kafka bahwa hukum ditulis di tubuh. Putusan tidak dibacakan, tetapi diukir. Perwira itu percaya bahwa pada jam keenam terpidana akan mulai memahami tulisan melalui luka-lukanya, dan wajahnya akan memancarkan pencerahan. Kebenaran di sini bukan hasil penalaran, melainkan hasil penderitaan. Cerita ini menelanjangi keyakinan religius dan hukum yang memuliakan rasa sakit sebagai jalan pemahaman.",
      "Prinsip perwira 'Die Schuld ist immer zweifellos' (kesalahan selalu tak diragukan) adalah rumusan paling ringkas dari dunia hukum Kafka. Prinsip itu membalik praduga tak bersalah: proses pembuktian dianggap hanya akan memperkeruh kebenaran. Penjelajah sebagai pengamat Eropa liberal menolak sistem itu, tetapi ia menolak dengan diam dan menjaga jarak. Ia tidak menggugat, hanya menyatakan ketidaksetujuan secara pribadi. Kafka dengan demikian juga mengkritik humanisme yang sopan namun tidak mau terlibat.",
      "Kerusakan mesin saat perwira menghukum dirinya sendiri menunjukkan bahwa sistem itu tidak bisa bertahan tanpa iman para pelaksananya. Jarum besi menembus dahinya, dan wajahnya tetap seperti semasa hidup, tanpa tanda penebusan. Ramalan di makam komandan lama, bahwa ia akan bangkit dan merebut kembali koloni, menambahkan dimensi mesianik yang ganjil. Kafka tidak menunjukkan apakah tatanan lama sungguh mati atau hanya tertidur, dan pertanyaan itu terasa sangat tajam bagi pembaca yang hidup setelah abad kedua puluh.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Peragaan Mesin",
        tensionLevel: 5,
        summary:
          "Perwira menjelaskan bagian-bagian aparatus kepada penjelajah: Bett, Zeichner, dan Egge. Terpidana yang dirantai tidak memahami bahasa yang digunakan.",
        philosophicalPivot:
          "Kekaguman teknis perwira mengalihkan perhatian dari kenyataan bahwa mesin itu untuk membunuh.",
      },
      {
        order: "II",
        title: "Prosedur Tanpa Pembelaan",
        tensionLevel: 7,
        summary:
          "Perwira menceritakan bagaimana ia menjatuhkan putusan berdasarkan laporan seorang kapten saja, tanpa mendengar terdakwa.",
        philosophicalPivot:
          "'Die Schuld ist immer zweifellos': pembuktian dianggap sebagai sumber kekacauan.",
      },
      {
        order: "III",
        title: "Permohonan kepada Penjelajah",
        tensionLevel: 8,
        summary:
          "Perwira memohon agar penjelajah membela sistem lama di hadapan komandan baru. Penjelajah menolak dengan singkat.",
        philosophicalPivot:
          "Penolakan sang pengamat menjadi titik balik; seluruh tatanan bergantung pada satu pernyataan pihak luar.",
      },
      {
        order: "IV",
        title: "Perwira di Atas Ranjang",
        tensionLevel: 10,
        summary:
          "Perwira melepaskan terpidana, memasang tulisan 'Sei gerecht!', dan berbaring di mesin. Roda gigi berjatuhan dan garu menusuknya tanpa menulis.",
        philosophicalPivot:
          "Mesin tidak memberi pencerahan kepada penciptanya sendiri. Penebusan yang dijanjikan ternyata kosong.",
      },
      {
        order: "V",
        title: "Makam di Kedai Teh",
        tensionLevel: 6,
        summary:
          "Penjelajah membaca ramalan di batu nisan komandan lama, lalu bergegas ke pelabuhan dan mengancam serdadu serta terpidana dengan tali kapal agar tidak ikut.",
        philosophicalPivot:
          "Sang humanis melarikan diri dan meninggalkan para korban. Ketidakterlibatan menjadi bentuk kekerasan lain.",
      },
    ],
    keyMotifs: [
      {
        motif: "Tulisan di tubuh",
        symbolism:
          "Hukum yang tidak dibaca tetapi dirasakan. Teks dan luka menjadi satu.",
      },
      {
        motif: "Gambar rancangan komandan lama",
        symbolism:
          "Diagram yang tidak bisa dibaca penjelajah karena penuh hiasan garis. Kitab suci yang hanya dipahami oleh yang percaya.",
      },
      {
        motif: "Bubur nasi (Reisbrei)",
        symbolism:
          "Makanan yang diberikan kepada terpidana pada jam keenam. Kebutuhan tubuh tetap hadir bahkan di tengah ritual hukuman.",
      },
      {
        motif: "Pantai dan perahu",
        symbolism:
          "Jalan keluar bagi orang Eropa, tertutup bagi penduduk koloni. Geografi menjadi bentuk ketidakadilan.",
      },
    ],
    characters: [
      {
        id: "offizier",
        name: "Perwira (Der Offizier)",
        role: "Hakim dan pelaksana eksekusi",
        allegoricalFunction:
          "Penganut terakhir sistem lama, yang menyatukan hakim, jaksa, dan algojo dalam satu orang.",
        relationToProtagonist: "Berusaha meyakinkan penjelajah dan akhirnya mengorbankan dirinya di mesin.",
      },
      {
        id: "forschungsreisender",
        name: "Penjelajah Peneliti (Der Forschungsreisende)",
        role: "Tamu dari Eropa, saksi eksekusi",
        allegoricalFunction:
          "Kesadaran liberal yang menolak kekejaman tetapi enggan bertindak.",
        relationToProtagonist: "Sudut pandang cerita disaring melalui pengamatannya.",
      },
      {
        id: "verurteilter",
        name: "Terpidana (Der Verurteilte)",
        role: "Serdadu yang dihukum karena tidak menghormati atasan",
        allegoricalFunction:
          "Tubuh yang menjadi permukaan tulisan hukum, tanpa suara dan tanpa pemahaman.",
        relationToProtagonist: "Dibebaskan oleh perwira dan menonton kematian perwira dengan rasa ingin tahu.",
      },
      {
        id: "alter-kommandant",
        name: "Komandan Lama (Der alte Kommandant)",
        role: "Perancang mesin dan pendiri tatanan koloni",
        allegoricalFunction:
          "Bapak pendiri yang sudah mati tetapi tetap menguasai melalui ramalan dan pengikut setianya.",
        relationToProtagonist: "Tidak hadir secara fisik; makamnya tersembunyi di bawah meja kedai teh.",
      },
    ],
    excerpts: [
      {
        id: "strafkolonie-incipit",
        contextLabel: "Kalimat pembuka",
        germanOriginal:
          "»Es ist ein eigentümlicher Apparat«, sagte der Offizier zu dem Forschungsreisenden und überblickte mit einem gewissermaßen bewundernden Blick den ihm doch wohlbekannten Apparat.",
        indonesianTranslation:
          "'Ini aparatus yang istimewa,' kata sang perwira kepada penjelajah peneliti, dan memandangi aparatus yang sebenarnya sudah sangat ia kenal itu dengan tatapan yang seakan penuh kekaguman.",
        literaryNote:
          "Cerita dibuka dengan kekaguman, bukan kengerian. Nada teknis yang tenang menjadi sumber horor.",
      },
      {
        id: "strafkolonie-schuld",
        contextLabel: "Prinsip peradilan sang perwira",
        germanOriginal: "Die Schuld ist immer zweifellos.",
        indonesianTranslation: "Kesalahan selalu tak diragukan.",
        literaryNote:
          "Kalimat ini sering dibandingkan dengan kalimat pembuka 'Der Process' yang ditulis dalam bulan-bulan yang sama.",
      },
      {
        id: "strafkolonie-leib",
        contextLabel: "Jawaban perwira tentang mengapa terpidana tidak diberi tahu",
        germanOriginal: "Er erfährt es ja auf seinem Leib.",
        indonesianTranslation: "Toh ia akan mengetahuinya di tubuhnya sendiri.",
        literaryNote:
          "Kata kerja 'erfahren' berarti 'mengetahui' sekaligus 'mengalami'. Pengetahuan dan penderitaan disatukan dalam satu kata.",
      },
    ],
    historicalContext:
      "Cerita ini ditulis pada bulan-bulan pertama Perang Dunia I. Kafka dibebaskan dari wajib militer karena pekerjaannya di lembaga asuransi dianggap penting. Sumber-sumber yang diduga memengaruhinya termasuk novel Octave Mirbeau 'Le Jardin des supplices' (1899) dan diskusi tentang koloni hukuman pada masa itu, termasuk usulan Robert Heindl tentang deportasi narapidana. Pengalaman Kafka dengan mesin-mesin industri yang melukai pekerja, yang ia tangani sebagai ahli hukum asuransi, juga tampak dalam ketelitian deskripsi teknis aparatus.",
  },
  {
    id: "das-urteil",
    catalogCode: "KF-06",
    germanTitle: "Das Urteil",
    indonesianTitle: "Putusan",
    yearWritten: "1912",
    yearPublished: "1913",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Kurt Wolff Verlag, Leipzig (buku tahunan Arkadia, disunting Max Brod)",
    category: "cerpen",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Ditulis dalam satu malam di buku harian Kafka, kemudian terbit di buku tahunan sastra Arkadia pada 1913 dengan persembahan 'Für Fräulein Felice Bauer'. Edisi buku tersendiri terbit pada 1916 dalam seri Der Jüngste Tag. Teks tulisan tangan tetap berada di dalam buku harian Kafka yang kini disimpan di Bodleian Library, Oxford.",
    openingThesis:
      "Seorang pemuda yang baru bertunangan menulis surat kepada sahabatnya di Rusia, lalu dijatuhi hukuman mati dengan cara tenggelam oleh ayahnya sendiri, dan ia melaksanakannya.",
    synopsis:
      "Georg Bendemann, pedagang muda yang usahanya berkembang sejak ibunya wafat, menyelesaikan surat kepada seorang sahabat masa kecil yang berdagang di St. Petersburg dengan kurang berhasil. Ia memberitahukan pertunangannya dengan Frieda Brandenfeld. Georg membawa surat itu ke kamar ayahnya yang gelap. Sang ayah tiba-tiba meragukan keberadaan sahabat itu, lalu berdiri di atas ranjang dan menuduh Georg mengkhianati sahabatnya, menodai kenangan ibunya, dan menginginkan kematian ayahnya. Ia menyatakan bahwa ia sendiri telah lama menyurati sahabat itu. Akhirnya ia berteriak bahwa ia menghukum Georg mati dengan tenggelam. Georg berlari keluar, melewati pembantu di tangga, dan melompat dari jembatan ke sungai sambil berbisik bahwa ia selalu mencintai orang tuanya.",
    philosophicalExegesis: [
      "Kafka menganggap cerita ini sebagai terobosannya. Dalam buku harian 23 September 1912 ia mencatat bahwa ia menulis cerita itu dalam satu tarikan dari pukul sepuluh malam hingga pukul enam pagi, dan bahwa hanya dengan cara demikian, dengan keterbukaan total tubuh dan jiwa, sebuah tulisan dapat lahir. Bagi Kafka, 'Das Urteil' membuktikan bahwa menulis adalah kondisi eksistensial, bukan kegiatan sampingan.",
      "Inti cerita adalah pergeseran kekuasaan yang tiba-tiba. Pada awalnya Georg tampak sebagai pihak yang kuat: ia mengelola bisnis, akan menikah, dan merawat ayahnya yang tampak renta. Ketika sang ayah berdiri di atas ranjang dan menyentuh langit-langit, tatanan itu runtuh. Putusan ayah tidak memiliki dasar hukum, tetapi Georg menjalankannya seketika. Kekuasaan ayah ternyata tidak pernah hilang; ia hanya menunggu. Kafka sendiri menyebut bahwa sahabat di Petersburg mungkin merupakan titik pertemuan antara ayah dan anak, hal terbesar yang mereka miliki bersama.",
      "Sahabat di Rusia, yang tetap membujang dan gagal, dapat dibaca sebagai sisi lain dari Georg: kemungkinan hidup sebagai orang asing dan penyendiri, kemungkinan yang juga menghantui Kafka sebagai penulis. Pertunangan Georg menandai keputusan untuk memasuki kehidupan sosial yang normal, dan putusan sang ayah menghukum keputusan itu. Cerita ini ditulis dua hari setelah surat pertama Kafka kepada Felice Bauer, sehingga persembahannya kepada Felice menyimpan ironi yang mendalam.",
    ],
    structuralAnatomy: [
      {
        order: "I",
        title: "Surat ke St. Petersburg",
        tensionLevel: 2,
        summary:
          "Georg duduk di kamarnya pada Minggu pagi musim semi dan merenungkan sahabatnya di Rusia. Ia ragu apakah pantas mengabarkan keberhasilan dan pertunangannya.",
        philosophicalPivot:
          "Kehati-hatian Georg terhadap sahabatnya memperlihatkan rasa bersalah tersembunyi atas kebahagiaannya sendiri.",
      },
      {
        order: "II",
        title: "Kamar Ayah yang Gelap",
        tensionLevel: 4,
        summary:
          "Georg memasuki kamar ayahnya yang tidak dikunjunginya selama berbulan-bulan. Ayahnya bertanya apakah Georg sungguh mempunyai sahabat di Petersburg.",
        philosophicalPivot:
          "Kenyataan mulai goyah. Keberadaan sahabat itu dipertanyakan oleh pihak yang memegang otoritas.",
      },
      {
        order: "III",
        title: "Ayah Berdiri di Ranjang",
        tensionLevel: 8,
        summary:
          "Georg menggendong ayahnya ke ranjang dan menyelimutinya. Sang ayah melempar selimut, berdiri tegak, dan melancarkan tuduhan-tuduhan kepada Georg.",
        philosophicalPivot:
          "Pertanyaan 'apakah aku sudah tertutup?' yang diulang ayah bermakna ganda: diselimuti dan dikubur. Ia menolak keduanya.",
      },
      {
        order: "IV",
        title: "Putusan",
        tensionLevel: 10,
        summary:
          "Ayah mengumumkan bahwa ia telah menjadi wakil sang sahabat, lalu menjatuhkan hukuman mati dengan tenggelam.",
        philosophicalPivot:
          "Putusan bersifat performatif: diucapkan berarti terlaksana. Georg tidak membantah.",
      },
      {
        order: "V",
        title: "Jembatan",
        tensionLevel: 9,
        summary:
          "Georg berlari ke sungai, berpegangan pada pagar jembatan, menunggu bus lewat untuk menutupi suara jatuhnya, lalu melepaskan diri.",
        philosophicalPivot:
          "Kalimat terakhir tentang lalu lintas yang tak berujung menunjukkan bahwa dunia terus bergerak tanpa memperhatikan kematian satu orang.",
      },
    ],
    keyMotifs: [
      {
        motif: "Surat",
        symbolism:
          "Komunikasi tertulis yang menggantikan kehadiran. Kafka sendiri menjalin hampir semua hubungan intimnya melalui surat.",
      },
      {
        motif: "Selimut",
        symbolism:
          "Perawatan anak terhadap ayah berubah menjadi ancaman penguburan. Kasih dan permusuhan memakai gerakan yang sama.",
      },
      {
        motif: "Sungai dan jembatan",
        symbolism:
          "Sungai yang terlihat dari jendela Georg sejak paragraf pertama menjadi tempat putusan dilaksanakan. Akhir cerita sudah hadir sejak awal.",
      },
      {
        motif: "Sahabat di Petersburg",
        symbolism:
          "Sosok yang tidak pernah muncul, tetapi menjadi pusat perebutan antara ayah dan anak.",
      },
    ],
    characters: [
      {
        id: "georg-bendemann",
        name: "Georg Bendemann",
        role: "Protagonis, pedagang muda",
        allegoricalFunction:
          "Anak yang berusaha menggantikan ayahnya dan dihukum karena ambisi itu. Kafka menunjukkan kemiripan nama 'Bende' dengan 'Kafka' dalam jumlah huruf dan posisi vokal.",
        relationToProtagonist: "Pusat narasi.",
      },
      {
        id: "vater-bendemann",
        name: "Ayah Bendemann",
        role: "Ayah yang menua dan menduda",
        allegoricalFunction:
          "Otoritas yang tampak runtuh lalu kembali dengan kekuatan mutlak. Hakim yang putusannya tidak memerlukan alasan.",
        relationToProtagonist: "Menjatuhkan hukuman mati kepada anaknya.",
      },
      {
        id: "freund-petersburg",
        name: "Sahabat di St. Petersburg",
        role: "Sahabat masa kecil Georg yang merantau",
        allegoricalFunction:
          "Bayangan diri Georg yang membujang dan terasing. Kafka menyebutnya titik temu terbesar antara ayah dan anak.",
        relationToProtagonist: "Penerima surat Georg; diklaim sebagai sekutu oleh sang ayah.",
      },
      {
        id: "frieda-brandenfeld",
        name: "Frieda Brandenfeld",
        role: "Tunangan Georg dari keluarga berada",
        allegoricalFunction:
          "Kehidupan berumah tangga yang normal. Kafka mencatat bahwa inisialnya sama dengan Felice Bauer.",
        relationToProtagonist: "Pertunangan dengannya memicu tuduhan sang ayah.",
      },
    ],
    excerpts: [
      {
        id: "urteil-incipit",
        contextLabel: "Kalimat pembuka",
        germanOriginal: "Es war an einem Sonntagvormittag im schönsten Frühjahr.",
        indonesianTranslation: "Waktu itu Minggu pagi di puncak musim semi yang paling indah.",
        literaryNote:
          "Pembuka yang damai sengaja dibuat kontras dengan kekerasan yang segera menyusul.",
      },
      {
        id: "urteil-verurteilung",
        contextLabel: "Putusan sang ayah",
        germanOriginal: "Ich verurteile dich jetzt zum Tode des Ertrinkens!",
        indonesianTranslation: "Kini aku menghukummu mati dengan cara tenggelam!",
        literaryNote:
          "Kalimat ini adalah titik di mana judul cerita terwujud. Bentuk kalimat meniru formula putusan pengadilan.",
      },
      {
        id: "urteil-schluss",
        contextLabel: "Kalimat penutup",
        germanOriginal: "In diesem Augenblick ging über die Brücke ein geradezu unendlicher Verkehr.",
        indonesianTranslation: "Pada saat itu melintaslah di atas jembatan lalu lintas yang seakan tak ada habisnya.",
        literaryNote:
          "Kafka berkata kepada Brod bahwa ketika menulis kalimat ini ia membayangkan ejakulasi yang kuat. Kata 'Verkehr' juga berarti pergaulan dan hubungan seksual.",
      },
    ],
    historicalContext:
      "Malam 22 ke 23 September 1912 menjadi titik balik karier Kafka. Pada Agustus ia bertemu Felice Bauer di rumah keluarga Brod, dan pada 20 September ia menulis surat pertamanya kepada Felice. Dua hari kemudian ia menulis 'Das Urteil' dan pagi harinya membacakannya kepada adik-adiknya. Dalam masa-masa berikutnya lahir 'Die Verwandlung' dan sebagian besar 'Der Verschollene'. Kafka kelak menyebut 'Das Urteil' sebagai salah satu dari sedikit karyanya yang ingin ia pertahankan.",
  },
];
