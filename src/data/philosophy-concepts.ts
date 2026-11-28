import type { PhilosophicalConcept } from "@/types/archive";

/**
 * Rasi Konsep Filosofis Franz Kafka (K-01 sampai K-16).
 *
 * Catatan editorial:
 * - Koordinat dipetakan pada kanvas dengan rentang x 80..920 dan y 70..530.
 *   Empat baris (y = 90, 230, 370, 510) dengan posisi x berselang-seling,
 *   sehingga jarak antarsimpul terdekat tidak kurang dari 140 piksel.
 * - Kutipan berbahasa Jerman diambil dari teks Kafka yang lazim dikutip dalam
 *   edisi kritis (Kritische Ausgabe, S. Fischer). Apabila sebuah rujukan hanya
 *   diringkas, keterangan "(parafrase)" dicantumkan secara eksplisit.
 * - relatedConceptIds hanya merujuk ke id yang ada di dalam larik ini.
 */
export const PHILOSOPHICAL_CONCEPTS: PhilosophicalConcept[] = [
  {
    id: "schuld",
    code: "K-01",
    germanTerm: "Die Schuld",
    indonesianTitle: "Rasa Bersalah yang Mendahului Kesalahan",
    shortDefinition:
      "Kesalahan dalam semesta Kafka bukan akibat dari suatu perbuatan, melainkan kondisi awal keberadaan: subjek sudah dianggap bersalah sebelum ia tahu apa yang dituduhkan kepadanya.",
    coreQuestion:
      "Apakah seseorang dapat bersalah tanpa pernah melakukan kesalahan, dan siapa yang berhak menetapkan rasa bersalah itu?",
    essayParagraphs: [
      "Kata Jerman Schuld memikul dua beban sekaligus: 'kesalahan' dalam arti moral dan hukum, serta 'utang' dalam arti ekonomi (bentuk jamaknya, Schulden, berarti utang-utang). Kafka menulis di dalam bahasa yang sudah menyimpan ambiguitas ini, dan ia memanfaatkannya hingga batas terjauh. Tokoh-tokohnya tidak pernah tahu persis apakah mereka sedang dihukum karena suatu pelanggaran atau sedang ditagih atas sesuatu yang tidak pernah mereka pinjam. Kalimat pembuka Der Process merumuskan keadaan ini dengan dingin: Josef K. ditangkap pada suatu pagi 'tanpa ia melakukan sesuatu yang jahat'. Penangkapan datang lebih dulu, alasan tidak pernah menyusul.",
      "Dalam In der Strafkolonie (ditulis Oktober 1914, terbit 1919), sang perwira merumuskan asas peradilannya dalam satu kalimat: 'Die Schuld ist immer zweifellos', kesalahan selalu tak diragukan. Terhukum dalam cerita itu tidak diberi tahu vonisnya, tidak diberi kesempatan membela diri, dan baru akan 'membaca' kesalahannya ketika mesin menuliskannya pada kulitnya. Kafka di sini tidak sedang menggambarkan penyimpangan dari sistem hukum yang sehat. Ia memperlihatkan logika yang sudah tersirat dalam setiap sistem yang menganggap tuduhan sebagai bukti: begitu kesalahan dijadikan titik berangkat, pembelaan berubah menjadi formalitas yang hanya memperpanjang prosedur.",
      "Namun Schuld dalam karya Kafka tidak sepenuhnya datang dari luar. Josef K. berangsur-angsur menerima logika pengadilan; ia mulai menyusun 'permohonan' yang merangkum seluruh hidupnya, seolah-olah setiap detik biografinya dapat menjadi bahan dakwaan. Rasa bersalah menjadi kegiatan batin yang tidak pernah selesai. Pembaca Kafka sering menautkan hal ini dengan Brief an den Vater (1919), tempat Kafka menulis bahwa sikap ayahnya membuat ia merasa bersalah dalam hampir segala hal. Hubungan biografis itu berguna, tetapi tidak menjelaskan semuanya: Kafka menjadikan pengalaman pribadi itu sebuah struktur yang dapat dikenali pembaca di luar keluarganya.",
      "Di akhir Der Process, ketika dua lelaki bertopi tinggi menusukkan pisau ke jantung Josef K., ia berkata 'Wie ein Hund!', seperti anjing, dan narator menambahkan bahwa seolah-olah rasa malu itu akan hidup lebih lama daripada dirinya. Kesalahan tidak pernah dibuktikan, tetapi rasa malu tetap tinggal. Inilah salah satu temuan Kafka yang paling tajam: kekuasaan tidak perlu membuktikan kesalahan seseorang selama ia berhasil membuat orang itu malu atas keberadaannya sendiri. Schuld berhenti menjadi kategori hukum dan berubah menjadi cara hidup di bawah tatapan yang tidak dapat dibalas."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Der Process (Bab I: Verhaftung, ditulis 1914, terbit 1925)",
        evidence:
          "Kalimat pembuka: 'Jemand mußte Josef K. verleumdet haben, denn ohne daß er etwas Böses getan hätte, wurde er eines Morgens verhaftet' (Pasti ada yang telah memfitnah Josef K., sebab tanpa ia melakukan sesuatu yang jahat, ia ditangkap pada suatu pagi)."
      },
      {
        workTitle: "In der Strafkolonie (ditulis Oktober 1914, terbit 1919)",
        evidence:
          "Asas peradilan sang perwira: 'Die Schuld ist immer zweifellos' (Kesalahan selalu tak diragukan), diucapkan untuk menjelaskan mengapa terhukum tidak pernah didengar pembelaannya."
      },
      {
        workTitle: "Der Process (Bab X: Ende)",
        evidence:
          "Kata-kata terakhir Josef K.: 'Wie ein Hund!', disusul kalimat narator bahwa seolah-olah rasa malu itu akan hidup lebih lama daripada dirinya ('es war, als sollte die Scham ihn überleben')."
      }
    ],
    relatedConceptIds: ["gesetz", "prozess", "vater"],
    coordinates: {
      x: 110,
      y: 90
    }
  },
  {
    id: "gesetz",
    code: "K-02",
    germanTerm: "Das Gesetz",
    indonesianTitle: "Hukum yang Berlaku Tanpa Pernah Terbaca",
    shortDefinition:
      "Hukum dalam karya Kafka hadir sebagai kekuatan yang mengikat seluruh hidup seseorang, tetapi isinya tidak pernah diumumkan dan pintunya dijaga oleh penjaga yang tak berujung.",
    coreQuestion:
      "Bagaimana suatu hukum tetap berkuasa penuh atas hidup manusia justru ketika isinya tidak dapat diketahui?",
    essayParagraphs: [
      "Parabel Vor dem Gesetz pertama kali terbit dalam mingguan Zionis Praha Selbstwehr pada September 1915, lalu dimuat dalam kumpulan Ein Landarzt (1920), dan juga muncul dalam bab katedral Der Process. Strukturnya sangat sederhana: seorang lelaki dari desa datang ke depan pintu hukum, seorang penjaga pintu berkata bahwa ia belum boleh masuk 'sekarang', dan lelaki itu menunggu sampai mati. Tidak ada kekerasan fisik. Pintu itu bahkan terbuka. Yang menahan lelaki itu adalah kata 'sekarang tidak' dan keterangan sang penjaga bahwa di balik pintu ada penjaga-penjaga lain yang lebih kuat.",
      "Hukum di sini tidak bekerja melalui larangan yang jelas, melainkan melalui penangguhan. Lelaki itu tidak pernah ditolak secara final, sehingga ia tidak pernah punya alasan untuk pergi. Gershom Scholem, dalam korespondensinya dengan Walter Benjamin pada 1934, menyebut keadaan semacam ini sebagai 'Geltung ohne Bedeutung', berlaku tanpa bermakna: hukum masih mengikat, tetapi kehilangan isi yang dapat dipahami. Giorgio Agamben kemudian memakai rumusan Scholem ini dalam Homo Sacer (1995) untuk membaca parabel Kafka sebagai gambaran kedaulatan modern. Pembacaan semacam itu tidak harus diterima seluruhnya, tetapi ia menunjukkan mengapa teks sependek ini terus dikutip oleh teori hukum.",
      "Akhir parabel membalikkan seluruh harapan pembaca. Ketika lelaki itu sekarat dan bertanya mengapa selama bertahun-tahun tidak ada orang lain yang meminta masuk, sang penjaga menjawab bahwa pintu ini hanya diperuntukkan baginya, dan kini pintu itu akan ditutup. Hukum yang dibayangkan universal ternyata dibuat untuk satu orang saja, dan ia tidak pernah memasukinya. Pintu itu, dengan kata lain, bukan jalan menuju hukum; pintu itu adalah hukum sejauh yang pernah dialami lelaki tersebut. Seluruh pengalamannya tentang keadilan adalah pengalaman menunggu di ambang.",
      "Dalam Der Process, pastor penjara dan Josef K. memperdebatkan parabel ini panjang lebar, dan perdebatan itu sengaja tidak menghasilkan kesimpulan. Sang pastor menunjukkan bahwa penjaga pun terikat pada tugasnya dan mungkin tidak pernah melihat bagian dalam hukum. Ketika pastor berkata bahwa orang tidak perlu menganggap segala sesuatu benar, cukup menganggapnya niscaya, Josef K. menjawab bahwa itu berarti kebohongan dijadikan tatanan dunia. Kafka tidak memberi tahu siapa yang benar. Ia membiarkan pembaca berdiri di posisi yang sama dengan lelaki dari desa: di depan teks yang tampak terbuka, tetapi tidak pernah sepenuhnya dapat dimasuki."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Vor dem Gesetz (Selbstwehr, 1915; Ein Landarzt, 1920)",
        evidence:
          "Jawaban penjaga kepada lelaki yang sekarat: 'Hier konnte niemand sonst Einlaß erhalten, denn dieser Eingang war nur für dich bestimmt. Ich gehe jetzt und schließe ihn' (Di sini tak seorang pun selain engkau dapat masuk, sebab pintu ini hanya diperuntukkan bagimu. Sekarang aku pergi dan menutupnya)."
      },
      {
        workTitle: "Der Process (Bab IX: Im Dom)",
        evidence:
          "Pastor: 'man muß nicht alles für wahr halten, man muß es nur für notwendig halten' (orang tidak harus menganggap segalanya benar, cukup menganggapnya niscaya). Josef K. menjawab: 'Die Lüge wird zur Weltordnung gemacht' (Kebohongan dijadikan tatanan dunia)."
      },
      {
        workTitle: "Zur Frage der Gesetze (ditulis 1920, terbit anumerta)",
        evidence:
          "Narator menjelaskan bahwa hukum-hukum bangsanya dirahasiakan oleh sekelompok kecil bangsawan, sehingga rakyat bahkan tidak dapat memastikan apakah hukum itu benar-benar ada (parafrase)."
      }
    ],
    relatedConceptIds: ["schuld", "aufschub", "kaiserliche-botschaft", "buerokratie"],
    coordinates: {
      x: 370,
      y: 90
    }
  },
  {
    id: "buerokratie",
    code: "K-03",
    germanTerm: "Die Bürokratie (Die Behörde)",
    indonesianTitle: "Birokrasi sebagai Ruang Tanpa Pusat",
    shortDefinition:
      "Kekuasaan administratif yang tersebar dalam berkas, kantor, dan pejabat rendahan, sehingga tidak ada satu orang pun yang dapat dimintai tanggung jawab atas keputusan yang menimpa warga.",
    coreQuestion:
      "Siapa yang sebenarnya memutuskan ketika setiap pejabat hanya menjalankan berkas yang diwariskan pejabat lain?",
    essayParagraphs: [
      "Kafka mengenal birokrasi dari dalam. Dari Juli 1908 sampai pensiun dini pada 1922 ia bekerja di Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen di Praha, lembaga semi-negara yang menangani asuransi kecelakaan kerja. Ia menulis laporan teknis tentang pencegahan kecelakaan, menangani keberatan pengusaha atas klasifikasi risiko, dan menghadiri sidang banding. Pengalaman ini tidak bisa dibaca sebagai kunci tunggal karyanya, tetapi ia menjelaskan mengapa kantor, berkas, dan tangga gedung dalam novel-novelnya terasa begitu konkret dan tidak sekadar alegoris.",
      "Dalam Das Schloß (ditulis 1922, terbit 1926), K. datang ke sebuah desa karena dipanggil sebagai juru ukur tanah. Kepala desa kemudian menjelaskan bahwa pemanggilan itu mungkin berasal dari kekeliruan lama: sebuah berkas yang berpindah dari satu departemen ke departemen lain, ditanggapi, diperiksa ulang, dan akhirnya hilang dalam tumpukan. Tidak ada yang berbohong dan tidak ada yang jahat. Kesalahan itu dihasilkan oleh prosedur yang berjalan dengan benar. Inilah ciri birokrasi Kafka: kegagalannya bukan penyimpangan dari sistem, melainkan hasil normal dari sistem yang terlalu teliti.",
      "Pejabat dalam karya Kafka hampir selalu tidak terjangkau. Klamm, pejabat kastil yang paling sering disebut dalam Das Schloß, hanya terlihat sekilas melalui lubang intip; para penduduk desa bahkan tidak sepakat tentang wajahnya. Dalam episode malam bersama sekretaris Bürgel, K. justru mendapat kesempatan langka: Bürgel menjelaskan bahwa seorang pemohon yang secara kebetulan memasuki kamar yang tepat pada saat yang tepat bisa saja dikabulkan permohonannya. Namun K. tertidur karena kelelahan dan kesempatan itu lewat. Kafka menggambarkan birokrasi bukan sebagai tembok tertutup, melainkan sebagai labirin yang sesekali membuka celah yang tak sanggup dimanfaatkan manusia biasa.",
      "Hannah Arendt dalam esainya tahun 1944 membaca Kafka sebagai penulis yang memahami birokrasi modern sebagai mesin yang menggantikan keputusan manusia dengan keharusan proses. Pembacaan semacam ini sering diperluas menjadi ramalan tentang negara totaliter abad kedua puluh. Kehati-hatian diperlukan di sini: Kafka menulis di Austria-Hungaria akhir dan Cekoslowakia awal, bukan di bawah rezim totaliter. Yang ia tangkap adalah sesuatu yang lebih umum dan karena itu lebih bertahan lama, yakni pengalaman warga yang dihadapkan pada kekuasaan yang tidak punya wajah, tidak punya alamat, dan selalu punya formulir berikutnya."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Das Schloß (Bab V, percakapan K. dengan kepala desa, ditulis 1922)",
        evidence:
          "Kepala desa menguraikan riwayat berkas tentang perlunya juru ukur tanah: surat yang dikirim ke departemen yang salah, jawaban yang tersesat, dan pemeriksaan berlapis oleh 'otoritas pengawas' yang sendirinya tidak pernah terlihat (parafrase)."
      },
      {
        workTitle: "Das Schloß (episode Bürgel, menjelang akhir naskah)",
        evidence:
          "Sekretaris Bürgel menjelaskan kepada K. yang setengah tertidur bahwa dalam keadaan luar biasa seorang pemohon malam hari dapat memperoleh pengabulan, sementara K. justru jatuh tertidur pada saat penjelasan itu mencapai puncaknya (parafrase)."
      },
      {
        workTitle: "Laporan tahunan Arbeiter-Unfall-Versicherungs-Anstalt (1909)",
        evidence:
          "Kafka turut menyusun bagian tentang alat pengaman mesin serut kayu, membandingkan poros bersudut dengan poros silinder yang lebih aman bagi jari pekerja. Dokumen dinas ini menunjukkan keakrabannya dengan bahasa prosedur dan kalkulasi risiko."
      }
    ],
    relatedConceptIds: ["gesetz", "prozess", "absurde"],
    coordinates: {
      x: 630,
      y: 90
    }
  },
  {
    id: "verwandlung",
    code: "K-04",
    germanTerm: "Die Verwandlung",
    indonesianTitle: "Metamorfosis sebagai Kehilangan Tempat",
    shortDefinition:
      "Perubahan tubuh yang tiba-tiba dan tanpa penjelasan, yang memperlihatkan betapa rapuhnya kedudukan seseorang dalam keluarga dan masyarakat begitu ia tidak lagi berguna.",
    coreQuestion:
      "Apa yang tersisa dari seorang manusia ketika tubuhnya tidak lagi dikenali dan kerjanya tidak lagi menghidupi orang lain?",
    essayParagraphs: [
      "Die Verwandlung ditulis pada November sampai awal Desember 1912 dan terbit pada Oktober 1915 di majalah Die weißen Blätter, kemudian sebagai buku dalam seri Der jüngste Tag dari penerbit Kurt Wolff. Kalimat pembukanya termasuk yang paling dikenal dalam sastra Jerman: Gregor Samsa bangun dari mimpi yang gelisah dan mendapati dirinya berubah menjadi 'ungeheueres Ungeziefer'. Kata Ungeziefer tidak menunjuk spesies tertentu. Ia berarti hama atau binatang kotor, sesuatu yang tidak pantas dipersembahkan. Penerjemah yang memilih 'kecoak' atau 'kumbang' sebenarnya sudah menambahkan sesuatu yang sengaja dibiarkan kabur oleh Kafka.",
      "Kafka sendiri menjaga kekaburan itu. Dalam surat kepada penerbit Kurt Wolff tertanggal 25 Oktober 1915, ia meminta agar serangga itu tidak digambar pada sampul buku. Ia mengusulkan gambar orang tua dan saudara perempuan di dalam ruangan yang terang, sementara pintu ke kamar sebelah terbuka dan gelap. Permintaan ini menunjukkan bahwa yang ia pentingkan bukan anatomi binatang, melainkan pintu, ruangan, dan keluarga. Metamorfosis Gregor adalah peristiwa sosial sebelum menjadi peristiwa biologis.",
      "Yang paling mengganggu dalam cerita ini adalah betapa cepat Gregor menyesuaikan diri. Kekhawatiran pertamanya bukan tubuhnya, melainkan kereta yang terlewat dan kemarahan atasannya. Ia adalah penjual keliling yang selama bertahun-tahun membayar utang ayahnya. Begitu ia tidak bisa bekerja, keluarga mulai menata ulang hidup mereka: ayah kembali bekerja, ibu menjahit, adik perempuan Grete bekerja sebagai pramuniaga. Gregor yang semula menjadi pusat ekonomi rumah tangga berubah menjadi beban yang harus disembunyikan dari para penyewa kamar.",
      "Akhir cerita tidak memberi penebusan. Setelah Gregor mati, pelayan membuang tubuhnya, dan keluarga Samsa naik trem ke luar kota pada hari yang cerah. Orang tua memperhatikan bahwa Grete telah tumbuh menjadi gadis yang cantik dan sudah waktunya dicarikan suami. Kafka menutup cerita dengan gerak tubuh Grete yang meregang di akhir perjalanan, seolah-olah kehidupan keluarga justru dimulai kembali setelah anggota yang berubah itu lenyap. Metamorfosis yang sebenarnya, barangkali, terjadi pada keluarga itu: dari ketergantungan kepada pelepasan yang dingin."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Die Verwandlung (Bagian I, ditulis 1912, terbit 1915)",
        evidence:
          "Kalimat pembuka: 'Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt' (Ketika Gregor Samsa suatu pagi terbangun dari mimpi-mimpi yang gelisah, ia mendapati dirinya di ranjang telah berubah menjadi hama yang mengerikan)."
      },
      {
        workTitle: "Surat kepada Kurt Wolff Verlag (25 Oktober 1915)",
        evidence:
          "Kafka menulis bahwa serangga itu sendiri tidak boleh digambar ('Das Insekt selbst kann nicht gezeichnet werden'), bahkan tidak dari kejauhan, dan mengusulkan gambar keluarga di depan pintu yang terbuka ke ruang gelap."
      },
      {
        workTitle: "Die Verwandlung (Bagian III, penutup)",
        evidence:
          "Keluarga Samsa naik trem ke luar kota setelah kematian Gregor, dan orang tua menyadari bahwa putri mereka telah mekar menjadi gadis cantik yang sudah waktunya dicarikan suami (parafrase)."
      }
    ],
    relatedConceptIds: ["tiere", "hunger", "vater", "einsamkeit"],
    coordinates: {
      x: 890,
      y: 90
    }
  },
  {
    id: "vater",
    code: "K-05",
    germanTerm: "Der Vater",
    indonesianTitle: "Sosok Ayah sebagai Pengadilan Pertama",
    shortDefinition:
      "Ayah dalam karya Kafka adalah otoritas yang menjatuhkan vonis sebelum anak sempat membela diri, sekaligus ukuran keberhasilan duniawi yang tak pernah dapat dicapai sang anak.",
    coreQuestion:
      "Mengapa pengadilan pertama yang dialami tokoh-tokoh Kafka berlangsung di meja makan keluarga?",
    essayParagraphs: [
      "Hermann Kafka (1852-1931) adalah pedagang barang galanteri yang naik dari kemiskinan di desa Osek (Wossek) di Bohemia Selatan menjadi pemilik toko grosir di Praha. Putranya menggambarkan dia, terutama dalam Brief an den Vater yang ditulis pada November 1919 di Schelesen, sebagai lelaki yang kuat, sehat, bersuara keras, dan yakin akan kebenarannya sendiri. Surat sepanjang lebih dari seratus halaman tulisan tangan itu tidak pernah sampai kepada sang ayah. Menurut Max Brod, Kafka menitipkannya kepada ibunya, yang tidak meneruskannya. Surat itu baru terbit pada 1952.",
      "Dalam Das Urteil, cerita yang ditulis dalam satu malam pada 22-23 September 1912, Georg Bendemann menceritakan kepada ayahnya yang tampak tua dan lemah tentang surat yang ia tulis kepada seorang teman di St. Petersburg. Dalam beberapa halaman, sang ayah bangkit di ranjang, membongkar kebohongan putranya, dan akhirnya berkata: 'Ich verurteile dich jetzt zum Tode des Ertrinkens!' Georg berlari keluar dan menjatuhkan diri dari jembatan. Vonis itu tidak diucapkan oleh hakim, melainkan oleh seorang ayah, dan sang anak melaksanakannya sendiri.",
      "Brief an den Vater memperlihatkan bahwa Kafka memahami otoritas ayah bukan hanya sebagai kekerasan, melainkan sebagai sistem hukum dengan aturan yang tidak konsisten. Ia menulis tentang tiga dunia: dunia tempat ia hidup sebagai budak di bawah hukum yang hanya berlaku untuknya, dunia ayah yang memerintah dan marah karena perintah tidak dipatuhi, dan dunia orang lain yang bebas dari perintah dan kepatuhan. Pembagian ini sangat dekat dengan pengalaman Josef K. di hadapan pengadilan yang hukumnya berlaku khusus bagi terdakwa.",
      "Penting untuk tidak mereduksi karya Kafka menjadi pertikaian keluarga. Gilles Deleuze dan Félix Guattari (1975) justru menyebut Brief an den Vater sebagai Oedipus yang dibesar-besarkan, yang memperbesar figur ayah sampai ia mencakup birokrasi, agama, dan politik. Dengan kata lain, sang ayah bukan akar dari segala hal, melainkan pintu masuk ke struktur kekuasaan yang lebih luas. Kafka sendiri mengakui dalam surat itu bahwa tulisan-tulisannya berbicara tentang ayahnya, tetapi ia juga menunjukkan bahwa yang ia tulis bukan potret pribadi, melainkan gambaran tentang bagaimana kekuasaan masuk ke dalam diri seseorang dan menetap di sana."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Brief an den Vater (Schelesen, November 1919, terbit 1952)",
        evidence:
          "Kalimat pembuka: 'Liebster Vater, Du hast mich letzthin einmal gefragt, warum ich behaupte, ich hätte Furcht vor Dir' (Ayah terkasih, belum lama ini Ayah bertanya mengapa aku mengatakan bahwa aku takut kepada Ayah)."
      },
      {
        workTitle: "Das Urteil (ditulis 22-23 September 1912, terbit 1913)",
        evidence:
          "Vonis sang ayah: 'Ich verurteile dich jetzt zum Tode des Ertrinkens!' (Sekarang aku menghukummu mati dengan tenggelam!), disusul lompatan Georg dari jembatan dan kalimat penutup tentang lalu lintas yang 'nyaris tak berujung'."
      },
      {
        workTitle: "Brief an den Vater (bagian tentang tulisan)",
        evidence:
          "Kafka menyatakan bahwa tulisannya berbicara tentang ayahnya dan bahwa di dalam tulisan ia mengeluhkan apa yang tidak dapat ia keluhkan di dada ayahnya ('Mein Schreiben handelte von Dir'), sebuah perpisahan yang sengaja diperpanjang (parafrase sebagian)."
      }
    ],
    relatedConceptIds: ["schuld", "verwandlung", "schreiben-als-gebet"],
    coordinates: {
      x: 220,
      y: 230
    }
  },
  {
    id: "aufschub",
    code: "K-06",
    germanTerm: "Der Aufschub (Das Warten)",
    indonesianTitle: "Menunggu dan Penangguhan Tanpa Akhir",
    shortDefinition:
      "Waktu dalam karya Kafka sering berbentuk penundaan: keputusan, pertemuan, atau kabar terus ditangguhkan sehingga menunggu menjadi isi kehidupan itu sendiri.",
    coreQuestion:
      "Apakah penundaan tanpa akhir lebih ringan daripada vonis, atau justru bentuk hukuman yang lebih halus?",
    essayParagraphs: [
      "Dalam Der Process, pelukis pengadilan Titorelli menjelaskan kepada Josef K. tiga kemungkinan yang tersedia bagi terdakwa: pembebasan sejati (wirkliche Freisprechung), pembebasan semu (scheinbare Freisprechung), dan penundaan berlarut (Verschleppung). Pembebasan sejati, katanya, belum pernah ia saksikan; ia hanya mendengar legenda tentangnya. Pembebasan semu bisa dicabut kapan saja, sehingga terdakwa dapat ditangkap lagi di rumahnya. Penundaan berlarut menjaga perkara tetap berada pada tahap awal, dengan syarat terdakwa terus berhubungan dengan pengadilan. Pilihan paling 'aman' adalah tidak pernah selesai.",
      "Kafka menyusun banyak cerita dengan pola ini. Lelaki di depan pintu hukum menunggu sampai mati. K. di desa kastil menunggu panggilan dari Klamm yang tidak pernah datang. Dalam Eine kaiserliche Botschaft, pesan dari kaisar tidak akan pernah tiba, dan penerimanya tetap duduk di jendela memimpikannya. Penundaan bukan kegagalan sistem, melainkan cara sistem mempertahankan diri: selama keputusan belum diambil, subjek tetap terikat dan tidak bisa pergi.",
      "Pengalaman menunggu ini juga hadir dalam kehidupan pribadi Kafka. Pertunangannya dengan Felice Bauer berlangsung dalam lima tahun penuh surat, pertemuan singkat, dua kali pertunangan resmi (1914 dan 1917), dan dua kali pembatalan. Surat-surat kepada Felice berulang kali menunda keputusan, menimbang ulang, dan meminta waktu. Elias Canetti dalam Der andere Prozess (1969) membaca surat-surat itu sebagai 'proses lain' yang berlangsung sejajar dengan penulisan novel. Pembacaan ini tidak membuktikan bahwa novel lahir dari pertunangan, tetapi menunjukkan bahwa Kafka mengenal penangguhan sebagai keadaan hidup sehari-hari.",
      "Salah satu aforisme Zürau (1917-1918) merumuskan masalah ini secara paling ringkas: ada tujuan, tetapi tidak ada jalan; yang kita sebut jalan hanyalah keraguan. Rumusan ini menunjukkan bahwa penundaan dalam karya Kafka bukan semata-mata sesuatu yang dipaksakan dari luar oleh pengadilan atau kastil. Ia juga melekat pada gerak manusia sendiri, yang terus bersiap tanpa pernah tiba. Di situlah letak kegelisahan sekaligus kejujuran Kafka: ia tidak menawarkan jalan keluar, tetapi juga tidak berpura-pura bahwa menunggu adalah ketenangan."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Der Process (Bab VII, percakapan dengan Titorelli)",
        evidence:
          "Titorelli membedakan 'wirkliche Freisprechung', 'scheinbare Freisprechung', dan 'Verschleppung', serta mengaku belum pernah menyaksikan satu pun pembebasan sejati."
      },
      {
        workTitle: "Aforisme Zürau No. 26 (1917-1918)",
        evidence:
          "'Es gibt ein Ziel, aber keinen Weg; was wir Weg nennen, ist Zögern' (Ada tujuan, tetapi tidak ada jalan; yang kita sebut jalan adalah keraguan)."
      },
      {
        workTitle: "Vor dem Gesetz (1915)",
        evidence:
          "Lelaki dari desa duduk di bangku kecil di samping pintu 'selama berhari-hari dan bertahun-tahun', mencoba menyuap penjaga, dan akhirnya hanya berbicara dengan kutu di kerah bulunya (parafrase)."
      }
    ],
    relatedConceptIds: ["gesetz", "kaiserliche-botschaft", "hoffnung", "prozess"],
    coordinates: {
      x: 480,
      y: 230
    }
  },
  {
    id: "absurde",
    code: "K-07",
    germanTerm: "Das Absurde",
    indonesianTitle: "Absurditas yang Disampaikan dengan Tenang",
    shortDefinition:
      "Ketidakmasukakalan yang dituturkan dengan bahasa yang jernih, logis, dan nyaris administratif, sehingga peristiwa yang mustahil terasa seperti bagian biasa dari dunia.",
    coreQuestion:
      "Mengapa peristiwa yang mustahil dalam karya Kafka justru terasa paling meyakinkan ketika diceritakan dengan bahasa yang paling datar?",
    essayParagraphs: [
      "Kafka hampir tidak pernah menulis dengan gaya yang 'aneh'. Kalimatnya jernih, tata bahasanya rapi, dan narasinya sering terasa seperti laporan. Justru karena itu peristiwa yang tidak masuk akal mendapat bobot yang luar biasa. Gregor Samsa berubah menjadi hama, tetapi paragraf berikutnya membahas jadwal kereta. Josef K. ditangkap tanpa alasan, tetapi para penjaga memakan sarapannya. Ketegangan antara isi yang mustahil dan bentuk yang tenang inilah yang membuat pembaca kehilangan pegangan.",
      "Albert Camus memasukkan esai tentang Kafka sebagai lampiran Le Mythe de Sisyphe (1942). Esai itu, 'L'espoir et l'absurde dans l'oeuvre de Franz Kafka', dihapus dari edisi pertama karena penyensoran pada masa pendudukan Jerman, sebab Kafka adalah penulis Yahudi, dan baru dipulihkan dalam edisi-edisi kemudian. Camus menulis bahwa seluruh seni Kafka terletak pada kemampuannya memaksa pembaca untuk membaca ulang. Bagi Camus, absurditas muncul dari pertemuan antara kerinduan manusia akan makna dan dunia yang diam.",
      "Namun Camus juga menilai bahwa Kafka pada akhirnya tidak setia pada absurditas. Dalam Das Schloß, menurut pembacaannya, K. terus mencari kastil seperti orang mencari rahmat, dan karya itu bergerak menuju harapan yang bersifat religius. Camus menyebut gerak ini sebagai 'lompatan' yang juga ia temukan pada Kierkegaard, dan ia menolaknya. Pembacaan ini bisa diperdebatkan, terutama karena Das Schloß tidak selesai dan Kafka sendiri tidak memberi tanda bahwa kastil adalah Tuhan. Tetapi kritik Camus berguna karena menunjukkan bahwa absurditas Kafka tidak sama dengan nihilisme.",
      "Sering diabaikan bahwa absurditas Kafka juga lucu. Max Brod mencatat bahwa ketika Kafka membacakan bab pertama Der Process kepada teman-temannya, mereka tertawa terbahak-bahak, dan Kafka sendiri tertawa sampai tidak bisa melanjutkan. Milan Kundera kemudian menegaskan hal yang sama: yang 'kafkaesk' tidak terpisahkan dari yang komis. Tawa ini bukan pelarian dari kengerian, melainkan cara lain untuk melihatnya. Ketika para pejabat dalam Das Schloß berebut berkas di koridor atau para penjaga Josef K. mengenakan pakaian yang terlalu pas, kengerian dan komedi menjadi satu peristiwa."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Der Process (Bab I: Verhaftung)",
        evidence:
          "Para penjaga Franz dan Willem memakan sarapan Josef K. dan menawarkan untuk menyimpan pakaiannya, sementara mereka tidak dapat menjelaskan apa tuduhannya. Kekerasan institusional diceritakan seperti urusan rumah tangga (parafrase)."
      },
      {
        workTitle: "Die Verwandlung (Bagian I)",
        evidence:
          "Setelah mendapati tubuhnya berubah, pikiran pertama Gregor tertuju pada pekerjaannya yang melelahkan sebagai penjual keliling dan pada kereta pukul lima yang sudah terlewat (parafrase)."
      },
      {
        workTitle: "Max Brod, Franz Kafka: Eine Biographie (1937)",
        evidence:
          "Brod menceritakan bahwa pendengar tertawa keras ketika Kafka membacakan bab pertama Der Process, dan Kafka sendiri tertawa sehingga beberapa kali harus berhenti membaca (parafrase)."
      }
    ],
    relatedConceptIds: ["hoffnung", "buerokratie", "scheitern"],
    coordinates: {
      x: 740,
      y: 230
    }
  },
  {
    id: "hoffnung",
    code: "K-08",
    germanTerm: "Die Hoffnung",
    indonesianTitle: "Harapan yang Berlimpah, tetapi Bukan untuk Kita",
    shortDefinition:
      "Harapan dalam pemikiran Kafka tidak hilang dari dunia; ia ada dan bahkan tak terbatas, tetapi tidak tersedia bagi subjek yang sedang berbicara.",
    coreQuestion:
      "Apa artinya hidup di dunia yang penuh harapan, ketika harapan itu dipastikan bukan milik kita?",
    essayParagraphs: [
      "Kalimat yang paling sering dikutip tentang harapan dalam pemikiran Kafka tidak berasal dari karya yang ia terbitkan, melainkan dari ingatan Max Brod. Dalam esai 'Der Dichter Franz Kafka' (1921) dan kemudian dalam biografinya (1937), Brod menceritakan percakapan tentang keadaan Eropa dan kemerosotan manusia. Kafka berkata bahwa manusia adalah pikiran-pikiran nihilistis yang muncul di kepala Tuhan. Ketika Brod bertanya apakah dengan demikian ada harapan di luar dunia yang kita kenal, Kafka tersenyum dan menjawab: 'Oh, Hoffnung genug, unendlich viel Hoffnung, nur nicht für uns.'",
      "Karena kalimat itu sampai kepada kita melalui ingatan orang lain, ia harus dibaca dengan hati-hati. Brod adalah saksi yang dekat dan setia, tetapi ia juga penafsir yang cenderung membaca Kafka secara religius. Meski begitu, kalimat ini cocok dengan banyak bagian dalam tulisan Kafka sendiri. Harapan tidak ditolak; ia diakui keberadaannya, bahkan dilebih-lebihkan menjadi 'tak terhingga'. Yang ditolak adalah akses. Struktur ini sama dengan pintu hukum yang terbuka tetapi tidak dapat dimasuki, atau kastil yang terlihat dari desa tetapi tidak pernah dapat dicapai.",
      "Walter Benjamin mengutip percakapan ini dalam esainya tahun 1934 dan menambahkan bahwa harapan itu barangkali milik para 'pembantu', makhluk setengah jadi dalam karya Kafka seperti dua asisten K. dalam Das Schloß, yang belum terikat sepenuhnya pada dunia keluarga dan kantor. Pembacaan Benjamin menarik karena ia tidak menempatkan harapan di surga, tetapi di pinggiran dunia: pada makhluk yang canggung, belum selesai, dan tampak tidak berguna. Harapan, dalam pembacaan ini, tidak hadir pada tokoh utama yang berjuang, melainkan pada mereka yang tidak dianggap penting.",
      "Camus membaca harapan Kafka secara lebih curiga. Baginya, gerak K. menuju kastil adalah tanda bahwa Kafka akhirnya memeluk harapan religius, dan itu berarti meninggalkan kejujuran absurd. Kedua pembacaan ini, Benjamin dan Camus, menunjukkan betapa kalimat Kafka tetap terbuka. Yang dapat dikatakan dengan cukup pasti adalah ini: Kafka tidak menulis keputusasaan murni. Ia menulis keadaan di mana harapan masih dapat dibayangkan dengan jelas, justru karena ia berada di luar jangkauan, dan kejelasan bayangan itu menjadi sumber rasa sakit sekaligus daya tahan."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Max Brod, 'Der Dichter Franz Kafka' (Die neue Rundschau, 1921)",
        evidence:
          "Jawaban Kafka yang dicatat Brod: 'Oh, Hoffnung genug, unendlich viel Hoffnung, nur nicht für uns' (Oh, harapan cukup, harapan tak terhingga banyaknya, hanya saja bukan untuk kita). Sumber ini adalah ingatan Brod, bukan tulisan tangan Kafka."
      },
      {
        workTitle: "Walter Benjamin, 'Franz Kafka: Zur zehnten Wiederkehr seines Todestages' (1934)",
        evidence:
          "Benjamin mengutip kalimat ini dan menautkannya dengan para asisten dan makhluk setengah jadi dalam karya Kafka, yang baginya menjadi tempat harapan itu berada (parafrase)."
      },
      {
        workTitle: "Das Schloß (Bab I, ditulis 1922)",
        evidence:
          "K. memandangi kastil dari jalan desa dan mendapati bahwa semakin dekat ia berjalan, semakin kecil dan semakin tidak jelas bangunan itu tampak; jalan utama desa tidak menuju ke bukit kastil, melainkan hanya mendekat lalu berbelok menjauh (parafrase)."
      }
    ],
    relatedConceptIds: ["unzerstoerbare", "absurde", "aufschub"],
    coordinates: {
      x: 900,
      y: 230
    }
  },
  {
    id: "unzerstoerbare",
    code: "K-09",
    germanTerm: "Das Unzerstörbare",
    indonesianTitle: "Yang Tak Terhancurkan di Dalam Diri",
    shortDefinition:
      "Inti keberadaan manusia yang tetap bertahan meskipun tersembunyi, dan yang menjadi dasar kepercayaan hidup bahkan ketika kepercayaan itu sendiri tidak disadari.",
    coreQuestion:
      "Bagaimana seseorang dapat hidup dari kepercayaan terhadap sesuatu yang tidak pernah ia lihat, bahkan di dalam dirinya sendiri?",
    essayParagraphs: [
      "Pada musim gugur 1917, setelah diagnosis tuberkulosis, Kafka tinggal bersama adiknya Ottla di desa Zürau (Siřem) di Bohemia Barat Laut. Di sana ia menulis serangkaian catatan pendek dalam buku catatan oktavo, lalu menyalin sekitar seratus di antaranya ke lembar-lembar terpisah yang diberi nomor. Max Brod kemudian menerbitkannya dengan judul yang ia berikan sendiri: 'Betrachtungen über Sünde, Leid, Hoffnung und den wahren Weg'. Di antara catatan-catatan itulah muncul konsep das Unzerstörbare, yang tak terhancurkan.",
      "Aforisme No. 50 menyatakan bahwa manusia tidak dapat hidup tanpa kepercayaan yang terus-menerus terhadap sesuatu yang tak terhancurkan di dalam dirinya, meskipun baik yang tak terhancurkan itu maupun kepercayaannya bisa tetap tersembunyi selamanya. Kafka menambahkan bahwa salah satu bentuk ekspresi dari ketersembunyian ini adalah kepercayaan kepada Tuhan pribadi. Kalimat ini penting karena ia tidak menuntut iman yang sadar. Seseorang bisa hidup dari yang tak terhancurkan tanpa pernah mengakuinya, bahkan sambil menyangkalnya.",
      "Aforisme lain menegaskan bahwa yang tak terhancurkan itu satu; setiap manusia adalah yang tak terhancurkan itu, dan sekaligus ia dimiliki bersama oleh semua orang, sehingga terciptalah ikatan antarmanusia yang tak terpisahkan. Di sini Kafka, yang dalam karya naratifnya hampir selalu menggambarkan isolasi, menulis tentang kebersamaan yang paling mendasar. Kontras ini tidak harus dianggap kontradiksi. Kesendirian tokoh-tokoh Kafka terjadi pada tingkat sosial dan institusional; yang tak terhancurkan bekerja di tingkat yang lebih dalam, yang tidak dapat dijangkau oleh pengadilan atau kastil.",
      "Konsep ini sering dibaca dengan latar pemikiran religius, baik Yahudi maupun Kristen, dan Kafka memang membaca Kierkegaard pada masa Zürau. Namun ia tidak memberi nama teologis pada yang tak terhancurkan, dan kehati-hatian ini patut dihormati. Yang ia tawarkan adalah sesuatu yang lebih sederhana dan lebih sulit: sebuah kepercayaan yang tetap bekerja ketika semua kepastian runtuh. Bagi seorang penulis yang baru saja mengetahui bahwa ia menderita penyakit yang ketika itu sering mematikan, gagasan ini tidak terdengar seperti penghiburan murah, melainkan seperti hasil perenungan yang dibayar mahal."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Aforisme Zürau No. 50 (1917-1918)",
        evidence:
          "'Der Mensch kann nicht leben ohne ein dauerndes Vertrauen zu etwas Unzerstörbarem in sich, wobei sowohl das Unzerstörbare als auch das Vertrauen ihm dauernd verborgen bleiben können' (Manusia tidak dapat hidup tanpa kepercayaan yang terus-menerus kepada sesuatu yang tak terhancurkan di dalam dirinya, sementara baik yang tak terhancurkan itu maupun kepercayaan tersebut dapat terus tersembunyi darinya)."
      },
      {
        workTitle: "Aforisme Zürau tentang kesatuan yang tak terhancurkan (1917-1918)",
        evidence:
          "'Das Unzerstörbare ist eines; jeder einzelne Mensch ist es und gleichzeitig ist es allen gemeinsam, daher die beispiellos untrennbare Verbindung der Menschen' (Yang tak terhancurkan itu satu; setiap manusia adalah itu, dan sekaligus itu milik bersama semua orang; karena itulah ikatan antarmanusia yang tak terpisahkan tanpa tanding)."
      },
      {
        workTitle: "Aforisme Zürau No. 5 (1917-1918)",
        evidence:
          "'Von einem gewissen Punkt an gibt es keine Rückkehr mehr. Dieser Punkt ist zu erreichen' (Dari suatu titik tertentu tidak ada lagi jalan kembali. Titik itulah yang harus dicapai)."
      }
    ],
    relatedConceptIds: ["hoffnung", "schreiben-als-gebet", "scheitern"],
    coordinates: {
      x: 110,
      y: 370
    }
  },
  {
    id: "schreiben-als-gebet",
    code: "K-10",
    germanTerm: "Schreiben als Form des Gebetes",
    indonesianTitle: "Menulis sebagai Bentuk Doa",
    shortDefinition:
      "Bagi Kafka, menulis bukan profesi atau hiburan, melainkan satu-satunya cara bertahan hidup, sebuah praktik yang ia sebut sebagai bentuk doa sekaligus, di saat lain, upah untuk pelayanan kepada iblis.",
    coreQuestion:
      "Apakah menulis menyelamatkan Kafka dari kehidupan, atau justru menjauhkannya dari kehidupan?",
    essayParagraphs: [
      "Di antara catatan anumerta Kafka terdapat frasa pendek: 'Schreiben als Form des Gebetes', menulis sebagai bentuk doa. Frasa itu tidak dijelaskan lebih lanjut, dan barangkali tidak perlu. Seluruh kehidupan Kafka memperlihatkan bahwa menulis baginya adalah kegiatan yang menuntut penyerahan total. Dalam surat kepada Felice Bauer pada Agustus 1913 ia menyatakan bahwa ia tidak memiliki minat sastra, melainkan terbuat dari sastra, dan tidak dapat menjadi apa pun selain itu.",
      "Pengalaman menulis Das Urteil dalam satu malam, dari pukul sepuluh malam tanggal 22 sampai pukul enam pagi tanggal 23 September 1912, menjadi ukuran bagi Kafka tentang bagaimana menulis seharusnya terjadi. Dalam buku hariannya ia mencatat bahwa hanya dengan cara itu orang dapat menulis: dalam kesinambungan seperti itu, dengan keterbukaan tubuh dan jiwa yang sempurna. Kata 'Öffnung', keterbukaan, dekat dengan bahasa pengalaman religius. Menulis tidak dikendalikan; ia diterima, seperti doa yang dijawab dalam keadaan yang tidak dapat diulang sesuka hati.",
      "Namun Kafka tidak membiarkan gambaran ini menjadi romantis. Dalam surat kepada Max Brod tanggal 5 Juli 1922 ia menulis bahwa menulis adalah upah yang manis dan menakjubkan, tetapi upah untuk apa? Pada malam itu, katanya, ia memahami dengan jelas bahwa itu adalah upah untuk pelayanan kepada iblis. Ia membayangkan penulis sebagai seseorang yang turun ke kekuatan-kekuatan gelap dan membiarkan roh yang terikat dilepaskan. Doa dan pelayanan iblis, dua gambaran yang berlawanan, sama-sama milik Kafka, dan keduanya menunjukkan bahwa menulis baginya adalah urusan hidup dan mati.",
      "Dalam buku harian 16 Januari 1922, Kafka menyebut seluruh kesusastraan ini sebagai serangan terhadap batas ('Ansturm gegen die Grenze'), dan ia menambahkan bahwa seandainya Zionisme tidak menghalangi, kesusastraan itu bisa berkembang menjadi semacam ajaran rahasia baru, sebuah Kabbalah. Kalimat ini tidak boleh dibaca sebagai program religius, sebab Kafka menuliskannya dalam nada pengandaian. Yang tampak jelas adalah bahwa ia menganggap menulis sebagai pencarian akan sesuatu yang melampaui dirinya. Pencarian itu tidak selalu berhasil, tetapi ia tidak pernah berhenti melakukannya, bahkan di ranjang sanatorium di Kierling pada musim semi 1924, ketika ia mengoreksi cetak coba Ein Hungerkünstler."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Buku Harian (23 September 1912)",
        evidence:
          "'Diese Geschichte, das Urteil, habe ich in der Nacht vom 22 zum 23 von 10 Uhr abends bis 6 Uhr früh in einem Zug geschrieben', disusul catatan bahwa hanya dengan cara itu orang dapat menulis, 'mit solcher vollständigen Öffnung des Leibes und der Seele'."
      },
      {
        workTitle: "Surat kepada Felice Bauer (Agustus 1913)",
        evidence:
          "Kafka menyatakan bahwa ia tidak memiliki minat sastra, melainkan terdiri dari sastra, dan tidak dapat menjadi atau melakukan hal lain ('ich bestehe aus Literatur, ich bin nichts anderes und kann nichts anderes sein')."
      },
      {
        workTitle: "Surat kepada Max Brod (5 Juli 1922)",
        evidence:
          "Menulis disebut sebagai 'ein süßer wunderbarer Lohn' (upah yang manis dan menakjubkan), lalu dipertanyakan: upah untuk apa? Jawaban Kafka: upah untuk pelayanan kepada iblis ('der Lohn für Teufelsdienst')."
      }
    ],
    relatedConceptIds: ["einsamkeit", "unzerstoerbare", "vater", "scheitern"],
    coordinates: {
      x: 370,
      y: 370
    }
  },
  {
    id: "einsamkeit",
    code: "K-11",
    germanTerm: "Die Einsamkeit",
    indonesianTitle: "Kesendirian sebagai Syarat dan Luka",
    shortDefinition:
      "Kesendirian yang dicari Kafka demi menulis, tetapi sekaligus dialaminya sebagai keterputusan dari keluarga, cinta, dan komunitas.",
    coreQuestion:
      "Dapatkah seseorang mencintai dan menikah jika satu-satunya cara ia bertahan adalah dengan menyendiri?",
    essayParagraphs: [
      "Dalam surat kepada Felice Bauer pada pertengahan Januari 1913, Kafka menggambarkan kehidupan yang ia bayangkan paling cocok baginya: tinggal dengan alat tulis dan lampu di ruang terdalam sebuah ruang bawah tanah yang luas dan terkunci. Makanan akan diantarkan dan diletakkan di pintu terluar; satu-satunya perjalanannya adalah berjalan dalam jubah tidur melalui lorong-lorong untuk mengambil makanan itu. Surat ini ditulis kepada perempuan yang ingin ia nikahi, dan ironi itu tidak luput dari Kafka sendiri.",
      "Pada Juli 1913, Kafka menyusun daftar argumen tentang pernikahan di buku hariannya. Ia mencatat bahwa ia tidak sanggup menanggung hidup sendirian, tetapi juga bahwa semua yang telah ia capai adalah hasil dari kesendirian. Dua kalimat ini berdiri berdampingan tanpa penyelesaian. Kesendirian bukan pilihan gaya hidup yang tenang, melainkan kebutuhan yang menyakitkan, dan penolakan terhadapnya terasa seperti pengkhianatan terhadap satu-satunya hal yang membuat hidupnya bermakna.",
      "Kesendirian juga punya dimensi sosial dan budaya. Kafka adalah orang Yahudi berbahasa Jerman di kota yang mayoritas penduduknya berbahasa Ceko, dalam monarki yang sedang retak oleh nasionalisme. Dalam buku harian 8 Januari 1914 ia bertanya apa yang ia miliki bersama orang Yahudi, lalu menjawab bahwa ia hampir tidak memiliki kesamaan dengan dirinya sendiri dan seharusnya berdiri diam di sudut, puas bahwa ia bisa bernapas. Kalimat ini bukan penolakan terhadap identitas Yahudi; Kafka di tahun-tahun yang sama justru tertarik pada teater Yiddish dan kemudian belajar bahasa Ibrani. Ia menunjukkan keterasingan yang lebih mendasar daripada identitas kelompok.",
      "Dalam fiksi, kesendirian ini diterjemahkan menjadi ruang. Gregor Samsa terkunci di kamar; binatang dalam Der Bau menggali sistem lorong untuk melindungi diri, lalu terus mendengar desis yang mungkin berasal dari musuh atau dari dirinya sendiri; Josef K. dikelilingi orang tetapi tidak dapat berbicara dengan siapa pun tentang perkaranya secara jujur. Kafka tidak memuliakan kesendirian. Ia menggambarkannya sebagai keadaan yang memberi ruang bagi tulisan sekaligus menggerogoti kehidupan, dan ia menolak untuk berpura-pura bahwa salah satu sisi itu dapat dihapus."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Surat kepada Felice Bauer (14-15 Januari 1913)",
        evidence:
          "'Ich habe schon oft gedacht, daß es die beste Lebensweise für mich wäre, mit Schreibzeug und einer Lampe im innersten Raume eines ausgedehnten, abgesperrten Kellers zu sein' (Aku sudah sering berpikir bahwa cara hidup terbaik bagiku adalah berada dengan alat tulis dan lampu di ruang terdalam sebuah ruang bawah tanah yang luas dan terkunci)."
      },
      {
        workTitle: "Buku Harian (8 Januari 1914)",
        evidence:
          "'Was habe ich mit Juden gemeinsam? Ich habe kaum etwas mit mir gemeinsam und sollte mich ganz still, zufrieden damit, daß ich atmen kann, in einen Winkel stellen.'"
      },
      {
        workTitle: "Buku Harian (21 Juli 1913, daftar argumen tentang pernikahan)",
        evidence:
          "Kafka menulis bahwa ia tidak sanggup menanggung hidup sendirian, dan dalam daftar yang sama mencatat bahwa apa yang telah ia capai hanyalah buah dari kesendirian (parafrase)."
      }
    ],
    relatedConceptIds: ["schreiben-als-gebet", "verwandlung", "tiere"],
    coordinates: {
      x: 630,
      y: 370
    }
  },
  {
    id: "hunger",
    code: "K-12",
    germanTerm: "Der Leib und der Hunger",
    indonesianTitle: "Tubuh, Lapar, dan Penolakan Makanan",
    shortDefinition:
      "Tubuh dalam karya Kafka adalah tempat penghakiman, penyakit, dan penolakan; lapar menjadi bahasa bagi seseorang yang tidak menemukan makanan yang sesuai dengan dirinya di dunia.",
    coreQuestion:
      "Mengapa tokoh-tokoh Kafka begitu sering kehilangan selera makan, dan apa yang sebenarnya mereka tolak?",
    essayParagraphs: [
      "Kafka memperhatikan tubuhnya dengan cermat yang kadang mencemaskan. Ia berlatih senam menurut sistem J. P. Müller di depan jendela yang terbuka, menjadi vegetarian, dan mengunyah makanan berlama-lama sesuai metode Horace Fletcher yang ketika itu populer. Dalam Brief an den Vater ia mengingat rasa malunya sebagai anak kurus di samping ayahnya yang besar di ruang ganti kolam renang. Tubuh, bagi Kafka, sejak awal adalah tempat perbandingan dan penghakiman.",
      "Ein Hungerkünstler (ditulis 1922) menceritakan seorang seniman yang mempertunjukkan puasanya di dalam kandang. Penonton datang, kemudian bosan, dan akhirnya ia dipindahkan ke sirkus, tempat orang-orang melewati kandangnya menuju kandang binatang. Menjelang mati ia mengaku kepada pengawas bahwa ia berpuasa karena tidak menemukan makanan yang ia sukai; seandainya menemukannya, ia akan makan sekenyang-kenyangnya seperti semua orang. Kandangnya kemudian diisi seekor macan kumbang muda yang penuh selera hidup.",
      "Pengakuan seniman lapar itu adalah salah satu kalimat paling jujur yang ditulis Kafka tentang hubungan antara seni dan kehidupan. Puasanya tidak lahir dari disiplin heroik, melainkan dari ketidakcocokan. Ia tidak memilih untuk menolak dunia; dunia tidak menawarkan sesuatu yang dapat ia terima. Pembacaan ini juga mencegah kita memuliakan penderitaan. Kafka tidak mengatakan bahwa kelaparan itu agung, tetapi bahwa ia adalah bentuk hidup dari seseorang yang tidak menemukan tempat.",
      "Akhir kehidupan Kafka memberi cerita ini bayangan yang hampir tak tertahankan. Tuberkulosis menyebar ke laringnya pada 1924, dan menelan menjadi sangat menyakitkan. Di sanatorium Kierling dekat Wina ia hampir tidak bisa makan atau berbicara, dan berkomunikasi melalui catatan-catatan kecil yang dikenal sebagai Gesprächsblätter. Pada saat yang sama ia mengoreksi cetak coba kumpulan Ein Hungerkünstler, yang terbit beberapa minggu setelah kematiannya pada 3 Juni 1924. Kesejajaran ini sering diceritakan dengan nada sentimental; lebih tepat jika kita membiarkannya sebagai fakta yang menyakitkan tanpa perlu dibumbui."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Ein Hungerkünstler (ditulis 1922, kumpulan terbit 1924)",
        evidence:
          "Pengakuan terakhir seniman lapar: 'weil ich nicht die Speise finden konnte, die mir schmeckt. Hätte ich sie gefunden, glaube mir, ich hätte kein Aufsehen gemacht und mich vollgegessen wie du und alle' (karena aku tidak dapat menemukan makanan yang kusukai. Seandainya aku menemukannya, percayalah, aku tidak akan membuat keributan dan akan makan sampai kenyang seperti engkau dan semua orang)."
      },
      {
        workTitle: "Surat kepada Milena Jesenská (Meran, April 1920)",
        evidence:
          "Kafka menulis bahwa ia sakit secara batin dan penyakit paru-parunya hanyalah luapan dari penyakit batin itu yang meluber dari tepiannya (parafrase)."
      },
      {
        workTitle: "Gesprächsblätter (Kierling, Mei-Juni 1924)",
        evidence:
          "Catatan-catatan pendek yang ditulis Kafka ketika ia tidak lagi dapat berbicara, berisi permintaan sederhana tentang air, bunga, dan cara makan, kini tersimpan sebagai saksi bisu hari-hari terakhirnya (parafrase)."
      }
    ],
    relatedConceptIds: ["verwandlung", "scheitern", "tiere"],
    coordinates: {
      x: 890,
      y: 370
    }
  },
  {
    id: "tiere",
    code: "K-13",
    germanTerm: "Die Tiere",
    indonesianTitle: "Binatang sebagai Cermin yang Tidak Manusiawi",
    shortDefinition:
      "Kafka menggunakan binatang bukan sebagai fabel moral, melainkan sebagai sudut pandang yang memperlihatkan apa yang tak terlihat dari posisi manusia: kekuasaan, keterpaksaan, dan jalan keluar yang sempit.",
    coreQuestion:
      "Mengapa Kafka begitu sering meminjam suara binatang untuk berbicara tentang manusia?",
    essayParagraphs: [
      "Daftar binatang dalam karya Kafka panjang: hama Gregor Samsa, kera Rotpeter dalam Ein Bericht für eine Akademie (1917), anjing peneliti dalam Forschungen eines Hundes (1922), binatang penggali dalam Der Bau (1923-1924), tikus-tikus dalam Josefine, die Sängerin oder Das Volk der Mäuse (1924), makhluk setengah kucing setengah domba dalam Eine Kreuzung, dan Odradek yang bahkan tidak jelas apakah binatang atau benda. Berbeda dengan fabel klasik, binatang-binatang ini tidak membawa pesan moral yang rapi. Mereka adalah sudut pandang.",
      "Rotpeter, kera yang ditangkap di Pantai Emas dan belajar menjadi manusia untuk keluar dari kandang, memberikan laporan kepada akademi tentang kehidupannya sebagai kera. Ia menegaskan bahwa ia tidak menginginkan kebebasan, melainkan jalan keluar: ke kanan, ke kiri, ke mana saja. Pembedaan antara Freiheit dan Ausweg ini sangat tajam. Kebebasan adalah gagasan besar yang dapat ditertawakan; jalan keluar adalah kebutuhan konkret. Cerita ini terbit di majalah Der Jude pada 1917, dan banyak pembaca membacanya juga sebagai gambaran asimilasi Yahudi di Eropa berbahasa Jerman, meskipun Kafka tidak pernah menyatakannya secara eksplisit.",
      "Deleuze dan Guattari menyebut gerak ini sebagai 'devenir-animal', menjadi-binatang: bukan meniru binatang, melainkan menemukan garis pelarian dari struktur keluarga dan negara. Pembacaan mereka berguna untuk melihat bahwa binatang Kafka sering muncul tepat pada titik tekanan terbesar. Gregor menjadi hama ketika beban kerja dan utang keluarga menekannya; binatang dalam Der Bau membangun benteng ketika ketakutannya tak terkendali. Namun Kafka juga menunjukkan bahwa pelarian ini jarang berhasil. Gregor mati, Rotpeter terjebak dalam peran sebagai tontonan, binatang penggali tidak pernah merasa aman.",
      "Ada pula sisi lembut dalam hubungan Kafka dengan binatang. Max Brod menceritakan bahwa Kafka, setelah menjadi vegetarian, pernah memandangi ikan di akuarium Berlin dan berkata bahwa kini ia dapat melihat mereka dengan tenang karena ia tidak lagi memakan mereka. Anekdot ini sampai kepada kita melalui Brod, bukan melalui tulisan Kafka sendiri, sehingga patut dibaca dengan kehati-hatian. Namun ia sesuai dengan perhatian Kafka terhadap makhluk yang lemah, yang dalam tulisannya tidak pernah menjadi sekadar simbol, tetapi juga tubuh yang dapat menderita."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Ein Bericht für eine Akademie (Der Jude, November 1917)",
        evidence:
          "Rotpeter: 'Nein, Freiheit wollte ich nicht. Nur einen Ausweg; rechts, links, wohin immer' (Tidak, aku tidak menginginkan kebebasan. Hanya sebuah jalan keluar; ke kanan, ke kiri, ke mana saja)."
      },
      {
        workTitle: "Kleine Fabel (ditulis sekitar 1920, terbit anumerta)",
        evidence:
          "Tikus mengeluh bahwa dunia semakin sempit setiap hari dan bahwa ia kini berlari menuju perangkap di ujung ruangan. Kucing menjawab bahwa ia hanya perlu mengubah arah larinya ('Du mußt nur die Laufrichtung ändern'), lalu memakannya."
      },
      {
        workTitle: "Die Sorge des Hausvaters (Ein Landarzt, 1920)",
        evidence:
          "Odradek, makhluk berbentuk gulungan benang bintang dengan batang kayu, tertawa seperti 'tawa tanpa paru-paru' dan membuat kepala rumah tangga cemas bahwa makhluk itu mungkin akan hidup lebih lama daripada dirinya (parafrase)."
      }
    ],
    relatedConceptIds: ["verwandlung", "einsamkeit", "hunger"],
    coordinates: {
      x: 220,
      y: 510
    }
  },
  {
    id: "prozess",
    code: "K-14",
    germanTerm: "Der Process",
    indonesianTitle: "Perkara sebagai Proses yang Menelan Hidup",
    shortDefinition:
      "Kata Process dalam bahasa Jerman berarti perkara hukum sekaligus proses yang berlangsung; dalam novel Kafka keduanya menyatu menjadi jalannya hidup yang perlahan berubah menjadi persidangan.",
    coreQuestion:
      "Kapan sebuah perkara hukum berhenti menjadi peristiwa dan mulai menjadi cara seseorang menjalani seluruh hidupnya?",
    essayParagraphs: [
      "Kafka mulai menulis Der Process pada Agustus 1914, beberapa minggu setelah pertunangannya dengan Felice Bauer dibatalkan dalam pertemuan di Hotel Askanischer Hof di Berlin pada 12 Juli 1914, dan beberapa hari setelah pecahnya Perang Dunia Pertama. Ia menulis bab pertama dan bab terakhir lebih dulu, lalu mengerjakan bab-bab tengah tanpa urutan pasti. Ketika ia berhenti pada Januari 1915, naskah itu tetap tidak selesai. Max Brod menyusun urutan bab dan menerbitkannya pada 1925 di Verlag Die Schmiede, Berlin, dengan ejaan judul Der Prozess.",
      "Ejaan 'Process' dengan huruf c, yang dipakai Kafka dalam naskahnya dan dipulihkan dalam edisi kritis, mengingatkan bahwa kata ini lebih luas daripada 'pengadilan'. Ia juga berarti berlangsungnya sesuatu dari waktu ke waktu. Pengadilan dalam novel Kafka tidak pernah mengadakan sidang yang menentukan; yang ada hanya rangkaian pertemuan, kunjungan, nasihat, dan desas-desus. Josef K. tidak pernah dihadapkan pada tuduhan, tetapi perkaranya terus 'berjalan', dan berjalannya perkara itulah yang menjadi hukuman.",
      "Kantor-kantor pengadilan berada di loteng gedung apartemen di pinggiran kota, udaranya pengap, dan para terdakwa menunggu di lorong dengan wajah membungkuk. Pengacara Huld sakit dan terbaring di ranjang, sementara terdakwa lain, pedagang Block, telah menyerahkan seluruh hidupnya kepada perkaranya sampai ia tinggal di rumah pengacara seperti anjing. Kafka memperlihatkan bagaimana proses hukum yang berkepanjangan dapat menghapus perbedaan antara terdakwa dan pelayan, antara kehidupan pribadi dan berkas perkara.",
      "Pada akhirnya, pada malam menjelang ulang tahunnya yang ketiga puluh satu, tepat setahun setelah penangkapannya, Josef K. dijemput oleh dua lelaki berjas hitam dan dibawa ke sebuah tambang batu di luar kota. Ia tidak melawan. Ia bahkan memimpin jalan. Di tambang itu, ketika melihat sebuah jendela terbuka dan sosok yang membentangkan tangan, ia bertanya-tanya apakah masih ada keberatan yang terlupakan, apakah masih ada hakim yang tidak pernah ia lihat. Pertanyaan-pertanyaan itu tetap tak terjawab. Proses selesai, tetapi perkara tidak pernah dijelaskan."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Der Process (Bab IX: Im Dom)",
        evidence:
          "Pastor kepada Josef K.: 'Das Gericht will nichts von dir. Es nimmt dich auf, wenn du kommst, und es entläßt dich, wenn du gehst' (Pengadilan tidak menginginkan apa-apa darimu. Ia menerimamu ketika kau datang dan melepaskanmu ketika kau pergi)."
      },
      {
        workTitle: "Der Process (Bab VIII: Kaufmann Block)",
        evidence:
          "Pedagang Block, yang perkaranya telah berlangsung lebih dari lima tahun, berlutut di samping ranjang pengacara Huld dan memperlihatkan bagaimana terdakwa dapat kehilangan seluruh martabatnya demi perkara yang tak pernah diputus (parafrase)."
      },
      {
        workTitle: "Der Process (Bab X: Ende)",
        evidence:
          "Di tambang batu, Josef K. melihat jendela yang terbuka dan bertanya dalam hati: 'Wo war der Richter, den er nie gesehen hatte? Wo war das hohe Gericht, bis zu dem er nie gekommen war?' (Di mana hakim yang tak pernah ia lihat? Di mana pengadilan tinggi yang tak pernah ia capai?)."
      }
    ],
    relatedConceptIds: ["schuld", "buerokratie", "aufschub"],
    coordinates: {
      x: 480,
      y: 510
    }
  },
  {
    id: "scheitern",
    code: "K-15",
    germanTerm: "Das Scheitern",
    indonesianTitle: "Kegagalan sebagai Bentuk Kesetiaan",
    shortDefinition:
      "Kafka mengukur hidup dan karyanya dengan standar yang tak mungkin dipenuhi, sehingga kegagalan menjadi bukan sekadar kekurangan, tetapi tanda kesetiaan pada tuntutan yang mutlak.",
    coreQuestion:
      "Dapatkah karya yang tidak selesai, dan yang penulisnya ingin dibakar, tetap disebut sebagai keberhasilan?",
    essayParagraphs: [
      "Ketiga novel Kafka, Der Verschollene, Der Process, dan Das Schloß, tidak selesai. Banyak cerita pendeknya juga terputus di tengah kalimat. Dalam surat kepada Felice tertanggal 1 November 1912 ia menulis bahwa hidupnya pada dasarnya selalu terdiri dari upaya untuk menulis, kebanyakan upaya yang gagal. Kalimat ini bukan kerendahan hati yang dibuat-buat. Buku hariannya penuh dengan catatan tentang malam-malam tanpa hasil, halaman yang dibuang, dan perasaan bahwa yang tertulis tidak sebanding dengan yang ingin ia tuliskan.",
      "Setelah kematian Kafka, Max Brod menemukan dua catatan di meja tulisnya. Dalam catatan yang lebih panjang Kafka meminta agar semua buku harian, naskah, surat, dan gambar dibakar tanpa dibaca. Ia menyebut beberapa karya yang terbit semasa hidupnya sebagai yang 'berlaku', tetapi tidak menginginkan karya itu dicetak ulang. Brod menolak permintaan itu, dengan alasan bahwa ia sudah lama memberi tahu Kafka bahwa ia tidak akan melaksanakannya. Tanpa penolakan Brod, Der Process, Das Schloß, dan Der Verschollene tidak akan kita kenal.",
      "Walter Benjamin dalam surat kepada Gershom Scholem tertanggal 12 Juni 1938 menulis bahwa untuk memahami sosok Kafka dalam kemurnian dan keindahannya yang khas, orang tidak boleh lupa bahwa itu adalah keindahan seseorang yang gagal. Benjamin menambahkan bahwa begitu Kafka yakin akan kegagalan terakhirnya, segala sesuatu di tengah jalan berhasil baginya seperti dalam mimpi. Pembacaan ini membalikkan ukuran biasa. Kegagalan tidak menghapus nilai karya; ia justru membebaskan karya dari kewajiban untuk menjadi utuh.",
      "Kafka juga memiliki rumusan pendek tentang kegagalan dalam aforisme pertama Zürau: jalan yang benar melewati seutas tali yang tidak direntangkan di ketinggian, melainkan sedikit di atas tanah, dan tali itu tampaknya lebih dimaksudkan untuk membuat orang tersandung daripada untuk dilalui. Gambaran ini merangkum etika kegagalan Kafka. Jalan yang benar tidak spektakuler; ia rendah, membosankan, dan penuh kesempatan untuk jatuh. Keberhasilan tidak berarti tidak pernah tersandung, melainkan tetap berada di jalan yang dirancang untuk menjatuhkan."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Surat kepada Felice Bauer (1 November 1912)",
        evidence:
          "'Mein Leben besteht und bestand im Grunde immer aus Versuchen zu schreiben, meist aus mißlungenen' (Hidupku pada dasarnya terdiri dan selalu terdiri dari upaya untuk menulis, kebanyakan upaya yang gagal)."
      },
      {
        workTitle: "Aforisme Zürau No. 1 (1917-1918)",
        evidence:
          "'Der wahre Weg geht über ein Seil, das nicht in der Höhe gespannt ist, sondern knapp über dem Boden. Es scheint mehr bestimmt stolpern zu machen, als begangen zu werden.'"
      },
      {
        workTitle: "Catatan wasiat kepada Max Brod (ditemukan Juni 1924)",
        evidence:
          "Kafka meminta agar semua yang ia tinggalkan, buku harian, naskah, surat, dan sketsa, dibakar seluruhnya tanpa dibaca. Brod menerbitkan permintaan itu sendiri dalam pasca-kata edisi Der Process tahun 1925 (parafrase)."
      }
    ],
    relatedConceptIds: ["hunger", "unzerstoerbare", "absurde", "schreiben-als-gebet"],
    coordinates: {
      x: 740,
      y: 510
    }
  },
  {
    id: "kaiserliche-botschaft",
    code: "K-16",
    germanTerm: "Eine kaiserliche Botschaft",
    indonesianTitle: "Pesan Kaisar yang Tak Pernah Tiba",
    shortDefinition:
      "Gambaran Kafka tentang komunikasi dari pusat kekuasaan yang mengarah kepada satu orang saja, tetapi terhalang oleh luasnya istana dan kota sehingga tidak pernah sampai.",
    coreQuestion:
      "Apakah pesan yang tidak pernah sampai tetap memiliki makna bagi orang yang menunggunya?",
    essayParagraphs: [
      "Eine kaiserliche Botschaft adalah bagian dari cerita yang lebih panjang, Beim Bau der chinesischen Mauer, yang ditulis pada 1917 dan tidak selesai. Kafka menerbitkan potongan ini secara terpisah di Selbstwehr pada September 1919 dan memasukkannya ke dalam kumpulan Ein Landarzt (1920). Dalam satu paragraf panjang, ia menceritakan bahwa kaisar, dari ranjang kematiannya, mengirim pesan kepada 'engkau', seorang rakyat yang paling kecil dan jauh. Kaisar membisikkan pesan itu ke telinga utusan dan bahkan meminta utusan mengulanginya kembali.",
      "Utusan itu kuat dan tak kenal lelah. Ia menyibak kerumunan dengan lengannya, menunjuk lambang matahari di dadanya, dan bergerak maju. Namun kerumunan sangat besar, dan kediamannya tak berujung. Ia harus melewati ruang-ruang istana bagian dalam, lalu tangga, lalu halaman, lalu istana kedua yang mengelilingi yang pertama, dan seterusnya selama ribuan tahun. Bahkan jika ia akhirnya keluar dari gerbang terluar, yang tidak akan pernah terjadi, ia masih harus melintasi ibu kota, pusat dunia yang penuh endapan sampahnya sendiri. Tak seorang pun dapat menembusnya, apalagi dengan membawa pesan dari orang yang sudah mati.",
      "Kalimat terakhir parabel ini mengubah seluruh nadanya: 'engkau' duduk di jendela dan memimpikan pesan itu ketika malam tiba. Penerima tidak menunggu secara pasif dalam keputusasaan; ia membayangkan pesan itu sendiri. Ini dapat dibaca sebagai gambaran agama setelah runtuhnya otoritas, ketika kabar dari pusat tidak lagi sampai dan setiap orang harus membayangkan isinya. Dapat pula dibaca secara politis, sebagai gambaran tentang monarki Habsburg yang luas dan lamban pada tahun terakhir perang. Kafka tidak memilih salah satu tafsir, dan teksnya tidak memaksa kita memilih.",
      "Yang menarik dalam parabel ini adalah bahwa kegagalan komunikasi tidak disebabkan oleh niat buruk. Kaisar sungguh-sungguh ingin menyampaikan pesannya; utusan sungguh-sungguh berusaha. Yang menghalangi adalah skala: terlalu banyak ruang, terlalu banyak orang, terlalu banyak lapisan. Di sini Kafka berbicara tentang dunia modern secara lebih umum, di mana pesan-pesan penting kehilangan alamatnya bukan karena dilarang, melainkan karena tenggelam. Dan justru di tengah kegagalan itu, kemampuan manusia untuk 'memimpikan' pesan tersebut tetap tinggal, sebagai sisa harapan yang tidak dapat dihancurkan oleh jarak."
    ],
    primaryTextAnchors: [
      {
        workTitle: "Eine kaiserliche Botschaft (Selbstwehr, 1919; Ein Landarzt, 1920)",
        evidence:
          "Kalimat penutup: 'Du aber sitzt an Deinem Fenster und erträumst sie Dir, wenn der Abend kommt' (Tetapi engkau duduk di jendelamu dan memimpikannya ketika malam tiba)."
      },
      {
        workTitle: "Eine kaiserliche Botschaft (bagian tengah)",
        evidence:
          "Utusan harus melewati ruang-ruang istana terdalam, tangga, halaman, dan istana kedua yang mengelilingi yang pertama, dan begitu seterusnya selama ribuan tahun, tanpa pernah mencapai gerbang terluar (parafrase)."
      },
      {
        workTitle: "Beim Bau der chinesischen Mauer (ditulis 1917, terbit anumerta 1931)",
        evidence:
          "Narator menjelaskan bahwa rakyat di provinsi selatan tidak tahu kaisar mana yang sedang memerintah, bahkan dinasti mana, dan masih menghormati penguasa yang sudah lama mati seolah-olah mereka masih hidup (parafrase)."
      }
    ],
    relatedConceptIds: ["gesetz", "aufschub", "hoffnung"],
    coordinates: {
      x: 900,
      y: 510
    }
  }
];
