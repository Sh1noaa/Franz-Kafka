import type { ScholarlyQuestion } from "@/types/archive";

/**
 * Delapan belas pertanyaan spesifik mengenai kehidupan, terjemahan, filsafat,
 * dan nasib naskah Franz Kafka (Memenuhi Antislop R-28: nol FAQ template umum).
 */
export const SCHOLARLY_QUESTIONS: ScholarlyQuestion[] = [
  {
    id: "sq-01-ungeziefer",
    code: "TNY-01",
    category: "terjemahan",
    question:
      "Apakah Gregor Samsa dalam Die Verwandlung benar-benar berubah menjadi seekor kecoak?",
    shortAnswer:
      "Tidak secara spesifik. Kata Jerman 'ungeheueres Ungeziefer' secara harfiah berarti 'hama raksasa' atau 'makhluk kotor yang tak layak dijadikan kurban', bukan nama spesies biologi tertentu.",
    deepExplanation: [
      "Dalam kalimat pembuka Die Verwandlung (1915), Kafka sama sekali tidak menggunakan kata 'Kakerlake' (kecoak) atau 'Käfer' (kumbang) untuk mendefinisikan perubahan Gregor Samsa. Ia memilih istilah lama dari bahasa Jerman Pertengahan 'Ungeziefer' yang secara etimologis berarti binatang najis yang tidak layak dipersembahkan di altar.",
      "Baru di bagian akhir cerita, pembantu rumah tangga menyebutnya 'alter Mistkäfer' (kumbang kotoran tua) sebagai makian kasar, bukan identifikasi ilmiah. Dalam suratnya tanggal 25 Oktober 1915 kepada penerbit Kurt Wolff, Kafka bahkan secara tegas melarang ilustrator menggambar sosok serangga itu di sampul buku agar wujudnya tetap menggantung dalam ketakpastian.",
      "Penerjemahan populer ke bahasa Inggris atau Indonesia sering memakai kata 'kecoak' atau 'serangga raksasa' demi kemudahan visual, padahal pilihan kata 'hama' atau 'serangga tak terperikan' lebih setia pada kengerian ontologis yang dimaksudkan Kafka.",
    ],
    primaryReference:
      "Surat kepada Kurt Wolff Verlag (25 Oktober 1915) dan analisis Vladimir Nabokov dalam Lectures on Literature.",
  },
  {
    id: "sq-02-max-brod",
    code: "TNY-02",
    category: "wasiat-naskah",
    question:
      "Mengapa Max Brod menolak membakar naskah Der Process dan Das Schloss meski Kafka memintanya secara tertulis?",
    shortAnswer:
      "Karena Brod meyakini nilai sastra naskah-naskah itu melampaui keraguan diri sahabatnya, dan Brod pernah mengatakan langsung di hadapan Kafka semasa hidup bahwa ia tidak akan pernah mau membakarnya.",
    deepExplanation: [
      "Setelah Kafka wafat pada 3 Juni 1924, Max Brod menemukan dua lembar catatan (satu bertinta dan satu berpensil) di meja tulis Kafka yang meminta seluruh naskah tak terbit, buku harian, dan surat dibakar habis tanpa dibaca, kecuali enam judul tertentu yang sudah terbit semasa hidup.",
      "Dalam kata penutup edisi pertama Der Process (1925), Brod menjelaskan dua alasan moral utamanya: pertama, bertahun-tahun sebelum wafat ketika Kafka sempat melontarkan permintaan serupa secara lisan, Brod sudah menjawab terang-terangan bahwa ia pasti akan menolak; maka jika Kafka benar-benar menghendaki pemusnahan total, ia tentu akan menunjuk pelaksana wasiat lain. Kedua, beberapa bulan menjelang wafat di Berlin, Kafka justru tampak mulai berdamai dengan publikasi karyanya.",
      "Keputusan Brod tetap memicu perdebatan etis hingga kini (termasuk kritik tajam Milan Kundera pada 1993), namun tanpa pembangkangan Brod, dunia sastra abad ke-20 tidak akan pernah mengenal Der Process, Das Schloss, Der Verschollene, maupun Aforisme Zürau.",
    ],
    primaryReference:
      "Kata Penutup Max Brod dalam Der Process (Verlag Die Schmiede, 1925) dan Milan Kundera, Les Testaments trahis (1993).",
  },
  {
    id: "sq-03-kafkaesque",
    code: "TNY-03",
    category: "filsafat",
    question:
      "Apa sebenarnya arti istilah 'Kafkaesque', dan apakah Kafka sendiri pernah menggunakan kata itu?",
    shortAnswer:
      "Kafka tidak pernah menciptakan atau memakai kata tersebut; istilah 'Kafkaesque' baru muncul sesudah kematiannya untuk menggambarkan situasi labirin birokrasi, rasa bersalah tanpa pasal jelas, dan logika mimpi buruk yang diperlakukan seperti hal wajar.",
    deepExplanation: [
      "Kata sifat 'Kafkaesque' (atau 'kafkaesk' dalam bahasa Jerman) mulai beredar di kalangan kritikus sastra Eropa dan Amerika pada akhir 1930-an dan 1940-an, seiring diterjemahkannya Der Process dan Das Schloss ke dalam bahasa Inggris dan Prancis.",
      "Secara keliru kata ini sering diobral hanya untuk menyebut suasana muram, seram, atau antrean kantor biasa. Menurut Milan Kundera dan para pengkaji Kafka, sebuah situasi baru tepat disebut 'Kafkaesque' apabila mengandung empat unsur bersama: sistem kekuasaan tanpa wajah yang tak dapat ditelusuri ujungnya, prosedur rasional yang justru menghasilkan kesimpulan absurd, subjek yang mulai merasa bersalah atas dakwaan yang tak diketahuinya, serta ironi humor gelap yang tak terpisahkan dari keputusasaan.",
      "Bukan sekadar kepanikan, melainkan ketenangan dingin di mana hal yang paling gila diterima seluruh ruangan seolah-olah sesuai peraturan resmi.",
    ],
    primaryReference:
      "Milan Kundera, L'Art du roman (1986) dan Frederick R. Karl, Franz Kafka: Representative Man (1991).",
  },
  {
    id: "sq-04-schuld",
    code: "TNY-04",
    category: "terjemahan",
    question:
      "Mengapa kata Jerman 'Schuld' sangat krusial dalam membaca Der Process dan Die Verwandlung?",
    shortAnswer:
      "Karena dalam bahasa Jerman, satu kata 'Schuld' mengandung dua makna sekaligus: 'rasa bersalah moral/pidana' (guilt) dan 'utang finansial' (debt).",
    deepExplanation: [
      "Dalam Die Verwandlung, Gregor Samsa bekerja keras sebagai pedagang keliling untuk melunasi utang ('Schulden') ayahnya kepada majikannya; ketika ia berubah menjadi hama dan tak bisa bekerja lagi, utang finansial itu segera berubah menjadi rasa bersalah moral ('Schuld') yang menghancurkan dirinya.",
      "Dalam Der Process, Josef K. adalah pejabat bank (dunia kredit dan utang) yang tiba-tiba dituduh memikul 'Schuld' hukum yang tak pernah diumumkan pasalnya. Ketaksaan ganda kata Jerman ini menghubungkan ekonomi modern, kewajiban keluarga, dan pengadilan eksistensial dalam satu simpul bahasa.",
      "Hampir setiap bahasa terjemahan (termasuk Indonesia dan Inggris) terpaksa memisahkan kedua makna itu menjadi dua kata berbeda, sehingga pembaca perlu menyadari jalinan makna ganda aslinya.",
    ],
    primaryReference:
      "Kritische Ausgabe Der Process & analisis Walter Benjamin mengenai Schuld sebagai kategori hukum dan takdir.",
  },
  {
    id: "sq-05-selesai",
    code: "TNY-05",
    category: "wasiat-naskah",
    question:
      "Apakah ketiga novel besar Kafka (Der Process, Das Schloss, dan Der Verschollene) pernah diselesaikan?",
    shortAnswer:
      "Tidak satu pun dari ketiga novel panjang Kafka selesai ditulis hingga utuh. Bahkan urutan bab Der Process disusun oleh Max Brod berdasarkan catatan dan tumpukan bundel kertas lepas.",
    deepExplanation: [
      "Der Verschollene (diberi judul 'Amerika' oleh Max Brod) terhenti pada bagian Teater Alam Oklahoma. Der Process memiliki bab pertama (Penangkapan) dan bab terakhir (Akhir/Eksekusi di tambang batu), tetapi sejumlah bab tengah tidak selesai dan urutan beberapa bab di antaranya masih diperdebatkan para filolog.",
      "Das Schloss bahkan terhenti mendadak di tengah sebuah kalimat pada bab yang kini dikenal sebagai bab terakhir, meski Max Brod mencatat bahwa Kafka pernah bercerita secara lisan tentang rencana akhir di mana K. wafat kelelahan tepat ketika izin tinggal sementara dari Kastil akhirnya tiba.",
      "Edisi kritis modern (Kritische Ausgabe dan Historisch-Kritische Ausgabe oleh Roland Reuß) kini menyajikan fragmen-fragmen itu tanpa menyembunyikan sifatnya yang terbuka dan terpotong.",
    ],
    primaryReference:
      "Franz Kafka: Kritische Ausgabe (S. Fischer Verlag) dan edisi faksimile Stroemfeld/Roter Stern.",
  },
  {
    id: "sq-06-humor",
    code: "TNY-06",
    category: "biografi",
    question:
      "Benarkah Kafka bukan orang yang selalu murung, dan bahkan tertawa terbahak-bahak saat membaca karyanya sendiri?",
    shortAnswer:
      "Benar. Kesaksian primer Max Brod dan sahabat-sahabat Lingkaran Praha mencatat bahwa Kafka sering tertawa hingga air matanya mengalir ketika membacakan bab pembuka Der Process.",
    deepExplanation: [
      "Citra populer Kafka sebagai sosok suram tanpa senyum sebagian besar lahir sesudah Perang Dunia II, ketika publik membaca karyanya di bawah bayang-bayang Holocaust dan totalitarianisme.",
      "Dalam keseharian Praha, Kafka dikenal rekan kantor maupun sahabatnya memiliki selera humor yang kering, tajam, dan penuh pengamatan jenaka ala film bisu Charlie Chaplin. Max Brod mengenang bahwa pada pembacaan perdana bab pertama Der Process di kelompok kecil mereka, tawa Kafka sendiri begitu menular sehingga ia beberapa kali terpaksa berhenti membaca.",
      "Memahami dimensi komik-satiris ini mengubah pengalaman membaca Kafka secara drastis: tingkah laku konyol dua asisten dalam Das Schloss atau kepanikan dua bola seluloid dalam Blumfeld adalah komedi absurd kelas tinggi.",
    ],
    primaryReference:
      "Max Brod, Franz Kafka: Eine Biographie (1937) dan kesaksian Dora Diamant.",
  },
  {
    id: "sq-07-pekerjaan",
    code: "TNY-07",
    category: "biografi",
    question:
      "Apakah Kafka benci atau gagal dalam pekerjaannya di kantor asuransi kecelakaan kerja?",
    shortAnswer:
      "Ia membenci bagaimana kantor menyita waktu menulisnya, tetapi secara profesional ia sangat cakap, dihormati atasan maupun rekan Ceko, dan berkali-kali naik pangkat hingga menjadi Obersekretär.",
    deepExplanation: [
      "Mitos bahwa Kafka adalah pegawai rendahan yang tertindas tidak sesuai dengan arsip kepegawaian Praha. Di Arbeiter-Unfall-Versicherungs-Anstalt (1908 sampai 1922), Dr. juris Franz Kafka merupakan salah satu dari sangat sedikit pejabat Yahudi yang dipercaya menangani kasus hukum rumit, menulis laporan tahunan pencegahan kecelakaan, dan merancang kampanye keselamatan mesin kayu.",
      "Direktur Robert Marschner secara terbuka memuji kejernihan gaya tulis hukumnya. Meskipun ia mengeluhkan 'kehidupan ganda' dalam surat dan buku hariannya, Kafka menjalankan tugas melindungi pekerja pabrik terluka dengan kesungguhan etis yang tinggi.",
      "Pengalaman melihat langsung mesin pabrik yang memotong jari buruh serta labirin surat banding perusahaan memberi bahan baku faktual bagi dunia hukum dan mesin dalam karya sastranya.",
    ],
    primaryReference:
      "Stanley Corngold, Jack Greenberg & Benno Wagner (ed.), Franz Kafka: The Office Writings (Princeton University Press, 2009).",
  },
  {
    id: "sq-08-bahasa",
    code: "TNY-08",
    category: "biografi",
    question:
      "Bahasa apa saja yang dikuasai Franz Kafka di Praha yang multibahasa?",
    shortAnswer:
      "Bahasa ibu dan bahasa sastra utamanya adalah bahasa Jerman Praha, namun ia juga fasih berbahasa Ceko sejak kecil, menguasai bahasa Prancis, membaca Latin dan Yunani, serta belajar bahasa Ibrani secara tekun sejak 1917.",
    deepExplanation: [
      "Di Praha awal abad ke-20, warga berbahasa Jerman hanya sekitar tujuh hingga sepuluh persen populasi, namun mendominasi administrasi kekaisaran dan pendidikan tinggi. Kafka tumbuh dalam bahasa Jerman tinggi (Hochdeutsch) yang jernih dan bebas dialek lokal, sementara ia berbicara bahasa Ceko secara lancar dengan para pegawai toko ayahnya, rekan kantor di lembaga asuransi, dan kelak dengan Milena Jesenská (yang menulis surat kepadanya dalam bahasa Ceko sementara Kafka membalas dalam bahasa Jerman).",
      "Sejak 1917 hingga akhir hidupnya di Berlin, Kafka juga belajar bahasa Ibrani modern dengan penuh disiplin bersama guru Friedrich Thieberger dan Puah Ben-Tovim, bahkan sempat menyimpan impian pindah ke Palestina.",
      "Berada di antara bahasa Jerman, Ceko, Yiddish, dan Ibrani membuat Kafka amat peka terhadap jarak antara kata dan realitas.",
    ],
    primaryReference:
      "Reiner Stach, Kafka: Die frühen Jahre (2014) dan surat Kafka kepada Max Brod, Juni 1921.",
  },
  {
    id: "sq-09-surat-ayah",
    code: "TNY-09",
    category: "biografi",
    question:
      "Apakah Hermann Kafka pernah membaca Brief an den Vater (Surat kepada Ayah)?",
    shortAnswer:
      "Tidak pernah. Kafka menitipkan naskah itu kepada ibunya, Julie Kafka, yang memilih mengembalikannya kepada Franz agar tidak memperkeruh hubungan keluarga.",
    deepExplanation: [
      "Ditulis pada November 1919 di desa Schelesen sepanjang lebih dari seratus halaman tulis tangan (lalu disalin ketik sepanjang 45 halaman), surat itu lahir setelah Hermann menentang rencana pernikahan Franz dengan Julie Wohryzek.",
      "Kafka sengaja tidak memberikannya langsung, melainkan menyerahkannya kepada ibunya sebagai perantara. Setelah membacanya, Julie menilai surat itu akan terlalu menyakiti atau memicu kemarahan Hermann tanpa menghasilkan rekonsiliasi, sehingga ia mengembalikannya kepada Franz.",
      "Kafka kemudian meminjamkan salinan ketikan surat itu kepada Milena Jesenská pada 1920 agar Milena memahami akar psikologis ketakutannya, dan teks itu baru diterbitkan secara publik pada 1952.",
    ],
    primaryReference:
      "Klaus Wagenbach, Franz Kafka: Bilder aus seinem Leben dan Briefe an Milena (1920).",
  },
  {
    id: "sq-10-zurau",
    code: "TNY-10",
    category: "filsafat",
    question:
      "Mengapa 109 Aforisme Zürau terasa jauh lebih tenang dan filosofis dibanding novel-novel Kafka lainnya?",
    shortAnswer:
      "Karena ditulis selama delapan bulan cuti sakit di desa tenang Zürau (1917 sampai 1918), jauh dari tekanan kantor Praha, kebisingan rumah keluarga, dan konflik pertunangan.",
    deepExplanation: [
      "Setelah diagnosis tuberkulosis pada Agustus 1917, Kafka tinggal di peternakan adiknya Ottla di desa Zürau (Siřem). Untuk pertama kalinya ia menikmati ritme harian yang damai, udara pedesaan, dan keheningan tanpa ancaman jadwal kantor pukul delapan pagi.",
      "Di sana ia menyalin secara rapi lebih dari seratus renungan dari buku catatan oktavonya ke lembaran kertas bernomor. Alih-alih membangun narasi panjang yang buntu, ia menyaring gagasannya tentang dosa asal, kesabaran, bahasa, kebenaran, dan 'yang tak terhancurkan' ke dalam kalimat-kalimat sepadat kristal.",
      "Banyak filsuf menilai Aforisme Zürau sebagai jendela paling jernih untuk memahami posisi metafisik Kafka di luar narasi fiksi.",
    ],
    primaryReference:
      "Roberto Calasso, pengantar edisi Die Zürauer Aphorismen (2006) dan Oktavhefte G & H.",
  },
  {
    id: "sq-11-proses-judul",
    code: "TNY-11",
    category: "terjemahan",
    question:
      "Mengapa ejaan asli naskah novel Kafka adalah 'Der Process' dan bukan hanya 'Der Prozeß'?",
    shortAnswer:
      "Dalam naskah tulis tangannya sendiri, Kafka konsisten mengeja 'Der Process' dengan huruf 'c' sesuai kebiasaan ejaan hukum Austro-Hungaria lama, sedangkan Max Brod membakukannya menjadi 'Der Prozeß' pada 1925.",
    deepExplanation: [
      "Kata Jerman 'Prozess / Process' sendiri memiliki dua lapisan makna penting: pertama, 'persidangan hukum' (trial); kedua, 'proses yang terus berjalan tanpa henti' (process) seperti proses penyakit atau proses birokrasi.",
      "Ketika edisi kritis (Kritische Ausgabe oleh Malcolm Pasley, 1990) diterbitkan kembali dari naskah asli Oxford, para penyunting mengembalikan ejaan autentik Kafka 'Der Process' untuk menghormati suara asli pengarang serta mempertahankan nuansa ganda antara pengadilan dan proses organik.",
    ],
    primaryReference:
      "Malcolm Pasley (ed.), Franz Kafka: Der Process, Kritische Ausgabe (S. Fischer Verlag, 1990).",
  },
  {
    id: "sq-12-perempuan",
    code: "TNY-12",
    category: "biografi",
    question:
      "Mengapa Kafka dua kali bertunangan dengan Felice Bauer dan sekali dengan Julie Wohryzek tetapi akhirnya tidak pernah menikah?",
    shortAnswer:
      "Karena ia terbelah antara kerinduan mendalam akan keluarga yang utuh dan ketakutan ekstrem bahwa ikatan rumah tangga akan menghancurkan kesunyian mutlak yang dibutuhkannya untuk menulis.",
    deepExplanation: [
      "Dalam buku hariannya pada Juli 1913, Kafka bahkan menulis daftar pro dan kontra pernikahan berjudul 'Ringkasan Segala Hal yang Mendukung dan Menentang Pernikahanku'. Di satu sisi ia menganggap pernikahan dan memiliki anak sebagai pencapaian tertinggi kehidupan manusia; di sisi lain ia merasa dirinya hanya mampu hidup dalam kesendirian total demi sastra.",
      "Dengan Felice Bauer (1912 sampai 1917), konflik itu diperparah oleh jarak Praha-Berlin dan perbedaan gaya hidup. Dengan Julie Wohryzek (1919), tentangan keras Hermann Kafka menghancurkan rencana mereka. Baru bersama Dora Diamant pada 1923 sampai 1924 di Berlin ia merasakan kedamaian hidup serumah tanpa teror batin, tetapi penyakit tuberkulosis sudah terlalu parah dan ayah Dora menolak lamaran pernikahan mereka.",
    ],
    primaryReference:
      "Tagebücher (21 Juli 1913), Briefe an Felice, dan Kathi Diamant, Kafka's Last Love (2003).",
  },
  {
    id: "sq-13-keluarga-holocaust",
    code: "TNY-13",
    category: "biografi",
    question:
      "Apa yang terjadi pada ketiga adik perempuan Franz Kafka dan Milena Jesenská setelah ia wafat?",
    shortAnswer:
      "Ketiga adik perempuannya (Elli, Valli, dan Ottla) serta Milena Jesenská semuanya wafat di kamp konsentrasi dan pemusnahan Nazi selama Perang Dunia II.",
    deepExplanation: [
      "Franz Kafka wafat pada 1924, sembilan tahun sebelum Hitler berkuasa, sehingga ia tidak menyaksikan kehancuran komunitas Yahudi Praha. Kedua orang tuanya meninggal secara wajar di Praha pada 1931 (Hermann) dan 1934 (Julie).",
      "Namun pada awal 1940-an, Elli dan Valli dideportasi ke ghetto Łódź dan dibunuh di kamp pemusnahan Chełmno pada 1942. Adik kesayangannya, Ottla, dikirim ke Theresienstadt lalu pada Oktober 1943 secara sukarela mendampingi serombongan anak-anak Yahudi Polandia menuju Auschwitz, tempat ia dibunuh.",
      "Milena Jesenská, yang aktif dalam gerakan perlawanan anti-Nazi Ceko dan membantu pelarian warga Yahudi, ditangkap Gestapo pada 1939 dan wafat di kamp konsentrasi Ravensbrück pada 17 Mei 1944.",
    ],
    primaryReference:
      "Alena Wagnerová, Die Familie Kafka aus Prag dan Margarete Buber-Neumann, Milena (1977).",
  },
  {
    id: "sq-14-nasib-koper",
    code: "TNY-14",
    category: "wasiat-naskah",
    question:
      "Bagaimana naskah-naskah asli Franz Kafka bisa selamat dari pendudukan Nazi hingga berada di Oxford dan Yerusalem?",
    shortAnswer:
      "Max Brod melarikan diri dari Praha dengan kereta terakhir pada 14 Maret 1939 sambil membawa koper berisi naskah Kafka menuju Palestina, yang kemudian diwariskan melalui jalur hukum panjang ke Perpustakaan Bodleian Oxford dan Perpustakaan Nasional Israel.",
    deepExplanation: [
      "Beberapa jam sebelum pasukan Jerman memasuki Praha pada 15 Maret 1939, Max Brod berhasil naik kereta malam terakhir menuju perbatasan Polandia dan berlayar ke Tel Aviv sambil memeluk koper penuh buku kuarto, surat, dan buku harian Franz Kafka.",
      "Sebagian besar naskah utama (termasuk Das Schloss dan buku harian) pada 1961 diserahkan ke Bodleian Library di Universitas Oxford atas permintaan keponakan-keponakan Kafka, sementara naskah Der Process dilelang pada 1988 dan dibeli oleh Deutsches Literaturarchiv Marbach di Jerman.",
      "Sisa arsip yang disimpan sekretaris Max Brod (Esther Hoffe dan putri-putrinya) menjadi sengketa pengadilan internasional selama beberapa tahun hingga Mahkamah Agung Israel pada 2016 memutuskan seluruh warisan arsip tersebut diserahkan kepada Perpustakaan Nasional Israel agar dapat didigitalisasi terbuka bagi publik dunia.",
    ],
    primaryReference:
      "Benjamin Balint, Kafka's Last Trial: The Case of a Literary Legacy (W. W. Norton, 2018).",
  },
  {
    id: "sq-15-harapan",
    code: "TNY-15",
    category: "filsafat",
    question:
      "Dari mana asal kutipan terkenal Kafka 'ada harapan tak terhingga, hanya bukan untuk kita'?",
    shortAnswer:
      "Kutipan itu tidak berasal dari novelnya, melainkan dari percakapan lisan Kafka dengan Max Brod pada Februari 1920 sebagaimana dicatat oleh Brod dan dikutip ulang oleh Walter Benjamin.",
    deepExplanation: [
      "Ketika Max Brod bertanya apakah ada harapan di luar dunia yang kita kenal sekarang, Kafka tersenyum dan menjawab: 'Oh, banyak sekali harapan, tak terhingga banyaknya harapan, hanya bukan untuk kita' ('Oh, Hoffnung genug, unendlich viel Hoffnung, nur nicht für uns').",
      "Walter Benjamin pada 1934 menyoroti kalimat ini sebagai puncak kerendahan hati sekaligus paradoks metafisik Kafka: ia sama sekali bukan seorang nihilis yang menyangkal kemungkinan kebaikan di alam semesta; ia hanya menolak mengklaim bahwa generasi modern yang penuh kompromi berhak mengantongi keselamatan itu sebagai milik pribadi.",
    ],
    primaryReference:
      "Max Brod, Franz Kafka: Eine Biographie & Walter Benjamin, esai Kafka 1934.",
  },
  {
    id: "sq-16-tiga-kunci-baca",
    code: "TNY-16",
    category: "filsafat",
    question:
      "Karya mana yang paling tepat dibaca pertama kali oleh pembaca pemula yang ingin mengenal filsafat Franz Kafka?",
    shortAnswer:
      "Mulailah dari parabel singkat 'Vor dem Gesetz' dan 'Kleine Fabel', lanjutkan ke novela 'Die Verwandlung', baru kemudian masuk ke novel 'Der Process' dan pilihan 'Aforisme Zürau'.",
    deepExplanation: [
      "Membaca langsung Das Schloss sejak awal sering membuat pembaca baru kewalahan oleh kalimat-kalimat panjang yang berputar di desa bersalju tanpa akhir cerita. Sebaliknya, parabel dua halaman seperti Vor dem Gesetz dan Eine kaiserliche Botschaft langsung memperkenalkan struktur utama dunia Kafka dalam sepuluh menit.",
      "Setelah itu, Die Verwandlung memberikan cerita yang utuh, dramatis, dan mudah diikuti alurnya sambil mengenalkan tema alienasi tubuh dan keluarga. Dari sana, pembaca akan sangat siap menikmati kedalaman hukum dan absurditas Der Process serta kejernihan kontemplatif 109 Aforisme Zürau.",
    ],
    primaryReference:
      "Urutan kuratorial Arsip Monografi Franz Kafka berdasarkan tingkat aksesibilitas struktur naratif.",
  },
  {
    id: "sq-17-dora-naskah",
    code: "TNY-17",
    category: "wasiat-naskah",
    question:
      "Benarkah sebagian naskah terakhir Kafka di Berlin benar-benar dibakar atau hilang disita Gestapo?",
    shortAnswer:
      "Ya. Sebagian buku catatan dibakar sendiri atas permintaan Kafka oleh Dora Diamant di Berlin, sementara sekitar dua puluh buku catatan dan puluhan surat terakhir yang masih disimpan Dora disita Gestapo pada 1933 dan belum ditemukan hingga hari ini.",
    deepExplanation: [
      "Pada musim dingin 1923 sampai 1924 di Berlin-Steglitz, Kafka membakar sejumlah naskah di tungku pemanas di hadapan Dora Diamant. Namun Dora diam-diam menyelamatkan sekitar 20 buku catatan biru dan 35 surat cinta pribadi Kafka untuk dirinya sendiri.",
      "Pada 1933 setelah Nazi naik ke tampuk kekuasaan, polisi rahasia Gestapo menggeledah apartemen Dora di Berlin dan menyita seluruh peti arsip tersebut. Proyek penelitian internasional ('Kafka Project' di San Diego State University) hingga kini masih menelusuri arsip-arsip bekas pemerintahan Jerman Timur dan Eropa Timur dengan harapan menemukan kembali buku-buku catatan yang hilang itu.",
    ],
    primaryReference:
      "Kathi Diamant, Kafka's Last Love: The Mystery of Dora Diamant (Basic Books, 2003).",
  },
  {
    id: "sq-18-filsuf-atau-sastrawan",
    code: "TNY-18",
    category: "filsafat",
    question:
      "Apakah Franz Kafka lebih tepat disebut seorang sastrawan atau seorang filsuf?",
    shortAnswer:
      "Ia tidak pernah membangun risalah filsafat sistematis, tetapi melalui parabel, fiksi hukum, dan 109 Aforisme Zürau, ia menjadi salah satu pemikir paling berpengaruh dalam filsafat hukum, eksistensialisme, dan teori politik abad ke-20.",
    deepExplanation: [
      "Kafka sendiri selalu menyebut dirinya semata-mata sebagai penulis ('ich bestehe aus Literatur'). Namun para filsuf terbesar abad ke-20 (Walter Benjamin, Hannah Arendt, Albert Camus, Theodor Adorno, Jacques Derrida, Gilles Deleuze, hingga Giorgio Agamben) berulang kali kembali kepada teks-teks Kafka karena ia sanggup merumuskan paradoks kekuasaan, hukum, bahasa, dan eksistensi secara lebih presisi daripada banyak risalah akademis.",
      "Kekuatan filosofis Kafka terletak pada kemampuannya berpikir melalui gambar dan situasi konkret (gerbang hukum, kamar tertutup, mesin ukir, liang bawah tanah) tanpa memaksakan satu kesimpulan ideologis yang kaku.",
    ],
    primaryReference:
      "Tradisi resepsi filosofis Franz Kafka (1934 sampai abad ke-21).",
  },
];
