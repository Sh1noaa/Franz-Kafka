import type { ZurauAphorism } from "@/types/archive";

/**
 * Die Zürauer Aphorismen, bagian 1 (nomor 1 sampai 55).
 *
 * Teks Jerman mengikuti susunan yang disalin Kafka sendiri pada lembar-lembar
 * bernomor di Zürau (Siřem), musim gugur 1917 sampai musim semi 1918, dan yang
 * kemudian diterbitkan Max Brod (1931) dengan judul
 * "Betrachtungen über Sünde, Leid, Hoffnung und den wahren Weg".
 *
 * Catatan kejujuran filologis:
 * - Penomoran ganda (misalnya "11/12") berasal dari naskah Kafka sendiri.
 * - Bila teks panjang hanya dikutip sebagian, bagian yang dihilangkan ditandai "[...]".
 * - Bila penempatan nomor tidak dapat dipastikan oleh penyusun arsip, hal itu
 *   dinyatakan secara terbuka di dalam `crossReference`.
 */
export const ZURAU_APHORISMS_PART_1: ZurauAphorism[] = [
  {
    number: "1",
    numericOrder: 1,
    theme: "jalan-dan-tujuan",
    germanText:
      "Der wahre Weg geht über ein Seil, das nicht in der Höhe gespannt ist, sondern knapp über dem Boden. Es scheint mehr bestimmt, stolpern zu machen, als begangen zu werden.",
    indonesianText:
      "Jalan yang sejati melintasi seutas tali yang tidak terbentang di ketinggian, melainkan hanya sedikit di atas tanah. Tali itu tampaknya lebih dimaksudkan untuk membuat orang tersandung daripada untuk dilalui.",
    commentary:
      "Aforisme pembuka ini membalik citra klasik pemain akrobat yang berjalan di udara: bahaya jalan sejati bukan jatuh dari ketinggian, melainkan tersandung pada sesuatu yang nyaris tak terlihat. Kafka memindahkan drama spiritual dari wilayah heroik ke wilayah sehari-hari yang rendah dan memalukan. Tali yang hampir menyentuh tanah tidak menjanjikan kemuliaan, hanya kecanggungan. Dengan demikian, seluruh rangkaian Zürau dibuka dengan pengakuan bahwa jalan kebenaran justru tersembunyi dalam kerendahan yang mudah diabaikan.",
    crossReference:
      "Bandingkan dengan aforisme 26 tentang banyaknya persembunyian dan satu penyelamatan; juga cerita Erstes Leid (1922) tentang seorang akrobat trapeze.",
  },
  {
    number: "2",
    numericOrder: 2,
    theme: "kesabaran-dan-dosa",
    germanText:
      "Alle menschlichen Fehler sind Ungeduld, ein vorzeitiges Abbrechen des Methodischen, ein scheinbares Einpfählen der scheinbaren Sache.",
    indonesianText:
      "Semua kesalahan manusia adalah ketidaksabaran, suatu pemutusan dini atas yang metodis, suatu pemagaran semu atas perkara yang semu.",
    commentary:
      "Kafka mereduksi seluruh keragaman kesalahan manusia menjadi satu akar: ketidaksabaran. Kesalahan bukan soal niat jahat, melainkan soal waktu, yakni berhenti terlalu cepat sebelum suatu proses mencapai kematangannya. Gambaran pemagaran semu menunjukkan bagaimana manusia tergesa-gesa mengamankan sesuatu yang belum benar-benar ia pahami. Aforisme ini menjadi landasan bagi aforisme 3, tempat ketidaksabaran diangkat menjadi dosa pokok.",
    crossReference:
      "Berlanjut langsung dalam aforisme 3; bandingkan dengan sikap K. yang tergesa-gesa dalam Das Schloss (ditulis 1922).",
  },
  {
    number: "3",
    numericOrder: 3,
    theme: "kesabaran-dan-dosa",
    germanText:
      "Es gibt zwei menschliche Hauptsünden, aus welchen sich alle andern ableiten: Ungeduld und Lässigkeit. Wegen der Ungeduld sind sie aus dem Paradiese vertrieben worden, wegen der Lässigkeit kehren sie nicht zurück. Vielleicht aber gibt es nur eine Hauptsünde: die Ungeduld. Wegen der Ungeduld sind sie vertrieben worden, wegen der Ungeduld kehren sie nicht zurück.",
    indonesianText:
      "Ada dua dosa pokok manusia, yang darinya semua dosa lain diturunkan: ketidaksabaran dan kelalaian. Karena ketidaksabaran mereka diusir dari Firdaus, karena kelalaian mereka tidak kembali. Tetapi barangkali hanya ada satu dosa pokok: ketidaksabaran. Karena ketidaksabaran mereka diusir, karena ketidaksabaran mereka tidak kembali.",
    commentary:
      "Struktur aforisme ini memperlihatkan cara berpikir Kafka secara langsung: sebuah tesis dirumuskan, lalu dikoreksi dalam kalimat yang sama. Dua dosa pokok dilebur menjadi satu, seakan pikiran itu sendiri tidak sabar menunggu rumusan akhirnya. Kisah Firdaus dipakai bukan sebagai dogma teologis, tetapi sebagai model psikologis tentang kegagalan menanti. Pengusiran dan ketidakmampuan kembali ternyata berasal dari sumber yang sama, sehingga keselamatan dan kejatuhan sama-sama soal hubungan manusia dengan waktu.",
    crossReference:
      "Bandingkan dengan aforisme 64/65 dan 74 tentang Firdaus; juga parabel Vor dem Gesetz (1914), tempat penantian menjadi tema utama.",
  },
  {
    number: "4",
    numericOrder: 4,
    theme: "waktu-dan-keabadian",
    germanText:
      "Viele Schatten der Abgeschiedenen beschäftigen sich nur damit, die Fluten des Totenflusses zu belecken, weil er von uns herkommt und noch den salzigen Geschmack unserer Meere hat. Vor Ekel sträubt sich dann der Fluß, nimmt eine rückläufige Strömung und schwemmt die Toten ins Leben zurück. Sie aber sind glücklich, singen Danklieder und streicheln den Empörten.",
    indonesianText:
      "Banyak bayang-bayang orang yang telah pergi hanya sibuk menjilati arus sungai kematian, karena sungai itu berasal dari kita dan masih menyimpan rasa asin lautan kita. Karena jijik, sungai itu lalu meronta, mengambil arus berbalik dan menghanyutkan orang-orang mati kembali ke kehidupan. Namun mereka berbahagia, menyanyikan lagu syukur dan membelai sungai yang murka itu.",
    commentary:
      "Kafka memakai citra mitologis sungai orang mati (seperti Styx atau Lethe) lalu memberinya sentuhan grotesk: para arwah merindukan rasa asin kehidupan. Kematian tidak digambarkan sebagai pembebasan, melainkan sebagai keadaan yang tetap terikat pada dunia. Ironinya tajam: sungai yang jijik justru memberikan apa yang didambakan para arwah. Aforisme ini memperlihatkan humor gelap Kafka, yang sering tersembunyi di balik nada religius rangkaian Zürau.",
    crossReference:
      "Bandingkan dengan cerita Der Jäger Gracchus (1917), tentang seorang pemburu yang tidak dapat benar-benar mati dan terus berlayar di antara dua dunia.",
  },
  {
    number: "5",
    numericOrder: 5,
    theme: "jalan-dan-tujuan",
    germanText:
      "Von einem gewissen Punkt an gibt es keine Rückkehr mehr. Dieser Punkt ist zu erreichen.",
    indonesianText:
      "Sejak titik tertentu tidak ada lagi jalan kembali. Titik itulah yang harus dicapai.",
    commentary:
      "Dua kalimat pendek ini membalik makna ungkapan sehari-hari tentang titik tanpa kembali. Biasanya titik itu ditakuti, tetapi Kafka menjadikannya tujuan yang harus diraih. Tidak bisa kembali berarti akhirnya terbebas dari keraguan dan kebimbangan yang terus menarik ke belakang. Aforisme ini sering dibaca dalam konteks keputusan Kafka di Zürau untuk memutuskan pertunangan dengan Felice Bauer dan memusatkan diri pada pertanyaan-pertanyaan terakhir.",
    crossReference:
      "Bandingkan dengan aforisme 6 tentang saat yang menentukan; juga surat kepada Felice Bauer, akhir September 1917, yang mengakhiri pertunangan kedua.",
  },
  {
    number: "6",
    numericOrder: 6,
    theme: "waktu-dan-keabadian",
    germanText:
      "Der entscheidende Augenblick der menschlichen Entwicklung ist immerwährend. Darum sind die revolutionären geistigen Bewegungen, welche alles Frühere für nichtig erklären, im Recht, denn es ist noch nichts geschehen.",
    indonesianText:
      "Saat yang menentukan dalam perkembangan manusia bersifat abadi. Karena itu gerakan-gerakan rohani revolusioner, yang menyatakan segala yang terdahulu tidak berarti, benar adanya, sebab belum ada sesuatu pun yang terjadi.",
    commentary:
      "Kafka menolak gagasan sejarah sebagai akumulasi kemajuan. Saat yang menentukan tidak terletak di masa lalu atau masa depan, melainkan hadir terus-menerus. Dari sudut pandang ini, para revolusioner rohani benar bukan karena masa lalu buruk, melainkan karena sesungguhnya belum terjadi apa pun yang menentukan. Gagasan ini berkaitan erat dengan aforisme 64/65, tempat pengusiran dari Firdaus dipahami sebagai peristiwa yang abadi.",
    crossReference:
      "Bandingkan dengan aforisme 40 tentang Pengadilan Terakhir sebagai pengadilan darurat, serta aforisme 48 tentang iman pada kemajuan.",
  },
  {
    number: "7",
    numericOrder: 7,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Eines der wirksamsten Verführungsmittel des Bösen ist die Aufforderung zum Kampf. Sie ist wie der Kampf mit Frauen, der im Bett endet.",
    indonesianText:
      "Salah satu sarana godaan paling ampuh dari yang jahat adalah ajakan untuk bertarung. Ajakan itu seperti pertarungan dengan perempuan, yang berakhir di ranjang.",
    commentary:
      "Aforisme ini mengemukakan paradoks moral yang khas Kafka: melawan kejahatan secara langsung dapat menjadi cara untuk tunduk kepadanya. Siapa yang menerima ajakan bertarung sudah masuk ke wilayah dan aturan main lawannya. Perbandingan dengan pertarungan erotis memperlihatkan ketegangan Kafka sendiri terhadap seksualitas, yang dalam buku harian sering ia gambarkan sebagai ancaman bagi kesendirian dan menulis. Gagasan yang sama dikembangkan dalam aforisme 52, tempat Kafka menganjurkan untuk menjadi pendamping dunia dalam perkelahian melawan diri sendiri.",
    crossReference:
      "Bandingkan dengan aforisme 52 dan 105; juga catatan buku harian 14 Agustus 1913 tentang persetubuhan sebagai hukuman atas kebahagiaan bersama.",
  },
  {
    number: "8",
    numericOrder: 8,
    theme: "kesabaran-dan-dosa",
    germanText:
      "Eine stinkende Hündin, reichliche Kindergebärerin, stellenweise schon faulend, die aber in meiner Kindheit mir alles war, die in Treue unaufhörlich mir folgt, die ich zu schlagen mich nicht überwinden kann [...]",
    indonesianText:
      "Seekor anjing betina yang busuk baunya, yang telah melahirkan banyak anak, sebagian tubuhnya sudah mulai membusuk, namun pada masa kecilku ia adalah segalanya bagiku, yang dengan setia terus mengikutiku, yang tak sanggup kupukul [...]",
    commentary:
      "Teks ini termasuk salah satu yang paling mengganggu dalam rangkaian Zürau dan di sini hanya dikutip sebagian. Anjing betina yang membusuk tetapi setia sering ditafsirkan sebagai gambaran tubuh, masa lalu, atau keterikatan yang tak bisa dilepaskan. Kekuatan teks ini terletak pada ambivalensi: si aku tidak sanggup memukul makhluk yang menjijikkan itu karena makhluk itu pernah menjadi segalanya baginya. Penyakit paru-paru Kafka yang baru didiagnosis pada Agustus 1917 memberi latar biografis yang suram bagi citra pembusukan ini.",
    crossReference:
      "Penempatan pada nomor 8 mengikuti susunan yang lazim, tetapi perlu diverifikasi terhadap edisi kritis (Nachgelassene Schriften und Fragmente II, S. Fischer). Bandingkan dengan surat kepada Max Brod, September 1917, tentang otak dan paru-paru.",
  },
  {
    number: "9",
    numericOrder: 9,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "A. ist sehr hochmütig, er glaubt im Guten weit vorgeschritten zu sein, da er, offenbar als ein immer verlockenderer Gegenstand, immer mehr Versuchungen aus ihm bisher ganz unbekannten Richtungen sich ausgesetzt fühlt. Die richtige Erklärung ist aber die, daß ein großer Teufel in ihm Platz genommen hat und die Unzahl der kleineren herbeikommt, um dem Großen zu dienen.",
    indonesianText:
      "A. sangat angkuh; ia mengira telah maju jauh dalam kebaikan, karena ia, rupanya sebagai sasaran yang makin memikat, merasa dirinya makin banyak diterpa godaan dari arah-arah yang sebelumnya sama sekali tak ia kenal. Namun penjelasan yang benar adalah bahwa seorang setan besar telah bertakhta di dalam dirinya, dan kawanan setan kecil yang tak terhitung datang untuk melayani yang besar itu.",
    commentary:
      "Kafka menyingkap tipu daya kesombongan rohani: makin banyak godaan dianggap sebagai tanda kemajuan moral. Tokoh A., yang muncul beberapa kali dalam catatan Zürau, adalah sosok tanpa wajah yang memungkinkan Kafka mengamati dirinya dari jarak. Penjelasan yang benar bersifat ironis dan hampir lucu, seperti diagnosis seorang dokter yang dingin. Aforisme ini memperlihatkan bahwa penilaian diri yang paling meyakinkan pun bisa merupakan karya dari kekuatan yang hendak dilawan.",
    crossReference:
      "Tokoh A. muncul kembali dalam aforisme 107 tentang meja biliar. Rumusan teks mengikuti terbitan Max Brod; detail kata dapat sedikit berbeda dalam edisi kritis.",
  },
  {
    number: "10",
    numericOrder: 10,
    theme: "jalan-dan-tujuan",
    germanText:
      "Es wäre denkbar, daß Alexander der Große trotz den kriegerischen Erfolgen seiner Jugend, trotz dem ausgezeichneten Heer, das er ausgebildet hatte, trotz den auf Veränderung der Welt gerichteten Kräften, die er in sich fühlte, am Hellespont stehen geblieben und ihn nie überschritten hätte, und zwar nicht aus Furcht, nicht aus Unentschlossenheit, nicht aus Willensschwäche, sondern aus Erdenschwere.",
    indonesianText:
      "Dapat dibayangkan bahwa Aleksander Agung, meskipun telah meraih kemenangan perang di masa mudanya, meskipun memiliki pasukan unggul yang ia latih sendiri, meskipun merasakan dalam dirinya kekuatan yang terarah untuk mengubah dunia, berhenti di tepi Hellespont dan tidak pernah menyeberanginya, dan itu bukan karena takut, bukan karena ragu, bukan karena lemah kehendak, melainkan karena beratnya bumi.",
    commentary:
      "Teks dari masa Zürau ini membayangkan sejarah dunia yang tidak terjadi karena satu kata kunci: Erdenschwere, beratnya bumi. Kafka dengan teliti menyingkirkan semua penjelasan psikologis biasa (takut, ragu, lemah kehendak) untuk menunjuk sesuatu yang lebih mendasar dan tak bernama. Kelumpuhan di sini bukan kegagalan karakter, melainkan semacam gravitasi eksistensial. Banyak penafsir melihat di dalamnya cermin dari ketidakmampuan Kafka sendiri untuk menyeberang ke dalam perkawinan dan kehidupan borjuis.",
    crossReference:
      "Catatan penyusun arsip: teks ini otentik dari buku catatan oktavo masa Zürau, tetapi penempatannya pada nomor 10 belum dapat dipastikan dan perlu diverifikasi. Bandingkan dengan Der neue Advokat (1917), tentang kuda perang Aleksander, Bucephalus, yang menjadi pengacara.",
  },
  {
    number: "11/12",
    numericOrder: 11,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Verschiedenheit der Anschauungen, die man etwa von einem Apfel haben kann: die Anschauung des kleinen Jungen, der den Hals strecken muß, um noch knapp den Apfel auf der Tischplatte zu sehn, und die Anschauung des Hausherrn, der den Apfel nimmt und frei dem Tischgenossen reicht.",
    indonesianText:
      "Perbedaan pandangan yang dapat dimiliki orang tentang, misalnya, sebuah apel: pandangan anak kecil yang harus menjulurkan lehernya untuk sekadar dapat melihat apel di atas permukaan meja, dan pandangan tuan rumah yang mengambil apel itu dan dengan leluasa menyerahkannya kepada teman semeja.",
    commentary:
      "Penomoran ganda 11/12 berasal dari Kafka sendiri, sebuah jejak kecil dari proses penyusunan yang belum rampung. Isinya adalah pelajaran tentang perspektif: benda yang sama tampak berbeda bagi yang kecil dan yang berkuasa. Anak kecil yang menjulurkan leher mengingatkan pada posisi Kafka di hadapan ayahnya, sebagaimana kelak diuraikan dalam Brief an den Vater (1919). Pengetahuan di sini tidak netral, melainkan ditentukan oleh tinggi badan, kekuasaan, dan kepemilikan.",
    crossReference:
      "Bandingkan dengan Brief an den Vater (November 1919), terutama adegan di meja makan; juga aforisme 57 tentang bahasa dan kepemilikan.",
  },
  {
    number: "13",
    numericOrder: 13,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Ein erstes Zeichen beginnender Erkenntnis ist der Wunsch zu sterben. Dieses Leben scheint unerträglich, ein anderes unerreichbar. Man schämt sich nicht mehr, sterben zu wollen; man bittet, aus der alten Zelle, die man haßt, in eine neue gebracht zu werden, die man erst hassen lernen wird. Ein Rest von Glauben wirkt dabei mit, während des Transportes werde zufällig der Herr durch den Gang kommen, den Gefangenen ansehen und sagen: „Diesen sollt ihr nicht wieder einsperren. Er kommt zu mir.“",
    indonesianText:
      "Tanda pertama dari pengetahuan yang mulai tumbuh adalah keinginan untuk mati. Hidup ini tampak tak tertanggungkan, hidup yang lain tak terjangkau. Orang tidak lagi malu ingin mati; ia memohon agar dipindahkan dari sel lama yang ia benci ke sel baru yang baru akan ia pelajari untuk dibenci. Sisa iman ikut berperan di sini: siapa tahu selama pemindahan itu Sang Tuan kebetulan melintas di lorong, memandang si tahanan dan berkata: „Orang ini jangan kalian kurung lagi. Ia datang kepada-Ku.“",
    commentary:
      "Aforisme ini termasuk yang paling sering dikutip, karena merangkum kerinduan akan kematian tanpa romantisasi. Keinginan mati tidak dipuji sebagai heroisme, melainkan dilihat sebagai permohonan pindah sel, sebuah pergantian penjara yang ironis. Namun di bagian akhir muncul secercah harapan yang sangat rapuh: pertemuan kebetulan dengan Sang Tuan. Kata zufällig (kebetulan) penting, karena keselamatan tidak bisa direncanakan, hanya bisa terjadi di tengah jalan.",
    crossReference:
      "Bandingkan dengan Der Process (ditulis 1914 sampai 1915), terutama citra penangkapan dan lorong-lorong pengadilan; juga aforisme 50 tentang yang tak terhancurkan.",
  },
  {
    number: "14",
    numericOrder: 14,
    theme: "jalan-dan-tujuan",
    germanText:
      "Gingest du über eine Ebene, hättest den guten Willen zu gehen und machtest doch Rückschritte, dann wäre es eine verzweifelte Sache; da du aber einen steilen Abhang hinaufkletterst, so steil etwa, wie du selbst von unten gesehen bist, können die Rückschritte auch nur durch die Bodenbeschaffenheit verursacht sein, und du mußt nicht verzweifeln.",
    indonesianText:
      "Seandainya engkau berjalan di dataran, memiliki niat baik untuk melangkah namun tetap mundur, maka itu akan menjadi perkara yang memilukan; tetapi karena engkau sedang mendaki lereng yang terjal, kira-kira seterjal dirimu sendiri bila dilihat dari bawah, kemunduran itu bisa saja hanya disebabkan oleh keadaan tanah, dan engkau tidak perlu putus asa.",
    commentary:
      "Di tengah rangkaian yang keras, aforisme ini memberikan penghiburan yang langka. Kemunduran tidak selalu berarti kegagalan moral, melainkan bisa merupakan akibat dari medan yang curam. Ungkapan sesteril dirimu sendiri bila dilihat dari bawah menyarankan bahwa yang didaki sesungguhnya adalah diri sendiri. Nada pastoral ini menunjukkan bahwa Kafka di Zürau tidak hanya merumuskan keputusasaan, tetapi juga mencari cara untuk bertahan.",
    crossReference:
      "Bandingkan dengan aforisme 1 tentang tali yang membuat tersandung, dan aforisme 38 tentang menuruni jalan keabadian.",
  },
  {
    number: "15",
    numericOrder: 15,
    theme: "waktu-dan-keabadian",
    germanText:
      "Wie ein Weg im Herbst: Kaum ist er reingekehrt, bedeckt er sich wieder mit den trockenen Blättern.",
    indonesianText:
      "Seperti jalan di musim gugur: baru saja disapu bersih, ia kembali tertutup daun-daun kering.",
    commentary:
      "Aforisme ini lahir di musim gugur 1917, ketika Kafka tinggal di desa Zürau bersama adiknya Ottla. Citra jalan yang terus ditutupi daun menggambarkan kerja batin yang tidak pernah selesai: pembersihan diri harus diulang tanpa akhir. Tidak ada subjek yang disebutkan, sehingga pembaca bebas mengisinya dengan jiwa, kesadaran, atau tulisan. Ketenangan citra alam ini kontras dengan kegelisahan teks-teks lain di sekitarnya.",
    crossReference:
      "Bandingkan dengan aforisme 2 tentang ketidaksabaran dan aforisme 94 tentang memeriksa kembali lingkaran diri.",
  },
  {
    number: "16",
    numericOrder: 16,
    theme: "keterasingan-dan-dunia",
    germanText: "Ein Käfig ging einen Vogel suchen.",
    indonesianText: "Sebuah sangkar pergi mencari seekor burung.",
    commentary:
      "Ini adalah aforisme terpendek dan mungkin paling terkenal dalam rangkaian Zürau. Dengan membalik hubungan biasa antara pemburu dan yang diburu, Kafka menunjukkan sistem yang mencari korbannya sendiri. Sangkar tidak menunggu, ia aktif, seperti pengadilan dalam Der Process yang datang menangkap Josef K. tanpa alasan yang jelas. Dalam enam kata, Kafka merangkum logika birokrasi, rasa bersalah, dan keterkurungan yang mendahului setiap kesalahan.",
    crossReference:
      "Bandingkan dengan Der Process, bab Im Dom: „Das Gericht will nichts von dir. Es nimmt dich auf, wenn du kommst, und es entläßt dich, wenn du gehst.“",
  },
  {
    number: "17",
    numericOrder: 17,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "An diesem Ort war ich noch niemals: Anders geht der Atem, blendender als die Sonne strahlt neben ihr ein Stern.",
    indonesianText:
      "Di tempat ini aku belum pernah berada: napas berembus dengan cara lain, lebih menyilaukan daripada matahari, sebuah bintang bersinar di sampingnya.",
    commentary:
      "Aforisme ini terdengar seperti catatan pengalaman mistik yang singkat. Tempat yang baru tidak dilukiskan dengan detail, melainkan dengan perubahan napas dan cahaya. Bintang yang lebih terang dari matahari adalah citra yang mustahil secara fisik, sehingga menandai keluarnya pengalaman dari tatanan alam biasa. Di tengah teks-teks tentang dosa dan kejahatan, kalimat ini mengisyaratkan kemungkinan ekstase yang sesaat.",
    crossReference:
      "Bandingkan dengan aforisme 109 tentang dunia yang menggeliat penuh pesona di hadapan orang yang diam.",
  },
  {
    number: "18",
    numericOrder: 18,
    theme: "jalan-dan-tujuan",
    germanText:
      "Wenn es möglich gewesen wäre, den Turm von Babel zu erbauen, ohne ihn zu erklettern, es wäre erlaubt worden.",
    indonesianText:
      "Seandainya mungkin membangun Menara Babel tanpa memanjatnya, hal itu tentu akan diizinkan.",
    commentary:
      "Kafka membaca ulang kisah Menara Babel: kesalahan bukan pada pembangunan, melainkan pada keinginan untuk naik dan mencapai surga. Proyek manusia boleh ada selama tidak menjadi tangga menuju yang ilahi. Aforisme ini menyentuh tema yang berulang dalam karya Kafka: bangunan yang tidak pernah selesai dan tujuan yang tak terjangkau. Motif Babel muncul kembali dalam beberapa teks pendek kemudian.",
    crossReference:
      "Bandingkan dengan Das Stadtwappen (1920) dan Beim Bau der chinesischen Mauer (1917), yang sama-sama menggarap proyek bangunan raksasa yang tak pernah rampung.",
  },
  {
    number: "19",
    numericOrder: 19,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Laß dir vom Bösen nicht einreden, du könntest vor ihm Geheimnisse haben.",
    indonesianText:
      "Jangan biarkan dirimu dibujuk oleh yang jahat bahwa engkau bisa menyimpan rahasia darinya.",
    commentary:
      "Kejahatan dalam aforisme ini bukan sosok luar, melainkan pengetahuan batin yang mengenal kita sepenuhnya. Ilusi bahwa kita punya ruang rahasia yang aman justru merupakan bisikan dari kejahatan itu sendiri. Kafka memperlihatkan bahwa penipuan diri yang paling halus adalah keyakinan akan kendali. Aforisme ini bersambung dengan aforisme 28 dan 29 tentang penerimaan kejahatan dalam diri.",
    crossReference:
      "Bandingkan dengan aforisme 28 dan 29; juga Der Process, tempat pengadilan tampak mengetahui segala sesuatu tentang Josef K.",
  },
  {
    number: "20",
    numericOrder: 20,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Leoparden brechen in den Tempel ein und saufen die Opferkrüge leer; das wiederholt sich immer wieder; schließlich kann man es vorausberechnen, und es wird ein Teil der Zeremonie.",
    indonesianText:
      "Macan tutul menerobos masuk ke kuil dan menenggak habis isi tempayan-tempayan persembahan; hal itu terulang terus-menerus; akhirnya orang dapat memperhitungkannya sebelumnya, dan hal itu menjadi bagian dari upacara.",
    commentary:
      "Ini adalah salah satu parabel terpendek Kafka tentang cara institusi menyerap gangguan. Yang semula pelanggaran suci akhirnya dimasukkan ke dalam ritual, sehingga kehilangan daya guncangnya. Aforisme ini dapat dibaca sebagai kritik terhadap agama yang terbirokratisasi, tetapi juga sebagai pengamatan tentang kebiasaan dalam kehidupan pribadi. Yang liar menjadi jinak bukan karena ditaklukkan, melainkan karena diperhitungkan.",
    crossReference:
      "Bandingkan dengan Ein Hungerkünstler (1922), tempat macan kumbang muda menggantikan seniman lapar di kandangnya.",
  },
  {
    number: "21",
    numericOrder: 21,
    theme: "jalan-dan-tujuan",
    germanText:
      "So fest wie die Hand den Stein hält. Sie hält ihn aber fest, nur um ihn desto weiter zu verwerfen. Aber auch in jene Weite führt der Weg.",
    indonesianText:
      "Seerat tangan menggenggam batu. Tetapi tangan menggenggamnya erat hanya untuk melemparkannya sejauh mungkin. Namun ke kejauhan itu pun jalan itu menuntun.",
    commentary:
      "Aforisme ini bergerak dalam tiga langkah: genggaman, lemparan, dan jalan menuju kejauhan. Genggaman yang erat ternyata adalah persiapan untuk melepaskan, bukan untuk memiliki. Kalimat terakhir memberi penghiburan bahwa tempat yang paling jauh pun masih berada di jalan. Banyak penafsir membacanya sebagai gambaran hubungan antara Tuhan dan manusia yang terlempar ke dunia.",
    crossReference:
      "Bandingkan dengan aforisme 39a tentang jalan yang tak berujung, serta aforisme 66 tentang rantai bumi dan rantai surga.",
  },
  {
    number: "22",
    numericOrder: 22,
    theme: "keterasingan-dan-dunia",
    germanText: "Du bist die Aufgabe. Kein Schüler weit und breit.",
    indonesianText: "Engkaulah tugasnya. Tak ada seorang murid pun sejauh mata memandang.",
    commentary:
      "Dua kalimat ini menggambarkan kesendirian dalam tugas eksistensial. Tidak ada murid yang akan mengerjakan tugas, sehingga diri sendiri menjadi tugas sekaligus pengerjanya. Metafora sekolah mengingatkan pada pengalaman Kafka di gimnasium Jerman di Altstädter Ring, Praha. Aforisme ini juga dapat dibaca sebagai pengakuan bahwa tidak ada guru atau tradisi yang dapat menggantikan pekerjaan batin pribadi.",
    crossReference:
      "Bandingkan dengan aforisme 94 tentang dua tugas di awal kehidupan; juga Brief an den Vater tentang masa sekolah.",
  },
  {
    number: "23",
    numericOrder: 23,
    theme: "kesabaran-dan-dosa",
    germanText: "Vom wahren Gegner fährt grenzenloser Mut in dich.",
    indonesianText: "Dari lawan yang sejati, keberanian tanpa batas mengalir ke dalam dirimu.",
    commentary:
      "Berbeda dengan aforisme 7 yang memperingatkan ajakan bertarung dari kejahatan, aforisme ini berbicara tentang lawan yang sejati. Lawan sejati bukan sumber ketakutan, tetapi justru sumber keberanian. Ketegangan antara kedua aforisme ini menunjukkan bahwa yang penting adalah membedakan pertarungan palsu dari pertarungan yang benar. Kafka tidak menolak pergulatan, melainkan menuntut kejernihan tentang siapa lawan sesungguhnya.",
    crossReference:
      "Bandingkan dengan aforisme 7 dan 52; juga Beschreibung eines Kampfes (ditulis sekitar 1904 sampai 1907).",
  },
  {
    number: "24",
    numericOrder: 24,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Das Glück begreifen, daß der Boden, auf dem du stehst, nicht größer sein kann, als die zwei Füße ihn bedecken.",
    indonesianText:
      "Memahami kebahagiaan bahwa tanah tempat engkau berdiri tidak mungkin lebih luas daripada yang ditutupi kedua kakimu.",
    commentary:
      "Aforisme ini memuat etika keterbatasan yang tenang. Kebahagiaan tidak datang dari perluasan wilayah, melainkan dari penerimaan atas ruang yang sangat sempit. Kalimat tanpa kata kerja utama ini terdengar seperti latihan meditasi atau perintah kepada diri sendiri. Dalam konteks Zürau, ketika Kafka sakit dan menjauh dari kantor serta pertunangan, keterbatasan ini dapat dibaca sebagai bentuk pembebasan.",
    crossReference:
      "Bandingkan dengan aforisme 94 tentang menyempitkan lingkaran diri, serta cerita Der Bau (1923 sampai 1924).",
  },
  {
    number: "25",
    numericOrder: 25,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Wie kann man sich über die Welt freuen, außer wenn man zu ihr flüchtet?",
    indonesianText:
      "Bagaimana orang bisa bergembira tentang dunia, kecuali bila ia melarikan diri ke dalamnya?",
    commentary:
      "Biasanya orang melarikan diri dari dunia, tetapi Kafka membalik arah pelarian. Dunia menjadi tempat perlindungan dari sesuatu yang lebih menakutkan, mungkin dari tuntutan spiritual atau dari diri sendiri. Kegembiraan atas dunia dengan demikian selalu berwarna pelarian dan tidak sepenuhnya jujur. Pertanyaan retoris ini membuka kemungkinan untuk mencurigai setiap kesenangan duniawi sebagai penghindaran.",
    crossReference:
      "Bandingkan dengan aforisme 96 tentang kegembiraan hidup sebagai ketakutan untuk naik ke kehidupan yang lebih tinggi.",
  },
  {
    number: "26",
    numericOrder: 26,
    theme: "jalan-dan-tujuan",
    germanText:
      "Verstecke sind unzählige, Rettung nur eine, aber Möglichkeiten der Rettung wieder so viele wie Verstecke.",
    indonesianText:
      "Tempat persembunyian tak terhitung jumlahnya, penyelamatan hanya satu, tetapi kemungkinan penyelamatan sebanyak tempat persembunyian.",
    commentary:
      "Aforisme ini disusun seperti persamaan yang seimbang: banyak, satu, banyak. Penyelamatan bersifat tunggal, tetapi jalan menuju penyelamatan bisa berawal dari setiap persembunyian. Dengan demikian, tempat bersembunyi tidak hanya bernilai negatif, melainkan juga titik awal yang mungkin. Kafka menolak dikotomi sederhana antara pelarian dan keselamatan.",
    crossReference:
      "Bandingkan dengan aforisme 1 dan cerita Der Bau, tentang makhluk yang membangun liang-liang persembunyian tanpa akhir.",
  },
  {
    number: "27",
    numericOrder: 27,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Das Negative zu tun, ist uns noch auferlegt; das Positive ist uns schon gegeben.",
    indonesianText:
      "Melakukan yang negatif masih dibebankan kepada kita; yang positif sudah diberikan kepada kita.",
    commentary:
      "Dalam rumusan padat ini, Kafka membagi tugas manusia: yang positif sudah ada sebagai anugerah, yang negatif (penyingkiran, penyangkalan, pembersihan) masih harus dikerjakan. Ini bisa dibaca sebagai teologi negatif dalam bentuk praktis. Manusia tidak perlu menciptakan kebaikan, tetapi harus menyingkirkan apa yang menghalanginya. Gagasan ini berkaitan dengan citra jalan musim gugur dalam aforisme 15.",
    crossReference:
      "Bandingkan dengan aforisme 15, 50, dan 69 tentang yang tak terhancurkan yang sudah ada dalam diri manusia.",
  },
  {
    number: "28",
    numericOrder: 28,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Hat man einmal das Böse bei sich aufgenommen, verlangt es nicht mehr, daß man ihm glaube.",
    indonesianText:
      "Sekali orang telah menerima yang jahat ke dalam dirinya, yang jahat itu tidak lagi menuntut untuk dipercayai.",
    commentary:
      "Kejahatan tidak membutuhkan keyakinan seperti iman; ia cukup diterima, dan sesudahnya ia bekerja tanpa perlu dibenarkan. Aforisme ini membedakan antara penerimaan praktis dan persetujuan intelektual. Orang bisa menolak kejahatan secara teoretis sambil sepenuhnya hidup di bawah kuasanya. Ini adalah diagnosis yang dingin tentang kompromi moral sehari-hari.",
    crossReference:
      "Bersambung dengan aforisme 19 dan 29; bandingkan dengan aforisme 100 tentang pengetahuan dan iman akan yang jahat.",
  },
  {
    number: "29",
    numericOrder: 29,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Die Hintergedanken, mit denen du das Böse in dir aufnimmst, sind nicht die deinen, sondern die des Bösen. Das Tier entwindet dem Herrn die Peitsche und peitscht sich selbst, um Herr zu werden, und weiß nicht, daß das nur eine Phantasie ist, erzeugt durch einen neuen Knoten im Peitschenriemen des Herrn.",
    indonesianText:
      "Pikiran tersembunyi yang menyertaimu ketika menerima yang jahat ke dalam diri bukanlah milikmu, melainkan milik yang jahat. Binatang merebut cambuk dari tuannya lalu mencambuk dirinya sendiri agar menjadi tuan, dan tidak tahu bahwa itu hanyalah khayalan, yang ditimbulkan oleh sebuah simpul baru pada tali cambuk sang tuan.",
    commentary:
      "Bagian pertama menegaskan bahwa bahkan dalih licik kita sendiri adalah milik kejahatan. Bagian kedua, citra binatang dan cambuk, adalah salah satu gambaran paling tajam Kafka tentang pemberontakan yang semu. Kebebasan yang dirasakan si binatang hanyalah hasil dari mekanisme kekuasaan yang lebih halus. Banyak pembaca melihat di sini antisipasi analisis modern tentang penindasan yang diinternalisasi.",
    crossReference:
      "Dalam beberapa edisi, citra binatang dan cambuk dicetak sebagai satuan tersendiri; penggabungan di sini mengikuti susunan yang lazim. Bandingkan dengan In der Strafkolonie (1914).",
  },
  {
    number: "30",
    numericOrder: 30,
    theme: "kesabaran-dan-dosa",
    germanText: "Das Gute ist in gewissem Sinne trostlos.",
    indonesianText: "Yang baik, dalam arti tertentu, tidak memberi penghiburan.",
    commentary:
      "Kalimat pendek ini menolak gambaran kebaikan sebagai tempat istirahat yang nyaman. Kebaikan sejati tidak menjanjikan hiburan atau ganjaran emosional. Justru karena itu, banyak orang lebih tertarik pada kejahatan, yang selalu menawarkan kepuasan segera. Kafka menunjukkan bahwa jalan kebaikan bersifat kering dan sunyi, sejalan dengan tali rendah dalam aforisme 1.",
    crossReference:
      "Bandingkan dengan aforisme 1 dan 105 tentang daya tarik dunia dan godaan.",
  },
  {
    number: "31",
    numericOrder: 31,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Nach Selbstbeherrschung strebe ich nicht. Selbstbeherrschung heißt: an einer zufälligen Stelle der unendlichen Ausstrahlungen meiner geistigen Existenz wirken wollen. Muß ich aber solche Kreise um mich ziehen, dann geschieht es besser untätig im bloßen Anstaunen des ungeheuren Komplexes und nehme nur die Stärkung, die e contrario dieser Anblick gibt, mit nachhause.",
    indonesianText:
      "Aku tidak berusaha mencapai pengendalian diri. Pengendalian diri berarti: ingin bekerja pada satu titik kebetulan di antara pancaran tak terbatas dari keberadaan rohaniku. Tetapi bila aku harus menarik lingkaran-lingkaran semacam itu di sekelilingku, lebih baik hal itu terjadi dalam keadaan tidak berbuat, dalam ketakjuban semata atas kompleks yang luar biasa itu, dan aku hanya membawa pulang kekuatan yang, secara berlawanan, diberikan oleh pemandangan itu.",
    commentary:
      "Kafka menolak ideal moral borjuis tentang pengendalian diri. Baginya, diri adalah pancaran tak terbatas, dan mengendalikannya berarti memaksakan kehendak pada satu titik yang acak. Sebagai gantinya ia menawarkan sikap kontemplatif: memandang dengan takjub tanpa campur tangan. Ungkapan Latin e contrario menunjukkan bahwa kekuatan diperoleh justru dari pengakuan atas ketidakmampuan.",
    crossReference:
      "Bandingkan dengan aforisme 90 tentang dua kemungkinan, serta aforisme 109 tentang diam dan menunggu.",
  },
  {
    number: "32",
    numericOrder: 32,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Die Krähen behaupten, eine einzige Krähe könnte den Himmel zerstören. Das ist zweifellos, beweist aber nichts gegen den Himmel, denn Himmel bedeuten eben: Unmöglichkeit von Krähen.",
    indonesianText:
      "Burung-burung gagak menyatakan bahwa seekor gagak saja dapat menghancurkan surga. Hal itu tidak diragukan, tetapi tidak membuktikan apa pun terhadap surga, sebab surga justru berarti: ketidakmungkinan adanya gagak.",
    commentary:
      "Permainan kata di balik aforisme ini penting: dalam bahasa Ceko, kavka berarti burung gagak kecil (jackdaw), dan Kafka sadar akan hal ini. Dengan demikian, gagak dapat dibaca sebagai potret diri yang ironis. Logikanya bersifat definisional: surga ditentukan oleh ketiadaan gagak, sehingga kehadiran gagak tidak membantah surga, hanya menunjukkan bahwa gagak tidak berada di sana. Humor logis dan keputusasaan pribadi bercampur dengan sangat halus.",
    crossReference:
      "Bandingkan dengan logo burung gagak pada kop surat toko Hermann Kafka di Praha; juga aforisme 100 tentang yang jahat yang tidak perlu dipercayai.",
  },
  {
    number: "33",
    numericOrder: 33,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Die Märtyrer unterschätzen den Leib nicht, sie lassen ihn auf dem Kreuz erhöhen. Darin sind sie mit ihren Gegnern einig.",
    indonesianText:
      "Para martir tidak meremehkan tubuh; mereka membiarkannya ditinggikan di atas salib. Dalam hal itu mereka sepakat dengan lawan-lawan mereka.",
    commentary:
      "Kafka membongkar anggapan bahwa kemartiran adalah penghinaan terhadap tubuh. Sebaliknya, martir justru menempatkan tubuh di pusat drama, sama seperti para algojo. Kedua belah pihak sepakat bahwa tubuh adalah tempat kebenaran dipertaruhkan. Pengamatan ini relevan bagi Kafka sendiri, yang tubuhnya baru saja dikhianati oleh tuberkulosis.",
    crossReference:
      "Bandingkan dengan In der Strafkolonie (1914), tempat hukuman dituliskan pada tubuh, dan Ein Hungerkünstler (1922).",
  },
  {
    number: "34",
    numericOrder: 34,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Sein Ermatten ist das des Gladiators nach dem Kampf, seine Arbeit war das Weißtünchen eines Winkels in einer Beamtenstube.",
    indonesianText:
      "Keletihannya adalah keletihan seorang gladiator sesudah pertarungan; pekerjaannya adalah mengapur putih satu sudut di sebuah ruang kantor pegawai.",
    commentary:
      "Aforisme ini adalah potret diri yang getir dari seorang pegawai asuransi. Kontras antara keletihan heroik dan pekerjaan sepele menggambarkan kesenjangan antara pengalaman batin dan kenyataan luar. Kafka bekerja di Arbeiter-Unfall-Versicherungs-Anstalt di Praha, dan kelelahannya sering ia keluhkan dalam surat dan buku harian. Ironi ini tidak mengejek si pegawai, tetapi memperlihatkan betapa berat beban yang tak terlihat.",
    crossReference:
      "Bandingkan dengan Die Verwandlung (1912) tentang Gregor Samsa si pedagang keliling, dan surat-surat kepada Felice Bauer tentang kantor.",
  },
  {
    number: "35",
    numericOrder: 35,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Es gibt kein Haben, nur ein Sein, nur ein nach letztem Atem, nach Ersticken verlangendes Sein.",
    indonesianText:
      "Tidak ada memiliki, hanya ada berada, hanya ada keberadaan yang mendambakan napas terakhir, mendambakan tercekik.",
    commentary:
      "Kafka menolak kategori kepemilikan sepenuhnya dan hanya menyisakan keberadaan. Namun keberadaan ini bukan kepenuhan yang tenang, melainkan dorongan menuju napas terakhir. Citra mati lemas sangat konkret bagi penderita tuberkulosis paru-paru. Aforisme ini berhubungan erat dengan aforisme 37 dan 46, yang memainkan perbedaan antara haben dan sein.",
    crossReference:
      "Bandingkan dengan aforisme 37 dan 46; juga aforisme 57 tentang bahasa yang hanya berbicara tentang kepemilikan.",
  },
  {
    number: "36",
    numericOrder: 36,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Früher begriff ich nicht, warum ich auf meine Frage keine Antwort bekam, heute begreife ich nicht, wie ich glauben konnte, fragen zu können. Aber ich glaubte ja gar nicht, ich fragte nur.",
    indonesianText:
      "Dahulu aku tidak mengerti mengapa pertanyaanku tidak mendapat jawaban; kini aku tidak mengerti bagaimana aku dapat percaya bahwa aku bisa bertanya. Tetapi aku sebenarnya sama sekali tidak percaya, aku hanya bertanya.",
    commentary:
      "Aforisme ini merekam pergeseran dari keheranan atas ketiadaan jawaban menuju keheranan atas keberanian bertanya. Kalimat terakhir mengoreksi semuanya: tidak ada keyakinan, hanya tindakan bertanya. Kafka memperlihatkan kerendahan intelektual yang radikal, di mana bahkan hak untuk bertanya diragukan. Struktur koreksi diri ini khas bagi seluruh rangkaian Zürau.",
    crossReference:
      "Bandingkan dengan aforisme 76 tentang jawaban yang mengitari pertanyaan, dan Vor dem Gesetz, tempat orang desa bertanya kepada penjaga pintu.",
  },
  {
    number: "37",
    numericOrder: 37,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Seine Antwort auf die Behauptung, er besitze vielleicht, sei aber nicht, war nur Zittern und Herzklopfen.",
    indonesianText:
      "Jawabannya atas pernyataan bahwa ia barangkali memiliki, tetapi tidak berada, hanyalah gemetar dan debar jantung.",
    commentary:
      "Pembedaan antara memiliki dan berada di sini menjadi tuduhan eksistensial. Tokoh yang dituduh tidak menjawab dengan argumen, melainkan dengan tubuh: gemetar dan jantung berdebar. Jawaban jasmani ini mungkin lebih jujur daripada pembelaan verbal. Kafka sering menggambarkan dirinya sebagai orang yang hanya mampu menanggapi dunia dengan kecemasan fisik.",
    crossReference:
      "Bersambung dengan aforisme 35 dan 46; bandingkan dengan Brief an den Vater tentang gagap dan rasa takut di hadapan ayah.",
  },
  {
    number: "38",
    numericOrder: 38,
    theme: "waktu-dan-keabadian",
    germanText:
      "Einer staunte darüber, wie leicht er den Weg der Ewigkeit ging; er raste ihn nämlich abwärts.",
    indonesianText:
      "Seseorang heran betapa ringannya ia menempuh jalan keabadian; ia ternyata melaju menuruninya.",
    commentary:
      "Lelucon gelap ini memperlihatkan bahwa kemudahan bisa menjadi tanda arah yang salah. Jalan keabadian ternyata memiliki dua arah, dan yang menurun terasa paling ringan. Aforisme ini adalah pasangan dari aforisme 14 tentang lereng terjal, tempat kesulitan justru menandakan pendakian. Kafka mengajarkan kecurigaan terhadap setiap kemajuan rohani yang terasa mudah.",
    crossReference:
      "Bandingkan dengan aforisme 14 dan 9 tentang kesombongan rohani.",
  },
  {
    number: "39",
    numericOrder: 39,
    theme: "kesabaran-dan-dosa",
    germanText:
      "Dem Bösen kann man nicht in Raten zahlen, und versucht es unaufhörlich.",
    indonesianText:
      "Kepada yang jahat orang tidak dapat membayar secara cicilan, dan orang terus-menerus mencobanya.",
    commentary:
      "Metafora utang dan cicilan berasal dari dunia ekonomi yang sangat dikenal Kafka melalui pekerjaannya di lembaga asuransi. Kejahatan menuntut pembayaran penuh, tetapi manusia selalu berusaha menawar dan menunda. Kalimat kedua, tanpa subjek yang jelas, menggambarkan kebiasaan universal yang tak pernah berhasil. Dalam naskah asli, tanda hubung panjang dipakai di antara dua bagian kalimat; di sini diganti koma.",
    crossReference:
      "Penempatan teks ini dan teks 39a pada nomor 39 mengikuti susunan yang lazim dan dapat berbeda dalam edisi lain. Bandingkan dengan aforisme 55 tentang menipu yang baik dan yang jahat.",
  },
  {
    number: "39a",
    numericOrder: 39.5,
    theme: "jalan-dan-tujuan",
    germanText:
      "Der Weg ist unendlich, da ist nichts abzuziehen, nichts zuzugeben, und doch hält jeder noch seine eigene kindliche Elle daran. „Gewiß, auch diese Elle Wegs mußt du noch gehn, es wird dir nicht vergessen werden.“",
    indonesianText:
      "Jalan itu tak berujung; tidak ada yang bisa dikurangi, tidak ada yang bisa ditambahkan, namun setiap orang tetap menempelkan hasta kekanak-kanakannya sendiri padanya. „Tentu, sehasta jalan ini pun masih harus kautempuh; hal itu tidak akan dilupakan bagimu.“",
    commentary:
      "Nomor varian 39a menunjukkan sisipan dalam susunan Kafka. Jalan yang tak berujung tidak dapat diukur, tetapi manusia tetap memakai alat ukur kekanak-kanakan. Suara yang menghibur di akhir terdengar setengah ironis, setengah tulus: setiap langkah kecil tetap dicatat. Aforisme ini menyeimbangkan kekosongan ketakterbatasan dengan martabat usaha kecil.",
    crossReference:
      "Bandingkan dengan aforisme 21 tentang jalan menuju kejauhan, dan Eine kaiserliche Botschaft (1917) tentang utusan yang tak pernah tiba.",
  },
  {
    number: "40",
    numericOrder: 40,
    theme: "waktu-dan-keabadian",
    germanText:
      "Nur unser Zeitbegriff läßt uns das Jüngste Gericht so nennen, eigentlich ist es ein Standrecht.",
    indonesianText:
      "Hanya konsep waktu kitalah yang membuat kita menyebut Pengadilan Terakhir dengan nama itu; sesungguhnya ia adalah pengadilan darurat.",
    commentary:
      "Kafka mengoreksi eskatologi tradisional: Pengadilan Terakhir bukan peristiwa di akhir sejarah, melainkan pengadilan kilat yang berlangsung setiap saat. Istilah Standrecht berasal dari hukum militer, khususnya pengadilan di tempat dalam keadaan darurat perang. Aforisme ini ditulis pada tahun 1917, ketika Perang Dunia Pertama masih berkecamuk. Pemahaman hukum Kafka sebagai doktor hukum memberi bobot teknis pada citra ini.",
    crossReference:
      "Bandingkan dengan aforisme 6 dan Der Process, terutama eksekusi Josef K. di tambang batu.",
  },
  {
    number: "41",
    numericOrder: 41,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Das Mißverhältnis der Welt scheint tröstlicherweise nur ein zahlenmäßiges zu sein.",
    indonesianText:
      "Ketidakseimbangan dunia, untungnya, tampaknya hanya bersifat bilangan.",
    commentary:
      "Kata tröstlicherweise (untungnya, dengan menghibur) memberi nada ironis pada pengamatan yang suram. Jika ketidakseimbangan dunia hanya soal angka, maka secara prinsip ia dapat dihitung dan mungkin diperbaiki. Namun justru reduksi ke angka ini terasa dingin dan birokratis. Kafka, yang sehari-hari mengurus statistik kecelakaan kerja, tahu betul batas penghiburan yang diberikan oleh bilangan.",
    crossReference:
      "Bandingkan dengan laporan-laporan tahunan Arbeiter-Unfall-Versicherungs-Anstalt yang ikut disusun Kafka (1908 sampai 1922).",
  },
  {
    number: "42",
    numericOrder: 42,
    theme: "kesabaran-dan-dosa",
    germanText: "Den ekel- und haßerfüllten Kopf auf die Brust senken.",
    indonesianText: "Menundukkan kepala yang penuh jijik dan benci ke atas dada.",
    commentary:
      "Kalimat infinitif ini terdengar seperti perintah atau instruksi gerak. Kepala yang penuh kebencian tidak diangkat untuk melawan, melainkan ditundukkan. Gestur ini bisa dibaca sebagai kerendahan hati, tetapi juga sebagai kekalahan. Kafka sering memusatkan perhatian pada gerakan tubuh yang kecil, seperti dalam penutup Der Process.",
    crossReference:
      "Bandingkan dengan aforisme 106 tentang kerendahan hati, serta gestur kepala tertunduk dalam Das Urteil (1912).",
  },
  {
    number: "43",
    numericOrder: 43,
    theme: "waktu-dan-keabadian",
    germanText:
      "Noch spielen die Jagdhunde im Hof, aber das Wild entgeht ihnen nicht, so sehr es jetzt schon durch die Wälder jagt.",
    indonesianText:
      "Anjing-anjing pemburu masih bermain di halaman, tetapi buruan tidak akan lolos dari mereka, betapa pun kencangnya ia kini sudah berlari menembus hutan.",
    commentary:
      "Citra perburuan ini bersifat fatalistis: hasil akhirnya sudah pasti, meski para pemburu tampak belum bergerak. Kata noch (masih) menandai jeda yang menegangkan sebelum hal yang tak terelakkan. Banyak penafsir membacanya sebagai gambaran kematian yang menanti Kafka setelah diagnosis tuberkulosis. Buruan yang berlari keras-keras tidak bisa mengubah nasibnya.",
    crossReference:
      "Bandingkan dengan Der Jäger Gracchus (1917) dan Kleine Fabel (sekitar 1920), tentang tikus yang dikejar kucing.",
  },
  {
    number: "44",
    numericOrder: 44,
    theme: "keterasingan-dan-dunia",
    germanText: "Lächerlich hast du dich angeschirrt für diese Welt.",
    indonesianText: "Dengan menggelikan engkau telah memasang pelana dirimu untuk dunia ini.",
    commentary:
      "Kalimat ini adalah teguran kepada diri sendiri yang bernada pahit dan lucu. Memasang tali kekang adalah tindakan untuk kuda, bukan manusia, sehingga citranya merendahkan. Kesiapan seseorang menghadapi dunia ternyata tidak memadai atau keliru sejak awal. Aforisme ini dilanjutkan dalam aforisme 45, yang mengembangkan citra kuda dan kereta.",
    crossReference:
      "Bersambung dengan aforisme 45; bandingkan dengan Ein Landarzt (1917) tentang kuda-kuda misterius.",
  },
  {
    number: "45",
    numericOrder: 45,
    theme: "jalan-dan-tujuan",
    germanText:
      "Je mehr Pferde du anspannst, desto rascher gehts, nämlich nicht das Ausreißen des Blocks aus dem Fundament, was unmöglich ist, aber das Zerreißen der Riemen und damit die leere fröhliche Fahrt.",
    indonesianText:
      "Makin banyak kuda yang kau pasang, makin cepat jalannya; maksudnya bukan tercabutnya balok dari fondasinya, yang mustahil, melainkan putusnya tali-tali kekang dan dengan itu perjalanan riang yang hampa.",
    commentary:
      "Aforisme ini mengolok-olok keyakinan bahwa lebih banyak tenaga akan menyelesaikan masalah. Balok yang tertanam dalam fondasi tidak bisa dicabut, sehingga tenaga berlebih hanya memutus tali kekang. Hasilnya adalah perjalanan yang riang tetapi kosong, kebebasan yang tanpa tujuan. Kafka mungkin menyindir aktivisme dan optimisme teknologis zamannya.",
    crossReference:
      "Bersambung dengan aforisme 44; bandingkan dengan Wunsch, Indianer zu werden (1913), tentang pacuan tanpa tali kekang dan tanpa kepala kuda.",
  },
  {
    number: "46",
    numericOrder: 46,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Das Wort „sein“ bedeutet im Deutschen beides: Dasein und Ihmgehören.",
    indonesianText:
      "Kata „sein“ dalam bahasa Jerman berarti keduanya: berada dan menjadi miliknya.",
    commentary:
      "Kafka memanfaatkan homonimi dalam bahasa Jerman: sein sebagai kata kerja berarti berada, sedangkan sein sebagai kata ganti milik berarti miliknya. Permainan kata ini mengikat keberadaan dengan kepemilikan oleh pihak lain. Siapa yang ada, sekaligus menjadi milik seseorang, entah Tuhan atau dunia. Aforisme ini hampir mustahil diterjemahkan secara utuh ke dalam bahasa Indonesia, sehingga kata Jermannya dipertahankan.",
    crossReference:
      "Bandingkan dengan aforisme 35 dan 37 tentang memiliki dan berada.",
  },
  {
    number: "47",
    numericOrder: 47,
    theme: "keterasingan-dan-dunia",
    germanText:
      "Es wurde ihnen die Wahl gestellt, Könige oder der Könige Kuriere zu werden. Nach Art der Kinder wollten alle Kuriere sein. Deshalb gibt es lauter Kuriere, sie jagen durch die Welt und rufen, da es keine Könige gibt, einander selbst die sinnlos gewordenen Meldungen zu. Gerne würden sie ihrem elenden Leben ein Ende machen, aber sie wagen es nicht wegen des Diensteides.",
    indonesianText:
      "Mereka diberi pilihan untuk menjadi raja atau menjadi kurir para raja. Seperti kebiasaan anak-anak, semua ingin menjadi kurir. Karena itu yang ada hanyalah kurir; mereka berpacu melintasi dunia dan, karena tidak ada raja, saling meneriakkan kabar-kabar yang telah menjadi tak bermakna. Mereka ingin sekali mengakhiri hidup yang menyedihkan itu, tetapi tidak berani karena sumpah jabatan.",
    commentary:
      "Parabel kurir ini adalah salah satu gambaran paling jitu tentang dunia modern yang dipenuhi pesan tanpa sumber. Pilihan kekanak-kanakan untuk menjadi kurir menunjukkan keengganan memikul tanggung jawab kedaulatan. Komunikasi terus berjalan, tetapi isinya telah kehilangan makna. Sumpah jabatan yang mencegah mereka berhenti menggemakan disiplin birokrasi yang dikenal Kafka dari kehidupan kantornya.",
    crossReference:
      "Bandingkan dengan Eine kaiserliche Botschaft (1917) dan Das Schloss, terutama tokoh kurir Barnabas.",
  },
  {
    number: "48",
    numericOrder: 48,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "An Fortschritt glauben heißt nicht glauben, daß ein Fortschritt schon geschehen ist. Das wäre kein Glauben.",
    indonesianText:
      "Percaya pada kemajuan tidak berarti percaya bahwa suatu kemajuan sudah terjadi. Itu bukanlah iman.",
    commentary:
      "Kafka memisahkan iman dari bukti: percaya pada kemajuan justru berarti tidak melihat kemajuan itu sebagai fakta. Jika kemajuan sudah terlihat, kita tidak lagi berbicara tentang iman, melainkan pengetahuan. Aforisme ini sejalan dengan aforisme 6, yang menyatakan bahwa belum ada yang terjadi. Iman, dalam pemahaman Kafka, selalu terarah pada yang belum tampak.",
    crossReference:
      "Bandingkan dengan aforisme 6 dan 50; juga surat kepada Max Brod tentang Kierkegaard (Maret 1918).",
  },
  {
    number: "49",
    numericOrder: 49,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Das Böse weiß vom Guten, aber das Gute nicht vom Bösen.",
    indonesianText:
      "Yang jahat mengetahui tentang yang baik, tetapi yang baik tidak mengetahui tentang yang jahat.",
    commentary:
      "Asimetri pengetahuan ini memberikan kejahatan keunggulan strategis: ia memahami lawannya, sedangkan kebaikan tetap naif. Namun ketidaktahuan kebaikan juga bisa dibaca sebagai kemurniannya. Kafka tidak menyelesaikan ketegangan ini, melainkan membiarkannya terbuka. Pengamatan ini juga dikaitkan dengan gagasan bahwa pengenalan diri hanya dimiliki oleh kejahatan.",
    crossReference:
      "Catatan penyusun arsip: rumusan ini otentik dari buku catatan masa Zürau, tetapi penempatannya pada nomor 49 belum dapat dipastikan dan perlu diverifikasi terhadap edisi kritis. Bandingkan dengan aforisme 19 dan 86.",
  },
  {
    number: "50",
    numericOrder: 50,
    theme: "iman-dan-ketidakpastian",
    germanText:
      "Der Mensch kann nicht leben ohne ein dauerndes Vertrauen zu etwas Unzerstörbarem in sich, wobei sowohl das Unzerstörbare als auch das Vertrauen ihm dauernd verborgen bleiben können. Eine der Ausdrucksmöglichkeiten dieses Verborgenbleibens ist der Glaube an einen persönlichen Gott.",
    indonesianText:
      "Manusia tidak dapat hidup tanpa kepercayaan yang terus-menerus kepada sesuatu yang tak terhancurkan dalam dirinya, sementara baik yang tak terhancurkan itu maupun kepercayaan itu dapat terus tersembunyi darinya. Salah satu kemungkinan pengungkapan dari ketersembunyian ini adalah iman kepada Tuhan yang personal.",
    commentary:
      "Inilah salah satu aforisme kunci dalam pemikiran religius Kafka. Konsep das Unzerstörbare (yang tak terhancurkan) menggantikan bahasa teologis tradisional dengan sesuatu yang lebih terbuka. Iman kepada Tuhan personal tidak ditolak, tetapi dipahami sebagai salah satu bentuk ekspresi dari kepercayaan yang lebih dalam dan tersembunyi. Banyak penafsir, dari Max Brod hingga Walter Benjamin, berdebat apakah ini teologi positif atau sekadar psikologi religius.",
    crossReference:
      "Bandingkan dengan aforisme 69, 70/71, dan 74 tentang yang tak terhancurkan.",
  },
  {
    number: "51",
    numericOrder: 51,
    theme: "kesabaran-dan-dosa",
    germanText:
      "Es bedurfte der Vermittlung der Schlange: Das Böse kann den Menschen verführen, aber nicht Mensch werden.",
    indonesianText:
      "Diperlukan perantaraan ular: yang jahat dapat menggoda manusia, tetapi tidak dapat menjadi manusia.",
    commentary:
      "Kafka menafsirkan peran ular dalam kisah Kejadian secara logis: kejahatan memerlukan perantara karena ia tidak dapat mengambil wujud manusia. Ini berbeda dengan teologi inkarnasi, di mana yang ilahi menjadi manusia. Dengan demikian, kejahatan selalu tetap asing bagi manusia, meski dapat menggodanya. Aforisme ini adalah salah satu dari banyak tafsiran Kafka atas Kitab Kejadian selama di Zürau.",
    crossReference:
      "Bandingkan dengan aforisme 82, 83, dan 84 tentang Firdaus dan pohon-pohonnya.",
  },
  {
    number: "52",
    numericOrder: 52,
    theme: "keterasingan-dan-dunia",
    germanText: "Im Kampf zwischen dir und der Welt sekundiere der Welt.",
    indonesianText: "Dalam pertarungan antara dirimu dan dunia, jadilah pendamping bagi dunia.",
    commentary:
      "Kata sekundieren berasal dari tradisi duel, di mana seorang sekunder mendampingi petarung. Kafka menyarankan untuk berdiri di pihak dunia melawan diri sendiri, sebuah sikap yang dapat dibaca sebagai kerendahan hati atau sebagai penghancuran diri. Aforisme ini termasuk yang paling banyak dikutip dan diperdebatkan. Dalam konteks Zürau, ia mencerminkan upaya Kafka untuk tidak lagi membela egonya terhadap kenyataan.",
    crossReference:
      "Bandingkan dengan aforisme 7, 23, dan 53; juga catatan buku harian Kafka tentang perjuangan melawan diri sendiri.",
  },
  {
    number: "53",
    numericOrder: 53,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Man darf niemanden betrügen, auch nicht die Welt um ihren Sieg.",
    indonesianText:
      "Orang tidak boleh menipu siapa pun, juga tidak menipu dunia atas kemenangannya.",
    commentary:
      "Aforisme ini melanjutkan aforisme 52: jika dunia menang, kemenangan itu harus diakui dengan jujur. Menolak kemenangan dunia, misalnya melalui kepura-puraan heroik, adalah bentuk penipuan. Etika Kafka di sini menuntut kejujuran bahkan dalam kekalahan. Gagasan ini dapat dikaitkan dengan penerimaan Kafka atas penyakitnya sebagai kenyataan yang tak bisa ditawar.",
    crossReference:
      "Bersambung dengan aforisme 52; bandingkan dengan aforisme 55 tentang kebohongan.",
  },
  {
    number: "54",
    numericOrder: 54,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Es gibt nichts anderes als eine geistige Welt; was wir sinnliche Welt nennen, ist das Böse in der geistigen, und was wir böse nennen, ist nur eine Notwendigkeit eines Augenblicks unserer ewigen Entwicklung. Mit stärkstem Licht kann man die Welt auflösen. Vor schwachen Augen wird sie fest, vor noch schwächeren bekommt sie Fäuste, vor noch schwächeren wird sie schamhaft und zerschmettert den, der sie anzuschauen wagt.",
    indonesianText:
      "Tidak ada yang lain selain dunia rohani; apa yang kita sebut dunia inderawi adalah kejahatan di dalam dunia rohani, dan apa yang kita sebut jahat hanyalah suatu keharusan dari satu saat dalam perkembangan abadi kita. Dengan cahaya yang paling kuat, dunia dapat dilarutkan. Di depan mata yang lemah dunia menjadi padat, di depan mata yang lebih lemah lagi dunia memperoleh tinju, di depan mata yang lebih lemah lagi dunia menjadi malu dan menghancurkan orang yang berani memandangnya.",
    commentary:
      "Aforisme ini memuat pandangan metafisik yang paling eksplisit dalam rangkaian Zürau. Dunia inderawi tidak memiliki kenyataan mandiri, melainkan adalah kejahatan di dalam dunia rohani. Bagian kedua menyajikan gradasi persepsi yang luar biasa: kekuatan mata menentukan apakah dunia larut, menjadi padat, berjuang, atau menghancurkan. Banyak penafsir melihat pengaruh gnostik atau Platonis, meskipun Kafka tidak pernah menyatakannya secara langsung.",
    crossReference:
      "Bandingkan dengan aforisme 62 dan 85 tentang dunia rohani dan kejahatan sebagai pancaran kesadaran.",
  },
  {
    number: "55",
    numericOrder: 55,
    theme: "kebenaran-dan-kebohongan",
    germanText:
      "Alles ist Betrug: das Mindestmaß der Täuschungen suchen, im üblichen bleiben, das Höchstmaß suchen. Im ersten Fall betrügt man das Gute, indem man sich dessen Erwerbung zu leicht machen will, das Böse, indem man ihm allzu ungünstige Kampfbedingungen setzt. Im zweiten Fall betrügt man das Gute, indem man also nicht einmal im Irdischen nach ihm strebt. Im dritten Fall betrügt man das Gute, indem man sich möglichst weit von ihm entfernt, das Böse, indem man hofft, durch seine Höchststeigerung es machtlos zu machen. Vorzuziehen wäre also hiernach der zweite Fall, denn das Gute betrügt man immer, das Böse in diesem Falle, wenigstens dem Anschein nach, nicht.",
    indonesianText:
      "Segalanya adalah penipuan: mencari takaran tipuan yang paling kecil, tetap berada dalam yang lazim, mencari takaran yang paling besar. Dalam kasus pertama, orang menipu yang baik dengan ingin memperolehnya terlalu mudah, dan menipu yang jahat dengan memberinya syarat pertarungan yang terlalu merugikan. Dalam kasus kedua, orang menipu yang baik dengan tidak berusaha meraihnya bahkan dalam hal-hal duniawi. Dalam kasus ketiga, orang menipu yang baik dengan menjauhkan diri sejauh mungkin darinya, dan menipu yang jahat dengan berharap dapat melumpuhkannya melalui peningkatan hingga puncaknya. Maka menurut uraian ini, kasus kedua lebih disukai, sebab yang baik selalu tertipu, sedangkan yang jahat dalam kasus ini, setidaknya tampaknya, tidak.",
    commentary:
      "Aforisme ini adalah analisis kasuistik yang hampir yuridis, mencerminkan pendidikan hukum Kafka. Ketiga sikap (minimal, biasa, maksimal) diperiksa satu per satu, dan semuanya ternyata mengandung penipuan. Kesimpulan bahwa jalan biasa lebih disukai terdengar sangat ironis, karena justru jalan biasa tidak pernah diambil Kafka. Struktur argumentatif ini menunjukkan bagaimana logika yang rapi dapat membawa ke kesimpulan yang membingungkan.",
    crossReference:
      "Bandingkan dengan aforisme 53 dan 58 tentang kebohongan; juga dialog dengan pendeta dalam Der Process, bab Im Dom.",
  },
];
