import type { LiteraryWork } from "@/types/archive";

export const KAFKA_STORIES: LiteraryWork[] = [
  {
    id: "ein-hungerkuenstler",
    catalogCode: "KF-07",
    germanTitle: "Ein Hungerkünstler",
    indonesianTitle: "Seorang Seniman Lapar",
    yearWritten: "Musim semi 1922",
    yearPublished: "1922 (majalah Die Neue Rundschau), 1924 (buku)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Verlag Die Schmiede, Berlin (1924)",
    category: "cerpen",
    period: "tahun-akhir-1920-1924",
    manuscriptFate:
      "Kafka mengoreksi cetak coba jilid buku kumpulan ini di ranjang kematiannya di Sanatorium Kierling pada Mei 1924 ketika tenggorokannya tak lagi mampu menelan makanan padat.",
    openingThesis:
      "Ketika kemurnian seni tidak lagi dipahami penonton modern, pengakuan terakhir sang seniman justru meruntuhkan mitos pengorbanannya sendiri.",
    synopsis:
      "Mengisahkan kemerosotan minat masyarakat modern terhadap pertunjukan puasa profesional. Seorang seniman lapar yang dahulu dikagumi publik karena berpuasa empat puluh hari di dalam sangkar akhirnya tersingkir ke kandang sirkus pinggiran dekat kandang binatang buas. Dibiarkan berpuasa tanpa batas hingga terlupakan dan kurus kering di tumpukan jerami, ia membisikkan rahasia terakhirnya kepada pengawas sirkus sebelum digantikan oleh seekor macan kumbang muda yang liar dan lapar hidup.",
    philosophicalExegesis: [
      "Ein Hungerkünstler merupakan refleksi paling getir Kafka mengenai kedudukan seni asketis di hadapan industri hiburan massa. Sang impresario membatasi puasa menjadi empat puluh hari bukan karena sang seniman tidak sanggup melampauinya, melainkan karena perhatian penonton merosot sesudah hari keempat puluh. Di sini tuntutan pasar memotong potensi puncak penciptaan seni tepat ketika seniman merasa baru saja memulai.",
      "Ironi paling mendalam meledak di akhir cerita ketika sang seniman meminta maaf karena ia tidak pantas dikagumi: ia berpuasa semata-mata karena tidak pernah menemukan makanan yang disukainya. Dengan satu kalimat itu, asketisme yang tampak heroik berubah menjadi ketidakmampuan eksistensial menikmati dunia, cerminan terang dari konflik batin Kafka sendiri terhadap tubuh, makanan, dan kehidupan normal.",
      "Kehadiran macan kumbang (Panther) di sangkar yang sama sesudah sang seniman dikubur bersama jeraminya menciptakan kontras tajam ala Nietzschean: vitalitas biologis yang garang, spontan, dan tak terbebani kesadaran diri segera memikat kembali kerumunan penonton yang sebelumnya acuh tak acuh terhadap penderitaan spiritual.",
      "Secara biografis, membaca cerita ini bersama kondisi medis Kafka pada 1924 menghadirkan resonansi tragis yang nyaris tak tertahankan: pengarang yang menulis kisah kelaparan absolut itu akhirnya wafat karena tuberkulosis laring yang membuatnya benar-benar kelaparan di hari-hari terakhirnya.",
    ],
    structuralAnatomy: [
      {
        order: "TAHAP I",
        title: "Masa Keemasan Seni Puasa di Kota",
        tensionLevel: 4,
        summary:
          "Seluruh kota memadati sangkar sang seniman lapar sementara penjaga bergiliran mengawasi agar ia tidak makan diam-diam.",
        philosophicalPivot:
          "Penonton menyukai kecurigaan dan tontonan penderitaan, bukan integritas batin sang seniman.",
      },
      {
        order: "TAHAP II",
        title: "Batas Empat Puluh Hari Sang Impresario",
        tensionLevel: 6,
        summary:
          "Setiap hari keempat puluh sang seniman dipaksa berhenti dan disambut pesta meriah, membuatnya marah karena dilarang memecahkan rekornya sendiri.",
        philosophicalPivot:
          "Benturan antara ambisi estetis tak terbatas dan logika komersial pertunjukan.",
      },
      {
        order: "TAHAP III",
        title: "Tersingkir ke Sirkus Pinggiran",
        tensionLevel: 8,
        summary:
          "Selera publik berubah drastis; ia menandatangani kontrak dengan sirkus besar dan diletakkan di jalan menuju kandang hewan buas sehingga penonton melewatinya tanpa menoleh.",
        philosophicalPivot:
          "Seni yang terisolasi kehilangan saksi dan perlahan lenyap dari ingatan kolektif.",
      },
      {
        order: "TAHAP IV",
        title: "Pengakuan Terakhir dan Macan Kumbang",
        tensionLevel: 10,
        summary:
          "Pengawas menemukan tubuh ringkihnya di balik jerami, mendengar alasan sejatinya berpuasa, lalu mengisinya dengan macan kumbang yang melompat penuh gairah.",
        philosophicalPivot:
          "Kematian idealisme asketis digantikan oleh pesona vitalitas murni tanpa rasa bersalah.",
      },
    ],
    keyMotifs: [
      {
        motif: "Sangkar Berjerami",
        symbolism:
          "Ruang pemisahan antara seniman dan masyarakat yang sekaligus menjadi panggung dan penjara.",
      },
      {
        motif: "Angka Empat Puluh Hari",
        symbolism:
          "Gema tradisi puasa religius yang di dunia modern direduksi menjadi durasi tiket pertunjukan.",
      },
      {
        motif: "Makanan yang Tak Pernah Ditemukan",
        symbolism:
          "Ketidakcocokan mendasar antara jiwa yang menuntut kesempurnaan dan hidangan duniawi.",
      },
      {
        motif: "Macan Kumbang Muda",
        symbolism:
          "Kebebasan naluriah yang tampak melekat tepat di taringnya, kontras dengan kelumpuhan reflektif sang seniman.",
      },
    ],
    characters: [
      {
        id: "hk-seniman",
        name: "Sang Seniman Lapar",
        role: "Pelaku puasa profesional tanpa nama",
        allegoricalFunction:
          "Seniman modern yang kejujurannya melampaui batas pemahaman penonton.",
        relationToProtagonist: "Tokoh sentral cerita.",
      },
      {
        id: "hk-impresario",
        name: "Sang Impresario",
        role: "Manajer pertunjukan keliling",
        allegoricalFunction:
          "Perantara industri budaya yang mengubah penderitaan batin menjadi kalender bisnis.",
        relationToProtagonist: "Membatasi durasi puasa sekaligus mempromosikan ketenarannya.",
      },
      {
        id: "hk-pengawas",
        name: "Pengawas Sirkus",
        role: "Petugas yang menemukan sang seniman sekarat",
        allegoricalFunction:
          "Akal sehat pragmatis yang terheran-heran melihat manusia terus berpuasa meski tak ada lagi yang menghitung hari.",
        relationToProtagonist: "Saksi tunggal pengakuan rahasia terakhir sang seniman.",
      },
      {
        id: "hk-panther",
        name: "Macan Kumbang",
        role: "Penghuni baru sangkar",
        allegoricalFunction:
          "Triumf kehidupan biologis yang melampaui keraguan eksistensial.",
        relationToProtagonist: "Pengganti simbolik yang memulihkan kerumunan penonton.",
      },
    ],
    excerpts: [
      {
        id: "hk-ex-1",
        contextLabel: "Inti pengakuan akhir sang seniman",
        germanOriginal: "Weil ich nicht die Speise finden konnte, die mir schmeckt.",
        indonesianTranslation:
          "Karena aku tidak pernah dapat menemukan makanan yang sesuai dengan seleraku.",
        literaryNote:
          "Frasa kunci yang membalik seluruh makna cerita dari kebanggaan spiritual menjadi pengakuan keterasingan biologis.",
      },
      {
        id: "hk-ex-2",
        contextLabel: "Gema kebebasan sang macan kumbang",
        germanOriginal: "Die Freiheit schien irgendwo im Gebiß zu stecken.",
        indonesianTranslation:
          "Kebebasan tampak bersemayam di suatu tempat di balik deretan taringnya.",
        literaryNote:
          "Penutup tajam yang menegaskan perbedaan antara seni yang merana dan daya hidup yang tak perlu pembenaran.",
      },
    ],
    historicalContext:
      "Ditulis pada musim semi 1922 tepat menjelang pensiun resminya dari lembaga asuransi. Karya ini membentuk kuartet cerita akhir bersama Erstes Leid, Eine kleine Frau, dan Josefine, die Sängerin.",
  },
  {
    id: "vor-dem-gesetz",
    catalogCode: "KF-08",
    germanTitle: "Vor dem Gesetz",
    indonesianTitle: "Di Hadapan Hukum",
    yearWritten: "Desember 1914",
    yearPublished: "1915 (mingguan Selbstwehr), 1919 (Ein Landarzt)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Selbstwehr (Praha, 1915) dan Kurt Wolff Verlag (1919)",
    category: "parabel",
    period: "terobosan-1912-1915",
    manuscriptFate:
      "Diterbitkan sendiri oleh Kafka sebagai teks parabel otonom sekaligus menjadi inti perdebatan tafsir dalam Bab IX novel Der Process.",
    openingThesis:
      "Hukum tidak perlu mengunci pintunya untuk menyingkirkan manusia; cukup membuat kita percaya bahwa izin masuk hanya mungkin diberikan nanti.",
    synopsis:
      "Seorang pria dari desa datang memohon izin masuk ke dalam Hukum melalui gerbang yang terbuka lebar, tetapi penjaga gerbang berkata ia tidak bisa masuk sekarang. Ia duduk di bangku kecil bertahun-tahun, menghabiskan seluruh hartanya untuk menyogok sang penjaga, mempelajari bahkan kutu di kerah mantel bulunya, hingga tua dan hampir buta. Sesaat sebelum meninggal, ia bertanya mengapa tak seorang pun lain pernah meminta masuk, lalu penjaga berteriak bahwa pintu itu dibuat khusus untuk dirinya seorang dan kini akan ditutup.",
    philosophicalExegesis: [
      "Vor dem Gesetz merupakan teks yang paling banyak ditafsirkan dalam sejarah filsafat hukum abad ke-20, mengilhami tulisan kunci Jacques Derrida, Giorgio Agamben, Walter Benjamin, dan Hannah Arendt. Keajaibannya terletak pada kesederhanaan permukaan yang menyembunyikan labirin dialektis tak berdasar.",
      "Dalam kerangka Giorgio Agamben, parabel ini menggambarkan struktur 'keadaan pengecualian' dan kedaulatan: Hukum yang berlaku tanpa isi konkret ('Geltung ohne Bedeutung') justru mengikat subjek paling erat karena tidak ada aturan tertulis yang bisa dibantah atau dipatuhi secara tuntas.",
      "Sementara itu, dalam perdebatan di Katedral dalam Der Process, sang pastor menunjukkan kepada Josef K. bahwa kalimat-kalimat parabel tidak boleh diubah sedikit pun, sebab 'tulisan tidak dapat diubah dan berbagai opini sering kali hanyalah ungkapan keputusasaan atasnya'. Di sini Kafka menyingkap tradisi tafsir Talmudik di mana satu kalimat singkat membiakkan pembacaan yang saling bertentangan.",
      "Pertanyaan etis paling tajam bagi pembaca modern adalah tanggung jawab atas kelumpuhan sendiri: sang penjaga tidak pernah menyentuh pria dari desa secara fisik. Kepatuhan terhadap larangan verbal mengubah kebebasan yang terbuka di depan mata menjadi penantian seumur hidup.",
    ],
    structuralAnatomy: [
      {
        order: "TAHAP I",
        title: "Permohonan di Ambang Gerbang Terbuka",
        tensionLevel: 5,
        summary:
          "Pria dari desa terkejut mendapati akses ke Hukum ternyata berpenjaga dan bersyarat, lalu memutuskan menunggu ketimbang menerobos.",
        philosophicalPivot:
          "Runtuhnya keyakinan naif bahwa keadilan dapat diakses langsung tanpa mediasi.",
      },
      {
        order: "TAHAP II",
        title: "Bertahun-Tahun Menunggu dan Menyuap",
        tensionLevel: 7,
        summary:
          "Sang penjaga menerima seluruh hadiah semata-mata agar si pria tidak merasa telah melewatkan usaha apa pun.",
        philosophicalPivot:
          "Prosedur transaksional melanggengkan harapan kosong sekaligus rasa bersalah pemohon.",
      },
      {
        order: "TAHAP III",
        title: "Cahaya dari Kegelapan dan Pertanyaan Terakhir",
        tensionLevel: 9,
        summary:
          "Menjelang ajal, matanya melihat kilau tak padam memancar dari pintu Hukum, lalu ia menanyakan mengapa tak ada orang lain yang datang.",
        philosophicalPivot:
          "Kesadaran akan keunikan eksistensi baru tiba saat waktu telah habis.",
      },
      {
        order: "TAHAP IV",
        title: "Penutupan Pintu Khusus Baginya",
        tensionLevel: 10,
        summary:
          "Penjaga berteriak di telinga pria yang mulai tuli bahwa gerbang itu hanya diperuntukkan baginya seorang dan segera ditutup.",
        philosophicalPivot:
          "Hukum bersifat radikal-personal sekaligus ironis: ia menuntut keberanian langkah tunggal.",
      },
    ],
    keyMotifs: [
      {
        motif: "Gerbang yang Terbuka Lebar",
        symbolism:
          "Kebebasan teoretis yang secara praktis dilumpuhkan oleh wibawa otoritas.",
      },
      {
        motif: "Kutu di Kerah Bulu Penjaga",
        symbolism:
          "Fiksasi pada perincian birokratis kecil hingga melupakan tujuan eksistensial utama.",
      },
      {
        motif: "Cahaya yang Tak Padam",
        symbolism:
          "Sinar makna yang baru terlihat jelas ketika tubuh dan usia sudah tak sanggup melangkah.",
      },
      {
        motif: "Bangku Kecil di Samping Pintu",
        symbolism:
          "Kenyamanan pasif dalam penantian berkepanjangan.",
      },
    ],
    characters: [
      {
        id: "vg-pria",
        name: "Pria dari Desa (Mann vom Lande)",
        role: "Pemohon keadilan yang menua di ambang pintu",
        allegoricalFunction:
          "Warga modern yang menyerahkan nasibnya pada persetujuan institusi.",
        relationToProtagonist: "Tokoh utama parabel.",
      },
      {
        id: "vg-penjaga",
        name: "Penjaga Gerbang (Türhüter)",
        role: "Pejabat terendah dalam hierarki Hukum",
        allegoricalFunction:
          "Pelaksana prosedur yang mungkin sama terbelenggunya oleh sistem dengan orang yang ia tahan.",
        relationToProtagonist: "Penghalang verbal sekaligus satu-satunya teman bicara pria desa selama bertahun-tahun.",
      },
    ],
    excerpts: [
      {
        id: "vg-ex-1",
        contextLabel: "Pembukaan ikonik",
        germanOriginal: "Vor dem Gesetz steht ein Türhüter.",
        indonesianTranslation: "Di hadapan Hukum berdiri seorang penjaga gerbang.",
        literaryNote:
          "Enam kata Jerman yang membuka salah satu teks filsafat hukum paling berpengaruh sepanjang masa.",
      },
      {
        id: "vg-ex-2",
        contextLabel: "Penyingkapan penutup",
        germanOriginal: "Dieser Eingang war nur für dich bestimmt.",
        indonesianTranslation: "Pintu masuk ini diperuntukkan semata-mata bagimu.",
        literaryNote:
          "Mengubah struktur hukum yang semula tampak universal menjadi panggilan tunggal yang gagal dijawab.",
      },
    ],
    historicalContext:
      "Ditulis pada Desember 1914 di tengah gelombang pengerjaan Der Process. Kafka sangat bangga terhadap keutuhan parabel ini hingga memasukkannya secara terpisah ke dalam antologi Ein Landarzt (1919).",
  },
  {
    id: "ein-landarzt",
    catalogCode: "KF-09",
    germanTitle: "Ein Landarzt",
    indonesianTitle: "Seorang Dokter Desa",
    yearWritten: "Musim dingin 1916 sampai 1917",
    yearPublished: "1918 (almanak), 1919 (buku)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Kurt Wolff Verlag, Munich dan Leipzig",
    category: "cerpen",
    period: "masa-perang-zurau-1916-1919",
    manuscriptFate:
      "Ditulis di rumah sunyi Lorong Emas No. 22 dekat Kastel Praha dan menjadi judul buku kumpulan empat belas cerita yang didedikasikan Kafka kepada ayahnya.",
    openingThesis:
      "Sekali manusia menjawab panggilan keliru lonceng malam, seluruh hidupnya bisa terlempar ke badai salju tanpa pernah bisa pulang.",
    synopsis:
      "Di malam badai salju hebat, seorang dokter desa tua harus mengunjungi pasien sepuluh mil jauhnya sementara kudanya baru saja mati. Secara misterius seorang kusir kasar keluar dari kandang babi membawa dua kuda luar biasa kuat, tetapi kusir itu malah menuntut ditinggal bersama pembantu rumah tangga sang dokter, Rosa. Sekejap mata kereta membawa sang dokter ke ranjang seorang anak laki-laki yang semula tampak sehat namun ternyata memiliki luka terbuka sebesar telapak tangan penuh cacing di pinggangnya; sang dokter akhirnya ditelanjangi oleh penduduk desa dan melarikan diri telanjang di atas kuda lamban ke gurun salju abadi.",
    philosophicalExegesis: [
      "Ein Landarzt adalah karya Kafka yang paling dekat dengan logika mimpi surealis murni, jauh sebelum gerakan Surealisme Prancis diproklamasikan. Ruang dan waktu melentur ekstrem: jarak sepuluh mil ditempuh dalam satu kedipan mata ketika berangkat, tetapi perjalanan pulang berubah menjadi pengembaraan tak berujung di tengah dinginnya salju.",
      "Luka berwarna merah mawar (rosa) di tubuh anak laki-laki itu menggemakan nama pembantu rumah tangga Rosa yang dikorbankan sang dokter demi menunaikan tugas profesionalnya. Kafka menyindir dilema etis kaum profesional modern: demi memenuhi tuntutan masyarakat yang tak mungkin dipuaskan ('menulis resep itu mudah, tetapi memahami orang lain itu sulit'), sang dokter mengkhianati tanggung jawab terdekat di rumahnya sendiri.",
      "Dalam tafsir krisis budaya Eropa pasca-sekularisasi, sang dokter menggantikan peran pastor lama yang tak lagi dipercaya warga desa. Masyarakat kini menuntut penyembuhan mukjizat dari ilmu pengetahuan dan profesi sekuler, lalu siap menghukum sang profesional bila ia gagal menyelamatkan manusia dari kefanaan biologis.",
      "Pengorbanan tubuh yang penuh cacing di pinggang sang anak juga sering dikaitkan dengan bayang-bayang Perang Dunia I dan ketakutan batin Kafka terhadap penyakit tubuh yang hanya beberapa bulan kemudian terwujud sebagai tuberkulosis paru.",
    ],
    structuralAnatomy: [
      {
        order: "GERAK I",
        title: "Panggilan Darurat di Tengah Badai Salju",
        tensionLevel: 6,
        summary:
          "Kuda sang dokter mati karena kelelahan, tetapi dari kandang babi tua muncul dua kuda gaib bersama kusir brutal.",
        philosophicalPivot:
          "Kekuatan bawah sadar menerobos masuk ketika rasionalitas sehari-hari buntu.",
      },
      {
        order: "GERAK II",
        title: "Pengorbanan Rosa dan Perjalanan Sekejap",
        tensionLevel: 8,
        summary:
          "Demi bergegas menolong pasien, dokter membiarkan Rosa dikejar kusir di dalam rumah, lalu tiba seketika di halaman rumah pasien.",
        philosophicalPivot:
          "Kewajiban publik yang tergesa-gesa menghancurkan ruang domestik dan nurani pribadi.",
      },
      {
        order: "GERAK III",
        title: "Penemuan Luka Berwarna Mawar",
        tensionLevel: 9,
        summary:
          "Pemeriksaan kedua menyingkap luka menganga selebar telapak tangan berisi cacing merah muda yang mustahil disembuhkan.",
        philosophicalPivot:
          "Batas ilmu modern di hadapan penderitaan eksistensial yang sudah dibawa sejak lahir.",
      },
      {
        order: "GERAK IV",
        title: "Pengusiran ke Gurun Salju Tanpa Akhir",
        tensionLevel: 10,
        summary:
          "Keluarga dan anak-anak sekolah menelanjangi dokter dan membaringkannya di sebelah pasien; ia kabur dengan pakaian terseret dan terdampar selamanya di malam beku.",
        philosophicalPivot:
          "Satu jawaban terhadap panggilan palsu tak dapat diperbaiki lagi sepanjang hayat.",
      },
    ],
    keyMotifs: [
      {
        motif: "Lonceng Malam (Nachtglocke)",
        symbolism:
          "Panggilan eksistensial atau sosial yang keliru namun tak bisa diabaikan.",
      },
      {
        motif: "Luka Merah Mawar & Nama Rosa",
        symbolism:
          "Keterkaitan tak terpisahkan antara pengkhianatan pribadi dan penderitaan dunia yang coba disembuhkan.",
      },
      {
        motif: "Kuda-Kuda Gaib (Unirdische Pferde)",
        symbolism:
          "Energi irasional yang melesat menuju krisis tetapi berjalan merayap saat mencoba pulang.",
      },
      {
        motif: "Dokter sebagai Pengganti Imam",
        symbolism:
          "Beban penyelamatan metafisik yang dipindahkan masyarakat modern ke pundak profesi sekuler.",
      },
    ],
    characters: [
      {
        id: "ld-dokter",
        name: "Sang Dokter Desa",
        role: "Tabib tua yang kelelahan oleh tuntutan distrik",
        allegoricalFunction:
          "Individu terdidik yang terjebak antara harapan irasional publik dan ketidakberdayaan pribadinya.",
        relationToProtagonist: "Narator orang pertama.",
      },
      {
        id: "ld-kusir",
        name: "Sang Kusir (Pferdeknecht)",
        role: "Sosok liar yang keluar dari kandang babi",
        allegoricalFunction:
          "Dorongan instingtif dan kekerasan bawah sadar yang selalu menuntut imbalan mahal.",
        relationToProtagonist: "Menyediakan kuda sekaligus merampas Rosa.",
      },
      {
        id: "ld-rosa",
        name: "Rosa",
        role: "Pembantu rumah tangga yang setia",
        allegoricalFunction:
          "Kehidupan terdekat yang selama bertahun-tahun nyaris tak diperhatikan sang dokter hingga saat ia hilang.",
        relationToProtagonist: "Korban langsung dari kepanikan profesional sang dokter.",
      },
      {
        id: "ld-anak",
        name: "Anak Laki-Laki Pasien",
        role: "Penderita luka fatal di pinggang",
        allegoricalFunction:
          "Kemanusiaan yang terluka sejak kelahiran dan tidak terhibur oleh retorika medis.",
        relationToProtagonist: "Awalnya memohon dibiarkan mati, lalu menuntut diselamatkan.",
      },
    ],
    excerpts: [
      {
        id: "ld-ex-1",
        contextLabel: "Kritik atas profesi",
        germanOriginal: "Rezepte schreiben ist leicht, aber im übrigen sich mit den Leuten verständigen, ist schwer.",
        indonesianTranslation:
          "Menulis resep itu mudah, tetapi memahami sesama manusia dalam hal lainnya sungguh sulit.",
        literaryNote:
          "Kalimat tenang di tengah kepanikan surealis yang merangkum krisis komunikasi dalam dunia kerja modern.",
      },
      {
        id: "ld-ex-2",
        contextLabel: "Penutup tragedi lonceng malam",
        germanOriginal: "Einmal dem Fehlläuten der Nachtglocke gefolgt, es ist niemals gutzumachen.",
        indonesianTranslation:
          "Sekali menuruti dering keliru lonceng malam, hal itu tidak akan pernah dapat diperbaiki lagi.",
        literaryNote:
          "Kalimat penutup yang mengunci suasana keterlemparan permanen di luar waktu normal.",
      },
    ],
    historicalContext:
      "Lahir pada puncak ketenangan kreatif Kafka di Lorong Emas No. 22 pada musim dingin 1916 sampai 1917. Kumpulan Ein Landarzt terbit akhir 1919 dan menjadi koleksi cerpen paling matang yang disaksikan sendiri terbitnya oleh Kafka.",
  },
  {
    id: "der-bau",
    catalogCode: "KF-10",
    germanTitle: "Der Bau",
    indonesianTitle: "Liang Bawah Tanah",
    yearWritten: "Musim dingin 1923 sampai 1924",
    yearPublished: "1931",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Gustav Kiepenheuer Verlag (dalam Beim Bau der chinesischen Mauer)",
    category: "cerpen",
    period: "tahun-akhir-1920-1924",
    manuscriptFate:
      "Ditulis di Berlin-Steglitz saat hidup bersama Dora Diamant hanya beberapa bulan sebelum wafat; halaman-halaman terakhir naskah hilang atau tak pernah selesai.",
    openingThesis:
      "Semakin sempurna benteng keamanan yang dibangun pikiran untuk menyingkirkan bahaya, semakin benteng itu berubah menjadi ruang gema ketakutan sendiri.",
    synopsis:
      "Seekor makhluk penggali tanah yang tak pernah disebut spesiesnya menghabiskan seluruh hidupnya merancang sistem terowongan bawah tanah, puluhan ruang cadangan makanan, dan 'Alun-Alun Benteng' (Burgplatz) demi mencapai keamanan serta keheningan mutlak. Namun ketenangannya runtuh oleh satu suara desis sangat halus yang terdengar sama kuat di seluruh penjuru liang, memicu obsesi paranoid tentang seekor musuh besar tak terlihat yang sedang menggali ke arahnya.",
    philosophicalExegesis: [
      "Der Bau adalah studi psikologis dan arsitektural paling intens mengenai kecemasan modern, paranoia keamanan, dan kesadaran yang terperangkap di dalam dirinya sendiri. Setiap lorong tambahan yang digali untuk mencegah serangan justru menciptakan celah baru yang harus diawasi, hingga proyek keselamatan berubah menjadi siksaan tanpa jeda.",
      "Banyak kritikus, termasuk Theodor Adorno dan Reiner Stach, membaca liang bawah tanah ini dalam dua lapis sekaligus: pertama, sebagai alegori karya sastra Kafka sendiri yang dibangun penuh ketelitian di dalam isolasi; kedua, sebagai gema biologis tubuh Kafka yang sedang digerogoti suara desis paru-paru dan tenggorokan akibat tuberkulosis stadium lanjut.",
      "Suara desis misterius yang intensitasnya tidak berubah ke mana pun sang tokoh pergi mengisyaratkan kemungkinan paling mengerikan: bahaya itu tidak pernah datang dari luar, melainkan bunyi napas, aliran darah, atau sirkulasi udara dari liangnya sendiri. Pikiran rasional yang terlalu waspada akhirnya memburu bayangannya sendiri.",
      "Gaya kalimat dalam Der Bau terasa seperti arus kesadaran yang sesak tanpa jeda paragraf panjang, membuat pembaca merasakan langsung claustrophobia dan keletihan mental sang arsitek bawah tanah.",
    ],
    structuralAnatomy: [
      {
        order: "FASE I",
        title: "Kebanggaan atas Arsitektur Kesunyian",
        tensionLevel: 4,
        summary:
          "Narator membanggakan pintu masuk berlapis lumut, labirin pengalih, dan ruang pusat penyimpanan cadangan makanannya.",
        philosophicalPivot:
          "Ilusi bahwa keamanan mutlak dapat dirancang melalui perhitungan teknis.",
      },
      {
        order: "FASE II",
        title: "Kegelisahan di Permukaan Tanah",
        tensionLevel: 6,
        summary:
          "Ia keluar ke hutan untuk mengawasi pintu masuk liangnya dari luar, namun merasa terancam justru saat memandangi rumahnya sendiri.",
        philosophicalPivot:
          "Menjaga milik sendiri menuntut pemisahan diri dari ketenangan yang ingin dijaga.",
      },
      {
        order: "FASE III",
        title: "Munculnya Suara Desis Halus",
        tensionLevel: 8,
        summary:
          "Sepulangnya ke dalam tanah, keheningan dipecahkan oleh bunyi siulan tipis yang sama kuat di segala arah dan membuat seluruh rencananya kacau.",
        philosophicalPivot:
          "Satu gangguan kecil cukup membongkar bangunan psikologis yang dibangun bertahun-tahun.",
      },
      {
        order: "FASE IV",
        title: "Hipotesis tentang Binatang Raksasa dan Terhentinya Naskah",
        tensionLevel: 10,
        summary:
          "Ia mulai membongkar dinding liangnya sendiri untuk melacak sumber bunyi sambil membayangkan musuh besar yang terus mendekat, hingga kalimat naskah terputus di tengah ketegangan.",
        philosophicalPivot:
          "Upaya mencari keamanan absolut berakhir dengan penghancuran benteng itu sendiri.",
      },
    ],
    keyMotifs: [
      {
        motif: "Alun-Alun Benteng (Burgplatz)",
        symbolism:
          "Pusat kesadaran batin yang dipadati persediaan sekaligus kecemasan kehilangan.",
      },
      {
        motif: "Suara Desis Konstan (Zischen)",
        symbolism:
          "Ancaman tak teridentifikasi yang mungkin merupakan bunyi penyakit tubuh atau kecemasan pikiran sendiri.",
      },
      {
        motif: "Labirin Pengalih di Pintu Masuk",
        symbolism:
          "Strategi pertahanan mental yang melumpuhkan kebebasan keluar-masuk pemiliknya sendiri.",
      },
      {
        motif: "Menimbun dan Memindahkan Persediaan",
        symbolism:
          "Ritual kompulsif yang berusaha mengendalikan masa depan yang selalu tak pasti.",
      },
    ],
    characters: [
      {
        id: "db-penghuni",
        name: "Sang Penghuni Liang",
        role: "Arsitek sekaligus penjaga terowongan bawah tanah",
        allegoricalFunction:
          "Subjek modern yang terobsesi pada otonomi dan perlindungan mutlak hingga menyiksa dirinya sendiri.",
        relationToProtagonist: "Narator tunggal sepanjang cerita.",
      },
      {
        id: "db-musuh",
        name: "Makhluk Penggali yang Dibayangkan",
        role: "Ancaman tak kasatmata di balik dinding tanah",
        allegoricalFunction:
          "Proyeksi ketakutan akan maut, kritik luar, atau keruntuhan sistem pertahanan diri.",
        relationToProtagonist: "Tidak pernah terlihat secara langsung namun menguasai seluruh kesadaran narator.",
      },
    ],
    excerpts: [
      {
        id: "db-ex-1",
        contextLabel: "Pembukaan cerita",
        germanOriginal: "Ich habe den Bau eingerichtet und er scheint wohlgelungen.",
        indonesianTranslation:
          "Aku telah selesai menata liang ini dan tampaknya ia berhasil dibangun dengan baik.",
        literaryNote:
          "Kata 'scheint' (tampaknya) pada kalimat pertama langsung menanamkan benih keraguan yang akan meluas menghancurkan seluruh ketenangan cerita.",
      },
      {
        id: "db-ex-2",
        contextLabel: "Paradoks suara desis",
        germanOriginal: "Dieses Geräusch ist allerdings ein verhältnismäßig unschuldiges; ich hatte es gar nicht gehört, als ich kam.",
        indonesianTranslation:
          "Suara ini sesungguhnya tergolong tidak berbahaya; aku bahkan sama sekali tidak mendengarnya ketika baru tiba.",
        literaryNote:
          "Menunjukkan bagaimana perhatian obsesif mampu memperbesar gangguan mikro menjadi ancaman eksistensial.",
      },
    ],
    historicalContext:
      "Ditulis pada musim dingin hiperinflasi Berlin akhir 1923 bersama Dora Diamant. Dora mengenang bahwa Kafka menulis kisah ini dalam satu malam panjang penuh gairah di kamar dingin Berlin-Steglitz sebelum penyakit tenggorokan memaksanya kembali ke Praha dan Wina.",
  },
  {
    id: "josefine-die-saengerin",
    catalogCode: "KF-11",
    germanTitle: "Josefine, die Sängerin oder Das Volk der Mäuse",
    indonesianTitle: "Josefine sang Penyanyi, atau Bangsa Tikus",
    yearWritten: "Maret 1924",
    yearPublished: "April 1924 (Prager Presse), 1924 (Ein Hungerkünstler)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Prager Presse (20 April 1924) dan Verlag Die Schmiede",
    category: "cerpen",
    period: "tahun-akhir-1920-1924",
    manuscriptFate:
      "Karya fiksi terakhir yang berhasil diselesaikan Franz Kafka sebelum suaranya benar-benar hilang akibat tuberkulosis laring pada musim semi 1924.",
    openingThesis:
      "Seni mungkin hanyalah siulan biasa yang dimiliki semua orang, namun dalam cara ia dipentaskan di tengah krisis, komunitas menemukan keheningan sejenak sebelum akhirnya melupakan sang seniman.",
    synopsis:
      "Seorang narator dari 'bangsa tikus' yang hidup dalam kerja keras dan bahaya terus-menerus merenungkan fenomena penyanyi tunggal mereka, Josefine. Ia mempertanyakan apakah suara Josefine benar-benar nyanyian atau sekadar decitan biasa yang bisa dilakukan setiap tikus, mengapa rakyat tetap berkumpul hening mendengarkannya saat bahaya mengancam, serta mengapa ketika Josefine akhirnya menghilang demi menuntut pembebasan dari kerja harian, bangsa itu akan tetap berjalan tenang dan melupakannya.",
    philosophicalExegesis: [
      "Ditulis ketika pita suara Kafka sendiri terbakar oleh tuberkulosis, Josefine adalah wasiat estetis paling tenang, demokratis, dan tanpa kepahitan dalam seluruh korpusnya. Berbeda dari pengasingan tajam dalam Ein Hungerkünstler, di sini seniman dan komunitas saling membutuhkan sekaligus saling tidak memahami dengan kelembutan ironis.",
      "Pertanyaan sentral narator mengenai apakah suara Josefine itu 'seni agung' atau sekadar 'decitan sehari-hari' (Pfeifen) mendahului estetika kontemporer tentang bingkai seni: sesuatu yang biasa menjadi luar biasa justru karena ia ditarik keluar dari rutinitas kerja dan didengarkan bersama dalam keheningan kolektif.",
      "Banyak sejarawan sastra melihat 'bangsa tikus' yang tak memiliki sejarah tertulis, tak sempat memiliki masa kanak-kanak panjang, dan terus berjuang bertahan hidup di tengah bahaya sebagai potret lembut sekaligus kritis atas nasib bangsa Yahudi diaspora Eropa Tengah, meski jangkauannya menyentuh nasib setiap komunitas modern.",
      "Kalimat penutup bahwa Josefine akan 'lenyap dengan gembira dalam jumlah tak terhitung para pahlawan bangsanya dan segera dilupakan' merupakan pelepasan ego pengarang yang luar biasa damai menjelang kematiannya sendiri.",
    ],
    structuralAnatomy: [
      {
        order: "BAGIAN I",
        title: "Skeptisisme Narator atas Suara Josefine",
        tensionLevel: 4,
        summary:
          "Narator mengagumi daya pikat Josefine tetapi jujur mengakui bahwa suaranya nyaris tak berbeda dari decitan biasa setiap warga.",
        philosophicalPivot:
          "Nilai seni tidak selalu terletak pada kemegahan teknis, melainkan pada momen kehadiran bersama.",
      },
      {
        order: "BAGIAN II",
        title: "Konser di Tengah Ancaman dan Kepedulian Rakyat",
        tensionLevel: 6,
        summary:
          "Bangsa tikus yang selalu sibuk tetap rela berkerumun melindungi Josefine seperti ayah menjaga anak rapuh, meski ia mengira dirinyalah pelindung mereka.",
        philosophicalPivot:
          "Kesalahpahaman timbal balik yang penuh kasih sayang antara seniman dan masyarakat.",
      },
      {
        order: "BAGIAN III",
        title: "Tuntutan Pembebasan dari Kerja Harian",
        tensionLevel: 8,
        summary:
          "Josefine menuntut dibebaskan dari kerja mencari nafkah demi menjaga suaranya, tetapi rakyat dengan tenang dan tegas menolak keistimewaan itu.",
        philosophicalPivot:
          "Penolakan komunitas terhadap kultus keistimewaan individu di atas hukum kebersamaan.",
      },
      {
        order: "BAGIAN IV",
        title: "Menghilangnya Josefine dan Pelupaan yang Tenang",
        tensionLevel: 9,
        summary:
          "Josefine menghilang dari panggung; rakyat mencarinya sebentar lalu melanjutkan hidup, melepaskannya ke dalam pelupaan sejarah tanpa tragedi berlebih.",
        philosophicalPivot:
          "Ketenangan menerima kefanaan pribadi sebagai bagian dari arus panjang kehidupan kolektif.",
      },
    ],
    keyMotifs: [
      {
        motif: "Decitan Biasa (Pfeifen)",
        symbolism:
          "Seni yang tumbuh dari bahasa sehari-hari yang rapuh, bukan dari kemegahan elitis.",
      },
      {
        motif: "Pembebasan dari Kerja",
        symbolism:
          "Konflik seumur hidup Kafka antara kewajiban mencari nafkah dan tuntutan pengabdian total pada seni.",
      },
      {
        motif: "Ketiadaan Sejarah Tertulis",
        symbolism:
          "Kefanaan ingatan kolektif yang justru membebaskan seniman dari beban keabadian.",
      },
      {
        motif: "Keheningan Kerumunan",
        symbolism:
          "Ruang jeda singkat di mana masyarakat yang cemas bisa bernapas bersama.",
      },
    ],
    characters: [
      {
        id: "js-josefine",
        name: "Josefine",
        role: "Penyanyi rapuh dan penuh harga diri",
        allegoricalFunction:
          "Figur seniman modern yang rapuh, menuntut pengakuan, namun suaranya meredup ke dalam sunyi.",
        relationToProtagonist: "Objek renungan utama sang narator.",
      },
      {
        id: "js-narator",
        name: "Narator Bangsa Tikus",
        role: "Juru bicara kolektif yang sabar dan kritis",
        allegoricalFunction:
          "Suara akal sehat masyarakat yang menilai seni dengan perpaduan rasa hormat dan kejujuran dingin.",
        relationToProtagonist: "Pengamat yang menyeimbangkan pujian dan skeptisisme.",
      },
    ],
    excerpts: [
      {
        id: "js-ex-1",
        contextLabel: "Kalimat pembuka",
        germanOriginal: "Unsere Sängerin heißt Josefine. Wer sie nicht gehört hat, kennt nicht die Macht des Gesanges.",
        indonesianTranslation:
          "Penyanyi kami bernama Josefine. Barang siapa belum pernah mendengarnya, tidak mengenal daya nyanyian.",
        literaryNote:
          "Pujian mutlak yang pada paragraf-paragraf berikutnya segera diuji dan diurai oleh keraguan lembut sang narator.",
      },
      {
        id: "js-ex-2",
        contextLabel: "Gema penutup tentang pelupaan",
        germanOriginal: "Erlöst sein von der irdischen Plage, und fröhlich sich verlieren in der zahllosen Menge.",
        indonesianTranslation:
          "Terbebas dari beban duniawi, dan melebur dengan riang ke dalam jumlah tak terhitung bangsanya.",
        literaryNote:
          "Salah satu nada paling damai yang pernah ditulis Kafka, tepat dua bulan sebelum kematiannya.",
      },
    ],
    historicalContext:
      "Selesai ditulis di Praha pada Maret 1924 tepat sebelum keberangkatan terakhir Kafka ke Wina dan Kierling. Diterbitkan pada edisi Paskah koran Prager Presse tanggal 20 April 1924.",
  },
  {
    id: "ein-bericht-fuer-eine-akademie",
    catalogCode: "KF-12",
    germanTitle: "Ein Bericht für eine Akademie",
    indonesianTitle: "Sebuah Laporan untuk Akademi",
    yearWritten: "April 1917",
    yearPublished: "November 1917 (majalah Der Jude), 1919 (Ein Landarzt)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Der Jude (disunting Martin Buber, 1917) dan Kurt Wolff Verlag",
    category: "cerpen",
    period: "masa-perang-zurau-1916-1919",
    manuscriptFate:
      "Dipilih langsung oleh filsuf Martin Buber untuk terbit di jurnal budaya Yahudi Der Jude pada November 1917 bersama Schakale und Araber.",
    openingThesis:
      "Asimilasi bukan pencarian kebebasan agung, melainkan semata-mata upaya pragmatis mencari jalan keluar dari kurungan.",
    synopsis:
      "Seekor kera bernama Rotpeter, yang lima tahun sebelumnya ditangkap oleh ekspedisi perburuan Hagenbeck di Pantai Emas Afrika Barat dan ditembak dua kali, menyampaikan laporan ilmiah resmi kepada para anggota akademi mengenai bagaimana ia berhasil meniru perilaku manusia (meludah, merokok pipa, minum minuman keras, dan berbicara) hingga mencapai tingkat pendidikan rata-rata warga Eropa dan tampil di panggung varietas.",
    philosophicalExegesis: [
      "Ein Bericht für eine Akademie adalah salah satu satir paling tajam terhadap peradaban Eropa modern, asimilasi budaya, dan kolonialisme. Rotpeter dengan dingin membedakan dua kata penting: ia tidak pernah menginginkan 'kebebasan' (Freiheit), yang dianggapnya sering memperdaya manusia; ia semata-mata membutuhkan 'jalan keluar' (Ausweg) dari kandang kapal yang terlalu sempit untuk berdiri maupun duduk.",
      "Konteks penerbitan pertamanya di majalah Der Jude asuhan Martin Buber membuat banyak pembaca menangkap gema persoalan asimilasi Yahudi Eropa Barat: demi diterima di ruang publik Eropa, kaum terasimilasi harus melupakan bahasa asal, meniru kebiasaan superfisial mayoritas (bahkan yang paling vulgar seperti meludah dan minum alkohol), serta menyimpan luka lama yang tak tersembuhkan.",
      "Ironi bahasa ilmiah dalam pidato Rotpeter menunjukkan kecerdasan pahit Kafka: sang bekas kera berbicara dengan kesantunan akademis Eropa yang begitu fasih sehingga para ilmuwan pendengarnya tampak seperti cerminan kera-kera terdidik yang tidak lagi mengingat sifat alami mereka sendiri.",
      "Di malam hari sepulang dari panggung varietas, Rotpeter ditemani seekor simpanse betina setengah terlatih yang matanya menyimpan tatapan kebingungan binatang terlatih yang tak sanggup ia tatap di siang hari: bukti bahwa keberhasilan asimilasi selalu menyisakan trauma tak terselesaikan.",
    ],
    structuralAnatomy: [
      {
        order: "LAPORAN I",
        title: "Luka Tembakan dan Kandang Kapal Hagenbeck",
        tensionLevel: 7,
        summary:
          "Rotpeter menceritakan penangkapannya di Afrika, dua luka tembak yang memberinya nama ejekan, serta kurungan kayu rendah di dek kapal uap.",
        philosophicalPivot:
          "Kekerasan kolonial menjadi titik asal dari 'pendidikan' peradaban.",
      },
      {
        order: "LAPORAN II",
        title: "Pembedaan antara Kebebasan dan Jalan Keluar",
        tensionLevel: 8,
        summary:
          "Ia menolak nostalgia romantis tentang kebebasan liar dan secara dingin mengamati kelasi kapal demi mencari jalan keluar dari kebun binatang.",
        philosophicalPivot:
          "Survival pragmatis melampaui retorika idealis tentang kebebasan.",
      },
      {
        order: "LAPORAN III",
        title: "Meniru Kebiasaan Manusia hingga Kata Pertama",
        tensionLevel: 9,
        summary:
          "Melalui jabat tangan, pipa tembakau, dan meneguk botol schnapps hingga akhirnya berteriak 'Hallo!', ia menembus ambang komunitas manusia.",
        philosophicalPivot:
          "Peradaban ternyata dapat dimasuki melalui peniruan kebiasaan paling dangkal.",
      },
      {
        order: "LAPORAN IV",
        title: "Panggung Varietas dan Simpanse Setengah Terlatih",
        tensionLevel: 9,
        summary:
          "Ia menutup laporan dengan status suksesnya di Eropa sambil mengakui kegelisahan yang hanya muncul saat ia melihat tatapan bingung simpanse betina di rumahnya.",
        philosophicalPivot:
          "Harga dari penerimaan sosial adalah keterbelahan permanen terhadap asal-usul sendiri.",
      },
    ],
    keyMotifs: [
      {
        motif: "Jalan Keluar (Ausweg) vs Kebebasan (Freiheit)",
        symbolism:
          "Pembedaan filosofis paling terkenal dalam cerita ini antara cita-cita abstrak dan kelangsungan hidup konkret.",
      },
      {
        motif: "Botol Minuman Keras (Schnapps)",
        symbolism:
          "Ritus inisiasi ironis menuju 'kemanusiaan' beradab Eropa.",
      },
      {
        motif: "Bekas Luka di Pinggul",
        symbolism:
          "Memori tubuh atas kekerasan asal yang tak dapat dihapus oleh jas dan pidato akademis.",
      },
      {
        motif: "Tatapan Simpanse Betina",
        symbolism:
          "Cermin tak tertahankan atas keterasingan makhluk yang terperangkap di antara dua dunia.",
      },
    ],
    characters: [
      {
        id: "ba-rotpeter",
        name: "Rotpeter",
        role: "Mantan kera yang menjadi penceramah dan bintang varietas",
        allegoricalFunction:
          "Subjek asimilasi sempurna yang menyimpan kesadaran tajam atas kepalsuan peradaban.",
        relationToProtagonist: "Narator yang menyampaikan laporan resmi.",
      },
      {
        id: "ba-akademi",
        name: "Para Anggota Akademi",
        role: "Hadirin ilmuwan Eropa yang bisu",
        allegoricalFunction:
          "Institusi pengetahuan Barat yang mengkaji 'yang lain' tanpa menyadari sifat artifisial dirinya sendiri.",
        relationToProtagonist: "Penerima laporan yang disapa dengan kesopanan ironis.",
      },
      {
        id: "ba-simpanse",
        name: "Simpanse Betina Setengah Terlatih",
        role: "Pendamping domestik Rotpeter",
        allegoricalFunction:
          "Sisa masa lalu dan kebingungan eksistensial yang disembunyikan dari publik siang hari.",
        relationToProtagonist: "Mengingatkan Rotpeter pada harga batin transformasinya.",
      },
    ],
    excerpts: [
      {
        id: "ba-ex-1",
        contextLabel: "Pembedaan terkenal Rotpeter",
        germanOriginal: "Nein, Freiheit wollte ich nicht. Nur einen Ausweg; rechts, links, wohin auch immer.",
        indonesianTranslation:
          "Tidak, kebebasan bukanlah yang kuinginkan. Hanya suatu jalan keluar; ke kanan, ke kiri, ke mana pun jua.",
        literaryNote:
          "Salah satu kalimat paling tajam Kafka tentang pilihan terbatas manusia modern di dalam sistem yang mengekang.",
      },
      {
        id: "ba-ex-2",
        contextLabel: "Ironi pencapaian budaya",
        germanOriginal: "Ich habe die Durchschnittsbildung eines Europäers erreicht.",
        indonesianTranslation:
          "Aku telah mencapai tingkat pendidikan rata-rata seorang warga Eropa.",
        literaryNote:
          "Nada datar kalimat ini sekaligus memuji ketekunan Rotpeter dan menyindir rendahnya standar kemanusiaan yang dibanggakan Eropa.",
      },
    ],
    historicalContext:
      "Ditulis pada April 1917 di Praha ketika Perang Dunia I mengguncang klaim superioritas moral peradaban Eropa. Martin Buber awalnya ingin menyebutnya 'parabel', namun Kafka bersikeras menyebutnya 'laporan' (Bericht) agar nada ilmiahnya tetap dingin.",
  },
  {
    id: "die-sorge-des-hausvaters",
    catalogCode: "KF-13",
    germanTitle: "Die Sorge des Hausvaters",
    indonesianTitle: "Kecemasan Kepala Rumah Tangga (Odradek)",
    yearWritten: "Musim semi 1917",
    yearPublished: "1919 (almanak Selbstwehr dan Ein Landarzt)",
    publicationStatus: "Diterbitkan Semasa Hidup",
    publisherOriginal: "Kurt Wolff Verlag, Munich dan Leipzig",
    category: "cerpen",
    period: "masa-perang-zurau-1916-1919",
    manuscriptFate:
      "Teks pendek sepanjang lima paragraf yang langsung memikat para filsuf abad ke-20, khususnya Walter Benjamin, Theodor Adorno, dan Slavoj Žižek.",
    openingThesis:
      "Di sudut tangga rumah tangga paling tertib sekalipun, tersembunyi makhluk aneh tanpa guna yang diam-diam akan hidup lebih lama daripada pemiliknya.",
    synopsis:
      "Seorang kepala rumah tangga berusaha menjelaskan asal-usul kata dan bentuk 'Odradek': benda sekaligus makhluk mungil berbentuk kumparan benang bintang datar yang dililit potongan benang kusut aneka warna, mampu berdiri di atas dua batang kayu kecil, bersembunyi di loteng atau tangga, menjawab pertanyaan dengan tawa seperti gemerisik daun kering, dan membuat sang kepala keluarga cemas memikirkan bahwa benda tak bertujuan itu tidak mungkin mati dan akan terus berguling di kaki anak-cucunya.",
    philosophicalExegesis: [
      "Odradek adalah ciptaan paling enigmatis Kafka, menolak segala penggolongan tetap: bukan murni benda mati, bukan pula makhluk hidup; kata namanya sendiri menggantung di antara etimologi bahasa Slavia dan Jerman tanpa ada satu pun pakar yang sepakat mengenai artinya. Ketidakpastian linguistik ini mencerminkan posisi identitas ganda di Praha sendiri.",
      "Walter Benjamin menulis bahwa Odradek adalah 'bentuk yang diambil oleh hal-hal yang terlupakan', berdiam tepat di tempat-tempat peralihan rumah tangga (loteng, lorong, anak tangga, serambi) tempat barang buangan dan rasa bersalah tersembunyi.",
      "Theodor Adorno melangkah lebih jauh dengan membaca Odradek sebagai alegori komoditas kapitalisme yang telah rusak dan kehilangan nilai pakainya, namun justru karena tidak berguna lagi, ia terbebas dari perbudakan produksi dan bertahan melampaui kefanaan tuannya.",
      "Kecemasan terdalam sang kepala rumah tangga (Hausvater) bersifat eksistensial sekaligus paternalistik: seluruh tata tertib kepemilikan dan pewarisan terganggu oleh kehadiran sesuatu yang tak bisa ia kendalikan, tak bisa ia manfaatkan, dan akan menyaksikan kematiannya tanpa pernah rusak.",
    ],
    structuralAnatomy: [
      {
        order: "PARAGRAF I",
        title: "Kebuntuan Etimologi Nama Odradek",
        tensionLevel: 3,
        summary:
          "Perdebatan filologis antara asal kata Slavia dan Jerman sama-sama gagal memberi arti pasti bagi nama Odradek.",
        philosophicalPivot:
          "Bahasa akademis tak berdaya mengurung fenomena yang berada di perbatasan kategori.",
      },
      {
        order: "PARAGRAF II",
        title: "Anatomi Kumparan Benang yang Utuh Sekaligus Pecah",
        tensionLevel: 5,
        summary:
          "Wujudnya tampak seperti sisa benda rusak, tetapi sebenarnya utuh menurut caranya sendiri tanpa satu pun tujuan yang jelas.",
        philosophicalPivot:
          "Penolakan terhadap prinsip kegunaan mutlak dalam rasionalitas modern.",
      },
      {
        order: "PARAGRAF III & IV",
        title: "Habitat di Tangga dan Percakapan Singkat",
        tensionLevel: 7,
        summary:
          "Ia tinggal di ruang-ruang antara dan ketika ditanya tempat tinggalnya, menjawab 'tanpa tempat tinggal tetap' sambil tertawa tanpa paru-paru.",
        philosophicalPivot:
          "Kebebasan nomadik yang tidak membutuhkan fondasi hukum maupun properti.",
      },
      {
        order: "PARAGRAF V",
        title: "Kecemasan atas Keabadian Odradek",
        tensionLevel: 9,
        summary:
          "Sang kepala keluarga merasa amat sakit membayangkan makhluk kecil itu akan terus menuruni tangga di hadapan anak-cucunya sesudah dirinya tiada.",
        philosophicalPivot:
          "Kefanaan sang penguasa rumah berhadapan dengan daya tahan sesuatu yang dianggap remeh.",
      },
    ],
    keyMotifs: [
      {
        motif: "Kumparan Benang Bintang",
        symbolism:
          "Sisa-sisa tradisi dan benda sehari-hari yang terlepas dari fungsi awalnya.",
      },
      {
        motif: "Tawa Seperti Daun Kering",
        symbolism:
          "Suara tanpa paru-paru yang menandai batas antara kehidupan organik dan objek.",
      },
      {
        motif: "Ruang Peralihan (Loteng, Tangga, Serambi)",
        symbolism:
          "Zona liminal di luar kendali penuh ruang tamu borjuis.",
      },
      {
        motif: "Hidup Melampaui Sang Tuan",
        symbolism:
          "Pembalikan hierarki antara subjek berkuasa dan objek terpinggirkan.",
      },
    ],
    characters: [
      {
        id: "od-odradek",
        name: "Odradek",
        role: "Makhluk-benda mungil tanpa tempat tinggal tetap",
        allegoricalFunction:
          "Sisa tak terklasifikasi yang lolos dari tatanan logika, kegunaan, dan kematian.",
        relationToProtagonist: "Menjadi sumber kecemasan metafisik sang kepala rumah tangga.",
      },
      {
        id: "od-hausvater",
        name: "Sang Kepala Rumah Tangga",
        role: "Pemilik rumah yang teratur dan gelisah",
        allegoricalFunction:
          "Kesadaran patriarkal dan rasional yang terganggu oleh ketidakteraturan kecil yang abadi.",
        relationToProtagonist: "Narator orang pertama.",
      },
    ],
    excerpts: [
      {
        id: "od-ex-1",
        contextLabel: "Jawaban Odradek tentang alamatnya",
        germanOriginal: "Unbestimmter Wohnsitz, sagt er und lacht; es ist aber nur ein Lachen, wie man es ohne Lungen hervorbringen kann.",
        indonesianTranslation:
          "Tempat tinggal tak menentu, katanya lalu tertawa; namun itu hanyalah tawa sebagaimana yang dapat dihasilkan tanpa paru-paru.",
        literaryNote:
          "Frasa 'tanpa tempat tinggal tetap' juga merupakan istilah administratif kepolisian Austro-Hungaria bagi kaum gelandangan atau tanpa kewarganegaraan.",
      },
      {
        id: "od-ex-2",
        contextLabel: "Inti kecemasan penutup",
        germanOriginal: "Die Vorstellung, daß er mich auch noch überleben sollte, ist mir eine fast schmerzliche.",
        indonesianTranslation:
          "Bayangan bahwa ia kelak akan hidup lebih lama dariku terasa nyaris menyakitkan bagiku.",
        literaryNote:
          "Menutup lima paragraf dingin dengan pengakuan kerentanan yang sangat manusiawi.",
      },
    ],
    historicalContext:
      "Ditulis pada musim semi 1917 di Praha dan diterbitkan dalam kumpulan Ein Landarzt (1919). Kata Ceko 'odradit' (membujuk agar mengurungkan niat) sering disebut sebagai salah satu kemungkinan akar permainan kata Kafka.",
  },
  {
    id: "forschungen-eines-hundes",
    catalogCode: "KF-14",
    germanTitle: "Forschungen eines Hundes",
    indonesianTitle: "Penyelidikan Seekor Anjing",
    yearWritten: "Juli sampai Oktober 1922",
    yearPublished: "1931",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Gustav Kiepenheuer Verlag (dalam Beim Bau der chinesischen Mauer)",
    category: "cerpen",
    period: "tahun-akhir-1920-1924",
    manuscriptFate:
      "Ditulis pada musim panas dan gugur 1922 segera sesudah Kafka pensiun dini dan tinggal bersama adiknya Ottla di Planá nad Lužnicí; judul diberikan oleh Max Brod.",
    openingThesis:
      "Ilmu pengetahuan yang paling tekun sekalipun tetap buta jika ia tidak mampu melihat keberadaan tangan manusia yang memberi makan di atas kepalanya.",
    synopsis:
      "Seekor anjing tua yang menyendiri mengenang penyelidikan filosofis seumur hidupnya: dari pertemuan masa muda dengan tujuh anjing pemusik yang berdiri di atas kaki belakang tanpa mengeluarkan kata, hingga pertanyaannya yang dianggap tabu oleh sesama anjing mengenai dari mana sebenarnya makanan muncul dari tanah atau turun dari udara. Demi membuktikan hipotesisnya secara empiris, ia melakukan eksperimen puasa ekstrem di hutan hingga pingsan dan disadarkan oleh seekor anjing pemburu yang bernyanyi.",
    philosophicalExegesis: [
      "Forschungen eines Hundes adalah alegori epistemologi yang brilian dan penuh humor halus. Seluruh dunia anjing dalam cerita ini memperlakukan manusia sebagai kekuatan yang sama sekali tak terlihat: tujuh anjing pemusik sesungguhnya adalah anjing sirkus terlatih, dan makanan yang 'turun dari udara' dilemparkan oleh tuan manusia, tetapi keterbatasan perspektif spesies membuat sang anjing peneliti menafsirkan segalanya sebagai hukum fisika murni atau mukjizat mistis.",
      "Dengan teknik perspektif terbatas itu, Kafka mengajukan pertanyaan tajam bagi filsafat manusia sendiri: betapa banyak 'ilmu pasti' dan 'teologi' manusia yang mungkin sama naifnya dengan penyelidikan sang anjing, karena kita tak mampu mempersepsi dimensi realitas yang berada di luar batas indra kita.",
      "Cerita ini juga menyatukan dua motif besar tahun-tahun akhir Kafka: musik sebagai teka-teki tak terjelaskan (terhubung ke Josefine) dan puasa sebagai metode pencarian kebenaran (terhubung ke Ein Hungerkünstler).",
      "Pada akhirnya sang anjing mengakui bahwa penyelidikan ilmiahnya tidak membawa kepastian final, melainkan satu-satunya hasil yang nyata yakni sepotong kecil kebebasan batin yang rapuh.",
    ],
    structuralAnatomy: [
      {
        order: "PENYELIDIKAN I",
        title: "Tujuh Anjing Pemusik",
        tensionLevel: 5,
        summary:
          "Pengalaman masa muda menyaksikan tujuh anjing menari di kaki belakang diiringi musik yang seolah keluar dari ruang kosong mematahkan kepatuhannya pada kebiasaan lama.",
        philosophicalPivot:
          "Rasa takjub estetis menjadi awal dari keterasingan filosofis.",
      },
      {
        order: "PENYELIDIKAN II",
        title: "Ilmu Pangan dan Kebisuan Komunitas",
        tensionLevel: 6,
        summary:
          "Ia menanyakan dari mana bumi menghasilkan makanan dan menemukan bahwa sesama anjing memilih diam atau mengalihkan pembicaraan atas rahasia itu.",
        philosophicalPivot:
          "Tradisi kolektif bertahan justru dengan menjaga pertanyaan-pertanyaan dasar tetap tak terucapkan.",
      },
      {
        order: "PENYELIDIKAN III",
        title: "Eksperimen Puasa di Kesunyian",
        tensionLevel: 9,
        summary:
          "Ia mencoba menolak makanan untuk melihat apakah makanan akan turun menghampirinya sendiri, hingga hampir mati kelaparan dalam halusinasi.",
        philosophicalPivot:
          "Radikalisasi metode empiris mengancam kelangsungan hidup sang peneliti sendiri.",
      },
      {
        order: "PENYELIDIKAN IV",
        title: "Anjing Pemburu dan Kebebasan yang Terbatas",
        tensionLevel: 8,
        summary:
          "Seekor anjing pemburu mengusirnya dari kematian dengan nyanyian tak tertahankan, lalu ia kembali menulis memoar penyelidikan dengan kerendahan hati.",
        philosophicalPivot:
          "Meski pengetahuan sejati gagal dicapai, keberanian bertanya menyisakan ruang kebebasan.",
      },
    ],
    keyMotifs: [
      {
        motif: "Ketidaknampakan Manusia",
        symbolism:
          "Titik buta struktural yang dimiliki setiap sistem pengetahuan yang tertutup.",
      },
      {
        motif: "Anjing Udara (Lufthunde)",
        symbolism:
          "Satir atas filsuf dan cendekiawan yang melayang jauh di atas tanah tanpa pekerjaan praktis.",
      },
      {
        motif: "Ilmu Pangan vs Ilmu Musik",
        symbolism:
          "Ketegangan antara pemenuhan kebutuhan material dan kerinduan akan makna estetis-spiritual.",
      },
      {
        motif: "Kebebasan sebagai Tanaman Kerdil",
        symbolism:
          "Pengakuan rendah hati atas keterbatasan emansipasi intelektual.",
      },
    ],
    characters: [
      {
        id: "fh-anjing",
        name: "Anjing Peneliti",
        role: "Filsuf penyendiri yang mempertanyakan tradisi spesiesnya",
        allegoricalFunction:
          "Cermin diri Kafka sebagai pemikir yang setia pada komunitasnya namun tidak sanggup berhenti bertanya.",
        relationToProtagonist: "Narator orang pertama.",
      },
      {
        id: "fh-pemusik",
        name: "Tujuh Anjing Pemusik",
        role: "Kelompok penari yang melanggar norma berjalan empat kaki",
        allegoricalFunction:
          "Kejutan seni yang menggoyahkan keyakinan lama narator.",
        relationToProtagonist: "Pemicu seluruh karier penyelidikannya.",
      },
      {
        id: "fh-pemburu",
        name: "Anjing Pemburu",
        role: "Sosok kuat yang muncul saat narator sekarat kelaparan",
        allegoricalFunction:
          "Daya kehidupan dan panggilan instingtif yang menarik filsuf kembali dari kehancuran diri.",
        relationToProtagonist: "Penyelamat tak terduga sekaligus pengakhir eksperimen puasanya.",
      },
    ],
    excerpts: [
      {
        id: "fh-ex-1",
        contextLabel: "Pertanyaan mendasar sang peneliti",
        germanOriginal: "Woher nimmt die Erde diese Nahrung?",
        indonesianTranslation: "Dari manakah bumi mengambil makanan ini?",
        literaryNote:
          "Pertanyaan sederhana yang tak terjawab dalam ilmu para anjing karena faktor penentunya (manusia) berada di luar bidang pengamatan mereka.",
      },
      {
        id: "fh-ex-2",
        contextLabel: "Tentang arti kebebasan",
        germanOriginal: "Die Freiheit! Freilich, die Freiheit, wie sie heute möglich ist, ist ein kümmerliches Gewächs.",
        indonesianTranslation:
          "Kebebasan! Memang benar, kebebasan sebagaimana yang mungkin ada hari ini hanyalah tanaman kerdil.",
        literaryNote:
          "Ungkapan realisme filosofis Kafka: meski kecil dan rapuh, tanaman kerdil kebebasan tetap layak dipertahankan.",
      },
    ],
    historicalContext:
      "Ditulis segera sesudah Kafka menghentikan pengerjaan Das Schloss pada akhir musim panas 1922. Banyak peneliti melihat teks ini sebagai refleksi otobiografis terselubung tentang keterikatan Kafka pada komunitas Yahudi Eropa Tengah sekaligus jarak intelektualnya terhadap tradisi tersebut.",
  },
  {
    id: "beim-bau-der-chinesischen-mauer",
    catalogCode: "KF-15",
    germanTitle: "Beim Bau der chinesischen Mauer",
    indonesianTitle: "Saat Pembangunan Tembok Besar Tiongkok",
    yearWritten: "Maret 1917",
    yearPublished: "1931",
    publicationStatus: "Anumerta oleh Max Brod",
    publisherOriginal: "Gustav Kiepenheuer Verlag, Berlin (1931)",
    category: "cerpen",
    period: "masa-perang-zurau-1916-1919",
    manuscriptFate:
      "Fragmen esai-naratif besar yang ditulis di Lorong Emas No. 22 pada musim semi 1917; dari dalam naskah inilah Kafka memetik parabel Eine kaiserliche Botschaft.",
    openingThesis:
      "Sebuah proyek raksasa yang dibangun sepotong demi sepotong dengan celah terbuka justru berfungsi bukan untuk menahan musuh luar, melainkan untuk mengikat imajinasi dan kepatuhan rakyatnya sendiri.",
    synopsis:
      "Seorang cendekiawan dari provinsi selatan Tiongkok mengulas secara historis mengapa Tembok Besar dibangun dengan sistem 'pembangunan sebagian' (Teilbau): regu-regu pekerja membangun potongan sepanjang lima ratus meter di berbagai titik terpisah sehingga menyisakan celah besar yang secara militer tidak mungkin menahan suku nomaden utara. Penyelidikannya membawa pembaca pada misteri kepemimpinan puncak yang tak pernah terlihat serta jauhnya Kaisar di Peking sehingga desa-desa selatan masih berdoa untuk dinasti yang sudah runtuh berabad-abad lalu.",
    philosophicalExegesis: [
      "Beim Bau der chinesischen Mauer adalah risalah filsafat politik dan sejarah paling canggih yang pernah ditulis Kafka. Dengan meniru nada tenang sejarawan kekaisaran, ia membedah bagaimana sebuah negara atau tradisi besar bertahan melalui jarak, mitos, dan proyek kolektif yang sengaja tidak pernah selesai.",
      "Sistem pembangunan terpisah (Teilbau) dijelaskan secara brilian: bila pekerja diperintahkan membangun tembok menerus dari satu ujung ke ujung lain melintasi gurun, mereka akan putus asa oleh luasnya proyek. Dengan menyelesaikan potongan kecil lalu dipindahkan ke wilayah lain sambil merayakan keberhasilan parsial, harapan dan solidaritas massa terus menyala meskipun keseluruhan tembok penuh lubang.",
      "Bagian mengenai kekaisaran yang begitu luas hingga berita kematian Kaisar tidak pernah tiba di provinsi selatan merupakan cerminan tajam bagi Kekaisaran Austro-Hungaria yang multinasional pada 1917, serta metafora bagi tradisi keagamaan yang otoritas pendirinya hanya hidup dalam ingatan jauh.",
      "Dengan membandingkan Tembok Besar dengan Menara Babel, Kafka menunjukkan paradoks dasar peradaban: fondasi yang paling kukuh sekalipun dibangun untuk menopang cita-cita transenden yang tak pernah benar-benar tercapai.",
    ],
    structuralAnatomy: [
      {
        order: "BAGIAN I",
        title: "Teka-Teki Sistem Pembangunan Sebagian (Teilbau)",
        tensionLevel: 5,
        summary:
          "Menjelaskan secara teknis mengapa tembok dibangun dalam potongan terpisah sepanjang lima ratus meter walau meninggalkan celah terbuka bagi musuh.",
        philosophicalPivot:
          "Rasionalitas politik lebih mementingkan kohesi psikologis warga daripada efisiensi militer semata.",
      },
      {
        order: "BAGIAN II",
        title: "Perbandingan dengan Menara Babel dan Kepemimpinan Rahasia",
        tensionLevel: 7,
        summary:
          "Mengkaji argumen seorang sarjana bahwa tembok dibangun sebagai fondasi baru bagi Menara Babel, serta merenungkan dewan pemimpin tinggi yang tak pernah dikenal rakyat.",
        philosophicalPivot:
          "Otoritas puncak mempertahankan wibawanya justru melalui ketidakhadirannya.",
      },
      {
        order: "BAGIAN III",
        title: "Jarak Tak Terukur menuju Peking dan Sang Kaisar",
        tensionLevel: 8,
        summary:
          "Menyisipkan parabel Pesan Kekaisaran dan menggambarkan bagaimana rakyat selatan tidak tahu kaisar mana yang sedang bertakhta di ibu kota.",
        philosophicalPivot:
          "Negara hidup bukan dari kehadiran nyata penguasa, melainkan dari imajinasi setia rakyatnya.",
      },
      {
        order: "BAGIAN IV",
        title: "Batas Penyelidikan Sejarawan",
        tensionLevel: 9,
        summary:
          "Narator memilih berhenti menyelidiki kelemahan institusi kekaisaran lebih jauh karena menyadari kelemahan itulah salah satu alat pemersatu bangsanya.",
        philosophicalPivot:
          "Kesadaran pahit bahwa kritik yang terlalu dalam dapat meruntuhkan tanah tempat kita sendiri berpijak.",
      },
    ],
    keyMotifs: [
      {
        motif: "Pembangunan Sebagian (Teilbau)",
        symbolism:
          "Arsitektur harapan bertahap sekaligus metafora penulisan fragmen Kafka sendiri.",
      },
      {
        motif: "Celah di Antara Potongan Tembok",
        symbolism:
          "Ketidaksempurnaan struktural yang selalu hadir dalam setiap proyek ideologis besar.",
      },
      {
        motif: "Suku Nomaden Utara",
        symbolism:
          "Ancaman jauh yang hanya dikenal lewat gambar buku namun cukup efektif memobilisasi satu kekaisaran.",
      },
      {
        motif: "Kaisar yang Abadi di Pikiran Rakyat",
        symbolism:
          "Perbedaan tajam antara institusi kekuasaan yang abadi dan manusia penguasanya yang fana.",
      },
    ],
    characters: [
      {
        id: "cm-sejarawan",
        name: "Cendekiawan Provinsi Selatan",
        role: "Mantan pengawas pembangunan dan sejarawan amatir",
        allegoricalFunction:
          "Intelektual yang setia namun terlalu jernih melihat retakan logika kekaisaran.",
        relationToProtagonist: "Narator orang pertama.",
      },
      {
        id: "cm-pimpinan",
        name: "Dewan Pimpinan Tertinggi (Führerschaft)",
        role: "Otoritas perencana tembok yang tak terlihat",
        allegoricalFunction:
          "Pusat keputusan anonim yang bekerja melampaui rentang hidup satu generasi.",
        relationToProtagonist: "Keberadaannya hanya dapat disimpulkan dari perintah-perintah jauh.",
      },
      {
        id: "cm-kaisar",
        name: "Lembaga Kekaisaran di Peking",
        role: "Pusat simbolik yang mustahil dicapai",
        allegoricalFunction:
          "Titik acuan sakral yang tetap dipatuhi meski penguasanya silih berganti tanpa diketahui rakyat.",
        relationToProtagonist: "Menjadi tema refleksi politik dan teologis sang narator.",
      },
    ],
    excerpts: [
      {
        id: "cm-ex-1",
        contextLabel: "Tentang metode pembangunan sebagian",
        germanOriginal: "Das System des Teilbaues wurde angewendet.",
        indonesianTranslation: "Sistem pembangunan sebagianlah yang diterapkan.",
        literaryNote:
          "Frasa ringkas yang kelak menjadi kunci banyak kajian estetika mengenai sifat terfragmen novel-novel Kafka.",
      },
      {
        id: "cm-ex-2",
        contextLabel: "Kebijaksanaan batas kritik",
        germanOriginal: "Versuche mit allen deinen Kräften die Anordnungen der Führerschaft zu verstehen, aber nur bis zu einer bestimmten Grenze, dann höre mit dem Nachdenken auf.",
        indonesianTranslation:
          "Berusahalah dengan segenap tenagamu memahami perintah para pemimpin, tetapi hanya sampai batas tertentu; setelah itu berhentilah berpikir lebih jauh.",
        literaryNote:
          "Ironi tajam mengenai mekanisme kepatuhan ideologis yang menuntut pemahaman rasional sekaligus menghentikannya sebelum berubah menjadi pembangkangan.",
      },
    ],
    historicalContext:
      "Ditulis pada Maret 1917 di Lorong Emas No. 22, hanya beberapa bulan sebelum diagnosis tuberkulosis. Judul teks ini kemudian dipakai Max Brod sebagai judul jilid besar kumpulan cerpen anumerta Kafka tahun 1931.",
  },
];
