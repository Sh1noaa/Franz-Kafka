/**
 * Arsip Buku Harian Franz Kafka (Tagebücher, 12 Buku Kuarto, 1909 sampai 1923)
 * Mencakup 44 catatan harian kunci yang merangkai mimpi, pengamatan Praha,
 * krisis menulis, teater Yiddish, Perang Dunia I, dan refleksi akhir.
 */

export interface DiaryEntryRecord {
  id: string;
  notebookNumber: string;
  dateLabel: string;
  year: number;
  location: string;
  theme:
    | "seni-menulis"
    | "mimpi-dan-tubuh"
    | "teater-dan-praha"
    | "cinta-dan-krisis"
    | "sejarah-dan-perang";
  germanIncipit: string;
  indonesianSummary: string;
  analyticalCommentary: string;
  relatedWorkTitle: string;
}

export const DIARY_THEME_LABELS: Record<DiaryEntryRecord["theme"], string> = {
  "seni-menulis": "Seni Menulis & Krisis Kreatif",
  "mimpi-dan-tubuh": "Mimpi, Tubuh & Insomnia",
  "teater-dan-praha": "Teater Yiddish & Praha",
  "cinta-dan-krisis": "Pertunangan & Krisis Batin",
  "sejarah-dan-perang": "Sejarah Eropa & Perang",
};

export const DIARY_ARCHIVE_ENTRIES: DiaryEntryRecord[] = [
  {
    id: "dia-01-1910-mei",
    notebookNumber: "Buku Kuarto I",
    dateLabel: "Mei 1910",
    year: 1910,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Die Zuschauer erstarren, wenn der Zug vorbeifährt.",
    indonesianSummary:
      "Para penonton membeku diam saat kereta api melintas di hadapan mereka; satu kalimat pembuka buku harian yang menangkap keterpesonaan Kafka terhadap gerak modernitas dan kelumpuhan pengamat.",
    analyticalCommentary:
      "Catatan-catatan paling awal di Buku Kuarto I belum berbentuk curahan hati kronologis, melainkan latihan citra pendek yang berbatasan langsung dengan sketsa prosa Betrachtung.",
    relatedWorkTitle: "Betrachtung (1912)",
  },
  {
    id: "dia-02-1910-des",
    notebookNumber: "Buku Kuarto I",
    dateLabel: "15 Desember 1910",
    year: 1910,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Ich werde mich nicht müde werden lassen.",
    indonesianSummary:
      "Ia bertekad tidak akan membiarkan kelelahan kantor mengalahkan dirinya; ia bersumpah melompat masuk ke dalam ceritanya sendiri walau harus memotong wajahnya sendiri di cermin.",
    analyticalCommentary:
      "Menunjukkan kerasnya disiplin batin Kafka pada usia 27 tahun ketika merasa tertinggal secara sastra dibanding sahabatnya Max Brod yang sudah menerbitkan beberapa buku.",
    relatedWorkTitle: "Beschreibung eines Kampfes",
  },
  {
    id: "dia-03-1911-feb",
    notebookNumber: "Buku Kuarto II",
    dateLabel: "19 Februari 1911",
    year: 1911,
    location: "Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Mein schreckliches Doppelleben...",
    indonesianSummary:
      "Mencatat rasa sesak akibat 'kehidupan ganda' antara pegawai hukum di kantor asuransi dan penulis malam, yang menurutnya terasa seakan hanya menyisakan kegilaan sebagai jalan keluar.",
    analyticalCommentary:
      "Frasa 'Doppelleben' menjadi kata kunci biografi Kafka yang menjelaskan ketegangan psikologis sepanjang empat belas tahun masa dinasnya.",
    relatedWorkTitle: "Die Verwandlung (1915)",
  },
  {
    id: "dia-04-1911-okt",
    notebookNumber: "Buku Kuarto III",
    dateLabel: "5 Oktober 1911",
    year: 1911,
    location: "Kafe Savoy, Vězeňská, Praha",
    theme: "teater-dan-praha",
    germanIncipit: "Gestern im Café Savoy, jüdische Schauspieler aus Lemberg.",
    indonesianSummary:
      "Kunjungan pertamanya menonton rombongan teater Yiddish asal Lemberg (Lviv) di Kafe Savoy, termasuk aktor Jizchak Löwy, yang langsung memikatnya oleh kehangatan gestur, nyanyian, dan kebersamaan komunitas Yahudi Timur.",
    analyticalCommentary:
      "Pertemuan ini menjadi titik balik kultural besar bagi Kafka: ia menemukan tradisi Yahudi yang hidup dan bergairah, amat kontras dengan ritual kaku kelas menengah Praha.",
    relatedWorkTitle: "Pidato tentang Bahasa Yiddish (Februari 1912)",
  },
  {
    id: "dia-05-1911-nov",
    notebookNumber: "Buku Kuarto III",
    dateLabel: "19 November 1911",
    year: 1911,
    location: "Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Sicher ist mein Widerwille gegen Antithesen.",
    indonesianSummary:
      "Mengakui ketidaksukaannya terhadap permainan antitesis retoris yang murahan, sebab pertentangan kata yang terlalu rapi justru menyembunyikan kerumitan nyata perasaan manusia.",
    analyticalCommentary:
      "Prinsip gaya bahasa penting yang menjelaskan mengapa prosa Kafka tampak datar dan sederhana di permukaan namun penuh tegangan halus di dalamnya.",
    relatedWorkTitle: "Betrachtung",
  },
  {
    id: "dia-06-1911-des",
    notebookNumber: "Buku Kuarto IV",
    dateLabel: "25 Desember 1911",
    year: 1911,
    location: "Praha",
    theme: "teater-dan-praha",
    germanIncipit: "Schema zur Charakteristik kleiner Literaturen.",
    indonesianSummary:
      "Menyusun skema terkenal mengenai 'sastra kecil' (kleine Literaturen) berdasarkan pengamatannya atas sastra Ceko dan Yiddish: sastra bangsa kecil tidak dikuasai satu genius tunggal, melainkan meresap langsung ke politik dan ingatan harian rakyatnya.",
    analyticalCommentary:
      "Halaman buku harian Hari Natal 1911 inilah yang kelak menjadi sumber utama konsep 'sastra minor' milik Gilles Deleuze dan Félix Guattari pada 1975.",
    relatedWorkTitle: "Konsep Sastra Minor (Deleuze & Guattari)",
  },
  {
    id: "dia-07-1912-jan",
    notebookNumber: "Buku Kuarto IV",
    dateLabel: "3 Januari 1912",
    year: 1912,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Die Ausrichtung meines Wesens auf das Schreiben.",
    indonesianSummary:
      "Mencatat bahwa seluruh arah kodratnya telah menyempit ke satu tujuan tunggal yaitu menulis, sehingga kemampuan lain seperti kenikmatan sosial, musik, dan ambisi karier pelan-pelan layu demi memberi gizi pada satu bakat itu.",
    analyticalCommentary:
      "Pengakuan jujur akan pengorbanan ekstrem yang dipilihnya: sastra bukan hiasan hidup, melainkan pusat yang menyedot seluruh organ batin lainnya.",
    relatedWorkTitle: "Ein Hungerkünstler (1922)",
  },
  {
    id: "dia-08-1912-feb",
    notebookNumber: "Buku Kuarto IV",
    dateLabel: "18 Februari 1912",
    year: 1912,
    location: "Balai Kota Yahudi (Jüdisches Rathaus), Praha",
    theme: "teater-dan-praha",
    germanIncipit: "Rede über die jiddische Sprache gehalten.",
    indonesianSummary:
      "Menggelar malam pembacaan puisi Yiddish untuk membantu keuangan Jizchak Löwy dan menyampaikan pidato pembuka yang mendorong penonton berbahasa Jerman agar tidak takut pada kekayaan bahasa Yiddish.",
    analyticalCommentary:
      "Memperlihatkan sisi sosial, organisatoris, dan hangat Kafka ketika membela sahabat seniman yang dipandang rendah oleh kaum borjuis mapan.",
    relatedWorkTitle: "Josefine, die Sängerin (1924)",
  },
  {
    id: "dia-09-1912-agt",
    notebookNumber: "Buku Kuarto V",
    dateLabel: "20 Agustus 1912",
    year: 1912,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Fräulein Felice Bauer. Als ich am 13. August zu Brod kam...",
    indonesianSummary:
      "Mengenang pertemuan pertamanya dengan Felice Bauer tujuh hari sebelumnya di rumah Max Brod: wajah bertulang tegas, hidung sedikit patah, berpakaian sederhana, dan berwatak praktis penuh percaya diri.",
    analyticalCommentary:
      "Pengamatan fisik tanpa romantisasi berlebihan ini segera berkembang menjadi obsesi surat-menyurat selama lima tahun penuh.",
    relatedWorkTitle: "Briefe an Felice (1912 sampai 1917)",
  },
  {
    id: "dia-10-1912-sep",
    notebookNumber: "Buku Kuarto V",
    dateLabel: "23 September 1912",
    year: 1912,
    location: "Niklasstraße 36, Praha",
    theme: "seni-menulis",
    germanIncipit: "Diese Geschichte Das Urteil habe ich in der Nacht vom 22. zum 23. in einem Zug geschrieben.",
    indonesianSummary:
      "Mencatat kegembiraan luar biasa sesudah menuntaskan Das Urteil dalam satu malam sejak pukul sepuluh hingga pukul enam pagi: tubuh dan jiwa terbuka utuh, setiap gagasan mengalir tanpa hambatan, dan kakinya kaku saat ditarik dari bawah meja.",
    analyticalCommentary:
      "Momen kelahiran Franz Kafka yang kita kenal hari ini. Sejak fajar 23 September 1912 itu ia menyadari standar sejati dari kemampuannya menulis.",
    relatedWorkTitle: "Das Urteil (1912)",
  },
  {
    id: "dia-11-1913-feb",
    notebookNumber: "Buku Kuarto VI",
    dateLabel: "11 Februari 1913",
    year: 1913,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Bei der Korrektur des Urteils schreibe ich alle Beziehungen auf...",
    indonesianSummary:
      "Saat mengoreksi cetak coba Das Urteil, Kafka menganalisis sendiri jalinan nama tokoh dan huruf-hurufnya: Georg punya jumlah huruf sama dengan Franz, Bendemann seirama dengan Kafka, dan Frieda Brandenfeld menggemakan Felice Bauer.",
    analyticalCommentary:
      "Bukti langka bahwa Kafka secara sadar menanamkan kriptogram biografis dan struktur simetris ke dalam teks-teksnya.",
    relatedWorkTitle: "Das Urteil (1912)",
  },
  {
    id: "dia-12-1913-mei",
    notebookNumber: "Buku Kuarto VI",
    dateLabel: "3 Mei 1913",
    year: 1913,
    location: "Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Die ungeheure Welt, die ich im Kopfe habe.",
    indonesianSummary:
      "Mencatat tekanan batin dari 'dunia raksasa yang ada di dalam kepalanya' dan bagaimana membebaskannya tanpa terkoyak sendiri terasa lebih baik daripada terus menahannya terkubur di dalam diri.",
    analyticalCommentary:
      "Salah satu kalimat paling banyak dikutip dalam kajian psikologi penciptaan sastra modern.",
    relatedWorkTitle: "Der Verschollene (Amerika)",
  },
  {
    id: "dia-13-1913-jul",
    notebookNumber: "Buku Kuarto VI",
    dateLabel: "21 Juli 1913",
    year: 1913,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Aufstellung alles dessen, was für und gegen meine Heirat spricht.",
    indonesianSummary:
      "Menyusun daftar tujuh butir dingin berisi alasan pro dan kontra menikahi Felice Bauer: ia mengaku tak sanggup hidup sendirian tetapi lebih takut lagi kehilangan kesendirian yang dibutuhkan untuk menulis.",
    analyticalCommentary:
      "Gaya penyusunan daftar ala berkas hukum menyingkap bagaimana rasionalitas Kafka berupaya menertibkan ketakutan emosional yang tak terpecahkan.",
    relatedWorkTitle: "Brief an den Vater (1919)",
  },
  {
    id: "dia-14-1913-agt-kierkegaard",
    notebookNumber: "Buku Kuarto VI",
    dateLabel: "21 Agustus 1913",
    year: 1913,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Ich habe heute Kierkegaards Buch des Richters bekommen.",
    indonesianSummary:
      "Menerima buku pilihan catatan harian Søren Kierkegaard dan terkejut melihat kesamaan nasib mereka: Kierkegaard pun memutus pertunangan demi kesetiaan pada panggilan rohani, walau berbeda kelas iman.",
    analyticalCommentary:
      "Mengawali dialog intelektual panjang dengan Kierkegaard yang berlangsung hingga musim dingin Zürau 1918.",
    relatedWorkTitle: "Dialog dengan Søren Kierkegaard",
  },
  {
    id: "dia-15-1914-mei",
    notebookNumber: "Buku Kuarto VII",
    dateLabel: "27 Mei 1914",
    year: 1914,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Mit gebundenen Händen nach Berlin zur Verlobung.",
    indonesianSummary:
      "Menjelang keberangkatan ke pesta pertunangan resmi pertama dengan Felice di Berlin, ia merasa melangkah dengan tangan terikat dan tidak menemukan kegembiraan sebagaimana lazimnya calon pengantin.",
    analyticalCommentary:
      "Menjelaskan mengapa pertunangan 1 Juni 1914 segera runtuh hanya enam minggu kemudian.",
    relatedWorkTitle: "Der Process (1914)",
  },
  {
    id: "dia-16-1914-jul-hotel",
    notebookNumber: "Buku Kuarto VIII",
    dateLabel: "23 Juli 1914",
    year: 1914,
    location: "Travemünde / Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Der Gerichtshof im Hotel.",
    indonesianSummary:
      "Menuliskan kembali kronologi pertemuan pemutusan pertunangan di Hotel Askanischer Hof Berlin tanggal 12 Juli 1914 dengan menyebutnya 'Pengadilan di Hotel', tempat surat-suratnya dibacakan bagai bukti dakwaan sementara ia duduk membisu.",
    analyticalCommentary:
      "Jembatan langsung dari trauma biografis menuju adegan penangkapan dan interogasi Josef K. dalam Der Process yang mulai ditulis beberapa hari kemudian.",
    relatedWorkTitle: "Der Process (Bab I dan II)",
  },
  {
    id: "dia-17-1914-agt-perang",
    notebookNumber: "Buku Kuarto VIII",
    dateLabel: "2 Agustus 1914",
    year: 1914,
    location: "Praha",
    theme: "sejarah-dan-perang",
    germanIncipit: "Deutschland hat Rußland den Krieg erklärt. Nachmittag Schwimmschule.",
    indonesianSummary:
      "Jerman menyatakan perang terhadap Rusia. Sore harinya les berenang.",
    analyticalCommentary:
      "Baris buku harian paling terkenal abad ke-20. Bukan tanda acuh tak acuh, melainkan potret jujur tentang jurang antara peristiwa sejarah raksasa dan kelanjutan rutin tubuh individu yang kecil.",
    relatedWorkTitle: "In der Strafkolonie (Oktober 1914)",
  },
  {
    id: "dia-18-1914-agt-sastra",
    notebookNumber: "Buku Kuarto VIII",
    dateLabel: "6 Agustus 1914",
    year: 1914,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Der Sinn für die Darstellung meines traumhaften innern Lebens...",
    indonesianSummary:
      "Menyadari bahwa bakatnya melukiskan kehidupan batinnya yang menyerupai mimpi telah menggeser segala hal lain ke pinggiran, hingga segalanya di luar sastra terasa layu dan menjemukan.",
    analyticalCommentary:
      "Pernyataan estetika utama dari periode Der Process mengenai sifat 'traumhaft' (seperti mimpi namun setajam realitas) pada prosanya.",
    relatedWorkTitle: "Der Process (1914 sampai 1915)",
  },
  {
    id: "dia-19-1914-okt-cuti",
    notebookNumber: "Buku Kuarto VIII",
    dateLabel: "15 Oktober 1914",
    year: 1914,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Zwei Wochen Urlaub, gute Arbeit an der Strafkolonie.",
    indonesianSummary:
      "Mengambil cuti dua pekan dari kantor asuransi untuk menuntaskan Der Process, namun di tengah jalan justru menulis tuntas kisah mengerikan In der Strafkolonie.",
    analyticalCommentary:
      "Menunjukkan bagaimana suasana mobilisasi Perang Dunia I dan ketegangan hukum meresap ke citra aparat penyiksa dalam In der Strafkolonie.",
    relatedWorkTitle: "In der Strafkolonie (1914)",
  },
  {
    id: "dia-20-1914-des-gerbang",
    notebookNumber: "Buku Kuarto IX",
    dateLabel: "13 Desember 1914",
    year: 1914,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Statt weiterzuarbeiten, die Legende vom Türhüter vollendet.",
    indonesianSummary:
      "Mencatat kepuasan langka setelah merampungkan parabel Penjaga Gerbang (Vor dem Gesetz) di dalam rangkaian naskah Der Process, merasa bahwa potongan pendek itu berdiri utuh dan bercahaya.",
    analyticalCommentary:
      "Salah satu dari amat sedikit kali Kafka mengakui di buku hariannya bahwa sebuah tulisannya benar-benar berhasil secara artistik.",
    relatedWorkTitle: "Vor dem Gesetz (1915)",
  },
  {
    id: "dia-21-1915-jan",
    notebookNumber: "Buku Kuarto IX",
    dateLabel: "20 Januari 1915",
    year: 1915,
    location: "Bilekgasse 10, Praha",
    theme: "seni-menulis",
    germanIncipit: "Ende des Schreibens am Process, neue Stille im eigenen Zimmer.",
    indonesianSummary:
      "Pengerjaan Der Process tersendat dan akhirnya ditinggalkan belum rampung, tepat ketika ia mulai menyewa kamar sendiri di luar rumah orang tua dan menghadapi kesepian perang.",
    analyticalCommentary:
      "Menjelaskan mengapa beberapa bab tengah Der Process tetap berupa fragmen yang tak sempat disambungkan oleh Kafka.",
    relatedWorkTitle: "Der Process & Blumfeld",
  },
  {
    id: "dia-22-1915-mar",
    notebookNumber: "Buku Kuarto IX",
    dateLabel: "11 Maret 1915",
    year: 1915,
    location: "Dlouhá 16, Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Kopfschmerzen und Schlaflosigkeit durch den Lärm im Haus.",
    indonesianSummary:
      "Mengeluhkan sakit kepala berkepanjangan dan kebisingan tetangga di gedung sewa Kota Tua yang mematahkan konsentrasinya malam demi malam.",
    analyticalCommentary:
      "Sensitivitas akustik Kafka bukan sekadar keluhan pribadi, melainkan cikal bakal cerita suara desis yang mengganggu ketenangan dalam Der Bau.",
    relatedWorkTitle: "Der Bau (1923 sampai 1924)",
  },
  {
    id: "dia-23-1915-sep",
    notebookNumber: "Buku Kuarto X",
    dateLabel: "30 September 1915",
    year: 1915,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Roßmann und K., der Schuldlose und der Schuldige...",
    indonesianSummary:
      "Membandingkan dua tokoh utamanya sendiri: Karl Rossmann (yang tak bersalah) dan Josef K. (yang dituduh bersalah); keduanya sama-sama dihukum tanpa pembedaan adil di akhir cerita, hanya cara kematiannya yang berbeda.",
    analyticalCommentary:
      "Catatan otokritik luar biasa penting karena menyingkap kesatuan tema hukum di balik perbedaan gaya antara Amerika dan Der Process.",
    relatedWorkTitle: "Der Verschollene & Der Process",
  },
  {
    id: "dia-24-1916-jul",
    notebookNumber: "Buku Kuarto X",
    dateLabel: "6 Juli 1916",
    year: 1916,
    location: "Marienbad",
    theme: "cinta-dan-krisis",
    germanIncipit: "Nimm mich, wie ich bin, ein Geflecht aus Schwäche und Ernst.",
    indonesianSummary:
      "Mencatat hari-hari langka penuh keakraban bersama Felice Bauer di Marienbad sambil menyadari betapa sulitnya menyatukan kehangatan cinta dengan wataknya yang penuh kecemasan.",
    analyticalCommentary:
      "Menandai titik paling hangat dalam seluruh sejarah hubungan lima tahun antara Franz dan Felice.",
    relatedWorkTitle: "Briefe an Felice",
  },
  {
    id: "dia-25-1917-agt",
    notebookNumber: "Buku Kuarto X",
    dateLabel: "10 Agustus 1917",
    year: 1917,
    location: "Istana Schönborn, Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Blutsturz in der Nacht, seltsame Ruhe danach.",
    indonesianSummary:
      "Mengalami pendarahan paru-paru hebat menjelang subuh di kamar sewa dingin Istana Schönborn; alih-alih panik semata, ia mencatat ketenangan ganjil seolah sebuah keputusan besar telah dijatuhkan oleh tubuhnya sendiri.",
    analyticalCommentary:
      "Peristiwa medis penentu yang mengubah tujuh tahun terakhir hidupnya menjadi perjalanan antara desa, sanatorium, dan ketajaman filosofis baru.",
    relatedWorkTitle: "109 Aforisme Zürau (1917 sampai 1918)",
  },
  {
    id: "dia-26-1917-sep",
    notebookNumber: "Buku Kuarto X",
    dateLabel: "15 September 1917",
    year: 1917,
    location: "Zürau (Siřem)",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Du hast die Möglichkeit eines neuen Anfangs, wirf sie nicht weg.",
    indonesianSummary:
      "Baru tiba di desa sunyi Zürau bersama adiknya Ottla, ia mengingatkan dirinya sendiri bahwa cuti sakit ini adalah peluang langka untuk memulai cara hidup dan berpikir yang baru.",
    analyticalCommentary:
      "Keheningan desa Zürau segera melahirkan 109 Aforisme Zürau serta penulisan ulang mitos Prometheus dan Para Sirene.",
    relatedWorkTitle: "Aforisme Zürau & Prometheus",
  },
  {
    id: "dia-27-1917-okt",
    notebookNumber: "Buku Kuarto X",
    dateLabel: "19 Oktober 1917",
    year: 1917,
    location: "Zürau",
    theme: "seni-menulis",
    germanIncipit: "Zeitweilige Befriedigung kann ich noch von Arbeiten wie Landarzt haben...",
    indonesianSummary:
      "Menulis bahwa kepuasan sementara masih mungkin ia peroleh dari karya seperti Ein Landarzt, tetapi kebahagiaan sejati baru tercapai apabila ia mampu mengangkat dunia ke dalam yang murni, yang benar, dan yang tak berubah.",
    analyticalCommentary:
      "Manifesto fase akhir Kafka: sastra tidak lagi sekadar pelampiasan luka personal, melainkan upaya etis mencari kejernihan universal.",
    relatedWorkTitle: "Ein Landarzt (1919)",
  },
  {
    id: "dia-28-1919-jul",
    notebookNumber: "Buku Kuarto XI",
    dateLabel: "Juli 1919",
    year: 1919,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Die Wohnung in der Vorstadt ging verloren, der Vater spottet.",
    indonesianSummary:
      "Kegagalan mendapatkan apartemen sewa yang telah dijanjikan menunda lalu menghancurkan rencana pernikahannya dengan Julie Wohryzek, diperparah oleh cemoohan keras ayahnya.",
    analyticalCommentary:
      "Ketegangan ini langsung memicu penulisan Brief an den Vater empat bulan kemudian di Schelesen.",
    relatedWorkTitle: "Brief an den Vater (November 1919)",
  },
  {
    id: "dia-29-1920-jan",
    notebookNumber: "Buku Kuarto XI",
    dateLabel: "Januari sampai Februari 1920",
    year: 1920,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Er: Aufzeichnungen aus dem Jahre 1920.",
    indonesianSummary:
      "Menulis rangkaian fragmen terkenal dengan kata ganti orang ketiga 'Er' (Ia), termasuk citra orang yang terperangkap antara dua lawan: masa lalu yang mendorong dari belakang dan masa depan yang menghadang dari depan.",
    analyticalCommentary:
      "Fragmen 'Er' tentang benturan masa lalu dan masa depan ini kelak menjadi fondasi kata pengantar buku Between Past and Future karya Hannah Arendt.",
    relatedWorkTitle: "Dialog dengan Hannah Arendt",
  },
  {
    id: "dia-30-1921-okt",
    notebookNumber: "Buku Kuarto XI",
    dateLabel: "15 Oktober 1921",
    year: 1921,
    location: "Praha",
    theme: "cinta-dan-krisis",
    germanIncipit: "Alle Tagebücher an Milena übergeben.",
    indonesianSummary:
      "Menyerahkan seluruh tumpukan buku harian kuartonya kepada Milena Jesenská agar Milena melihat dirinya secara utuh tanpa rahasia, sebuah tindakan kepercayaan ekstrem yang belum pernah diberikannya kepada siapa pun.",
    analyticalCommentary:
      "Menandai kedalaman ikatan batin dengan Milena bahkan sesudah hubungan cinta romantis mereka mereda.",
    relatedWorkTitle: "Briefe an Milena",
  },
  {
    id: "dia-31-1922-jan-krisis",
    notebookNumber: "Buku Kuarto XII",
    dateLabel: "16 Januari 1922",
    year: 1922,
    location: "Praha",
    theme: "mimpi-dan-tubuh",
    germanIncipit: "Diese letzte Woche war wie ein Zusammenbruch.",
    indonesianSummary:
      "Menggambarkan pekan krisis saraf hebat di awal 1922: dua jam dinding di dalam dan di luar dirinya bergerak dengan kecepatan berbeda, jam batin melesat liar dan iblis sementara jam dunia luar berjalan tersendat.",
    analyticalCommentary:
      "Salah satu deskripsi fenomenologis paling tajam dalam sastra dunia mengenai perpecahan waktu batin dan waktu sosial; sepuluh hari kemudian ia mulai menulis Das Schloss.",
    relatedWorkTitle: "Das Schloss (1922)",
  },
  {
    id: "dia-32-1922-jan-penulisan",
    notebookNumber: "Buku Kuarto XII",
    dateLabel: "27 Januari 1922",
    year: 1922,
    location: "Spindlermühle",
    theme: "seni-menulis",
    germanIncipit: "Die Schreibweise ist ein Angriff auf die Grenze.",
    indonesianSummary:
      "Merenungkan sastra sebagai 'serangan terhadap batas akhir duniawi' yang apabila tidak terhenti bisa saja berkembang menjadi semacam ajaran rahasia baru bagi manusia modern.",
    analyticalCommentary:
      "Memperlihatkan kesadaran Kafka akan dimensi metafisik sekaligus risiko spiritual dari penulisan Das Schloss yang baru dimulainya malam itu.",
    relatedWorkTitle: "Das Schloss (Bab I)",
  },
  {
    id: "dia-33-1922-feb",
    notebookNumber: "Buku Kuarto XII",
    dateLabel: "10 Februari 1922",
    year: 1922,
    location: "Spindlermühle",
    theme: "sejarah-dan-perang",
    germanIncipit: "Im Schnee allein, fremd unter den Hotelgästen.",
    indonesianSummary:
      "Catatan dari desa bersalju Spindlermühle tempat papan nama hotel keliru menuliskan namanya sebagai 'Josef Kafka', yang langsung membangkitkan gema tokoh Josef K. dan suasana asing desa di kaki Kastil.",
    analyticalCommentary:
      "Kejadian kecil salah tulis nama di papan tamu hotel itu menjadi benih nyata atmosfer alienasi dalam bab-bab awal Das Schloss.",
    relatedWorkTitle: "Das Schloss (1922)",
  },
  {
    id: "dia-34-1923-jun-akhir",
    notebookNumber: "Buku Kuarto XII",
    dateLabel: "12 Juni 1923",
    year: 1923,
    location: "Praha",
    theme: "seni-menulis",
    germanIncipit: "Immer ängstlicher im Niederschreiben. Es ist begreiflich. Jedes Wort, gewendet in der Hand der Geister...",
    indonesianSummary:
      "Entri penutup seluruh buku harian Kafka: ia mengaku semakin gentar menuliskan kata-kata, sebab setiap kata yang diputar di tangan roh-roh berubah menjadi tombak yang berbalik mengarah pada pembicaranya sendiri.",
    analyticalCommentary:
      "Sebulan sesudah kalimat penutup buku harian ini, Kafka berangkat ke Laut Baltik, bertemu Dora Diamant, dan memasuki enam bulan terakhir hidupnya di Berlin tanpa lagi menulis buku harian.",
    relatedWorkTitle: "Der Bau & Josefine, die Sängerin",
  },
];
