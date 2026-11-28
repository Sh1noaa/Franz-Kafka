/**
 * Kartografi Historis Praha & Pengasingan Akhir Franz Kafka (1883-1924)
 *
 * Seluruh alamat historis menggunakan nomenklatur ganda Kerajaan Bohemia
 * (Jerman k.u.k. sebelum 1918 & Ceko resmi) berdasarkan:
 * 1. Klaus Wagenbach, Kafkas Prag: Ein Reiselesebuch (Berlin: Verlag Klaus Wagenbach, 1993).
 * 2. Hartmut Binder, Kafka in Prag: Eine Spurensuche (Prag: Vitalis, 2008).
 * 3. Reiner Stach, Kafka: Die frühen Jahre / Die Jahre der Entscheidungen /
 *    Die Jahre der Erkenntnis (Frankfurt am Main: S. Fischer, 2002-2014).
 */

import type { PragueLandmark } from "@/types/archive";

export const PRAGUE_LANDMARKS: PragueLandmark[] = [
  {
    id: "landmark-01-zum-turm-geburtshaus",
    mapCode: "PRG-01",
    name: "Rumah Kelahiran Zum Turm",
    czechName: "Rodný dům Franze Kafky (Dům U Věže)",
    germanHistoricalName: "Geburtshaus 'Zum Turm' (Maiselgasse, Ecke Karpfengasse)",
    yearsActive: "3 Juli 1883 - Musim Gugur 1885",
    district: "Josefov",
    svgX: 482,
    svgY: 242,
    category: "kediaman",
    historicalAddress:
      "Náměstí Franze Kafky 5 / U Radnice 5 (dahulu Maiselgasse Nr. 27, Ecke Karpfengasse, Konskriptionsnummer 27/V), perbatasan Josefov dan Staré Město, Praha",
    architecturalNote:
      "Bangunan barok akhir abad ke-18 yang berdiri persis di sebelah menara lonceng Gereja Santo Mikuláš (Kostel sv. Mikuláše). Sebagian besar badan rumah terbakar habis pada tahun 1897 saat proyek sanitasi pembongkaran ghetto Yahudi (Asanace); hanya portal batu abu-abu berukir asli di lantai dasar yang selamat dan kini menyatu dengan fasad neo-klasik tahun 1902 karya arsitek Osvald Polívka, dilengkapi relief perunggu kepala Kafka karya Karel Hladík (1966).",
    biographicalRole:
      "Di lantai apartemen sewaan gedung inilah Franz Kafka lahir pada Selasa pagi, 3 Juli 1883, sebagai putra sulung pasangan pedagang barang kelontong Hermann Kafka (asal Osek, Bohemia Selatan) dan Julie Löwy (asal keluarga cendekiawan-pedagang kaya Poděbrady). Letak rumah ini menjadi simbol takdir sosiologis Kafka seumur hidup: tepat di garis patahan sempit antara bekas ghetto Yahudi Josefov yang kumuh, kawasan borjuis Jerman, dan jantung kota tua Ceko.",
    connectedWorks: [
      "Brief an den Vater (Surat kepada Ayah, 1919)",
      "Tagebücher (Buku Harian, refleksi masa kanak-kanak awal)",
      "Beschreibung eines Kampfes (Deskripsi Sebuah Pertarungan, 1904-1909)"
    ],
    walkingOrder: 1
  },
  {
    id: "landmark-02-dum-u-minuty",
    mapCode: "PRG-02",
    name: "Rumah Masa Kanak-Kanak U Minuty",
    czechName: "Dům U Minuty",
    germanHistoricalName: "Haus 'Zur Minute' (Kleiner Altstädter Ring Nr. 2)",
    yearsActive: "Juni 1889 - September 1896",
    district: "Stare Mesto",
    svgX: 518,
    svgY: 276,
    category: "kediaman",
    historicalAddress:
      "Staroměstské náměstí 2 / Malé náměstí (Kleiner Ring Nr. 2, Konskriptionsnummer 3/I), Staré Město, Praha",
    architecturalNote:
      "Rumah sudut bergaya Gotik Akhir yang dirombak pada awal abad ke-17 dengan fasad sgraffito Renaisans hitam-putih penuh lukisan alegoris mitologi Yunani, kisah Alkitab, dan lambang penguasa Habsburg (sgraffito asli baru dikupas kembali dari bawah plester barok pada pemugaran tahun 1919). Bangunan ini menempel langsung pada kompleks Balai Kota Tua dan Jam Astronomi Praha (Orloj).",
    biographicalRole:
      "Keluarga Kafka menempati lantai dua rumah ini selama tujuh tahun formatif masa sekolah dasar Franz di Deutsche Knabenschule am Fleischmarkt. Ketiga adik perempuan Kafka (Elli lahir 1889, Valli lahir 1890, dan adik kesayangannya Ottla lahir 1892) lahir ketika keluarga tinggal di sini. Dari jendela kamar sempitnya, bocah Franz menyaksikan ritual harian koki keluarga atau pengasuh Ceko yang menggiringnya ke sekolah sambil mengancam akan melaporkan kenakalannya kepada sang ayah.",
    connectedWorks: [
      "Brief an den Vater (adegan hukuman malam hari di balkon pavliče)",
      "Kinder auf der Landstraße (Anak-Anak di Jalan Raya, 1912)",
      "Unglücklichsein (Ketidakbahagiaan, 1910)"
    ],
    walkingOrder: 2
  },
  {
    id: "landmark-03-palac-kinskych-gymnasium",
    mapCode: "PRG-03",
    name: "Istana Kinský: Gimnasium Negeri Jerman & Toko Ayah",
    czechName: "Palác Kinských (Německé státní gymnázium)",
    germanHistoricalName:
      "Kinsky-Palais: K.k. Staatsgymnasium mit deutscher Unterrichtssprache in Prag-Altstadt",
    yearsActive: "September 1893 - Juli 1901 (Sekolah) & 1912 - 1918 (Toko Hermann Kafka)",
    district: "Stare Mesto",
    svgX: 562,
    svgY: 256,
    category: "pendidikan-hukum",
    historicalAddress:
      "Staroměstské náměstí 12 (Altstädter Ring Nr. 12, Konskriptionsnummer 606/I), sisi timur Alun-Alun Kota Tua, Staré Město, Praha",
    architecturalNote:
      "Mahakarya arsitektur Rokoko Praha berfasad stuko merah muda pucat dan putih dengan pilaster kembar serta patung alegoris empat elemen karya Ignaz Franz Platzer, dirancang oleh Kilian Ignaz Dientzenhofer dan Anselmo Lurago (1755-1765) untuk keluarga bangsawan Goltz dan kemudian Pangeran Kinský.",
    biographicalRole:
      "Selama delapan tahun penuh (1893-1901), Kafka menaiki tangga batu marmer lantai tiga istana ini untuk menempuh pendidikan humaniora klasik ketat berbahasa Latin dan Yunani Kuno bersama teman-teman sekelasnya seperti Hugo Bergmann, Emil Utitz, dan Oskar Pollak hingga lulus ujian Matura pada Juli 1901. Ironi ruang hidup Kafka mencapai puncaknya pada tahun 1912 ketika Hermann Kafka memindahkan toko grosir barang kelontong dan payungnya persis ke lantai dasar istana yang sama, menyatukan trauma disiplin sekolah dan bayang-bayang niaga sang ayah dalam satu gedung.",
    connectedWorks: [
      "Brief an den Vater (kritik atas pendidikan borjuis & tirani ruang toko)",
      "Das Urteil (Putusan, ketegangan ruang bisnis ayah melawan kamar anak)",
      "Ein Bericht für eine Akademie (Laporan untuk Sebuah Akademi, disiplin asimilasi)"
    ],
    walkingOrder: 3
  },
  {
    id: "landmark-04-karolinum-juristische-fakultaet",
    mapCode: "PRG-04",
    name: "Karolinum: Fakultas Hukum Universitas Karl-Ferdinand",
    czechName: "Karolinum (Právnická fakulta Německé Karlo-Ferdinandovy univerzity)",
    germanHistoricalName:
      "Karolinum: Juristische Fakultät der k.k. Deutschen Karl-Ferdinands-Universität",
    yearsActive: "Oktober 1901 - 18 Juni 1906",
    district: "Stare Mesto",
    svgX: 586,
    svgY: 316,
    category: "pendidikan-hukum",
    historicalAddress:
      "Ovocný trh 3 / Železná 9 (Obstmarkt Nr. 3 / Eisengasse Nr. 9), Staré Město, Praha",
    architecturalNote:
      "Kompleks universitas tertua di Eropa Tengah (didirikan Kaisar Karl IV tahun 1348), terkenal dengan jendela teluk kapel Gotik berukir batu pasir (Erker) dari akhir abad ke-14 yang menjorok ke jalan Ovocný trh, dipadukan dengan aula seremonial barok karya František Maxmilián Kaňka. Sejak pembelahan universitas tahun 1882 menjadi cabang Jerman dan cabang Ceko, aula dan ruang kuliah digunakan secara terpisah di tengah pengawasan ketat korps mahasiswa nasionalis.",
    biographicalRole:
      "Setelah mencoba kuliah kimia selama dua minggu dan sastra Jerman selama satu semester di bawah August Sauer, Kafka menetap di Fakultas Hukum sebagai kompromi yang disebutnya dalam Surat kepada Ayah bagai 'mengunyah serbuk gergaji yang sudah dikunyah ribuan mulut sebelumnya'. Di aula besar Karolinum pada 18 Juni 1906, di bawah promotor sosiolog birokrasi terkenal Prof. Alfred Weber (adik kandung Max Weber), Franz Kafka resmi dikukuhkan menyandang gelar Doctor juris universi setelah lulus tiga ujian lisan Rigorosa.",
    connectedWorks: [
      "Der Process (logika penafsiran hukum Romawi, kanonik, dan pidana Jerman)",
      "Zur Frage der Gesetze (Tentang Persoalan Hukum, 1920)",
      "Der neue Advokat (Advokat Baru, Dr. Bucephalus, 1917)"
    ],
    walkingOrder: 4
  },
  {
    id: "landmark-05-cafe-louvre-brentano",
    mapCode: "PRG-05",
    name: "Café Louvre & Lingkar Filsafat Brentano",
    czechName: "Kavárna Louvre",
    germanHistoricalName: "Café Louvre (Ferdinandstraße Nr. 20)",
    yearsActive: "1902 - 1906 (Pertemuan Mingguan Filsafat & Sastra Awal)",
    district: "Nove Mesto",
    svgX: 568,
    svgY: 396,
    category: "salon-sastra",
    historicalAddress:
      "Národní třída 22 (dahulu Ferdinandstraße Nr. 20 / 22), lantai dua di seberang Teater Nasional Jerman-Ceko, Nové Město, Praha",
    architecturalNote:
      "Kafe metropolitan megah bergaya Neo-Renaisans Wina yang dibuka tahun 1902 dengan langit-langit plesteran tinggi berwarna krem-merah marun, jendela lengkung lebar menghadap bulevar Ferdinandstraße, ruang biliar berpanel kayu ek, dan deretan ruang diskusi privat bagi perkumpulan intelektual.",
    biographicalRole:
      "Tidak jauh dari Gedung Rede- und Lesehalle deutscher Studenten (tempat Kafka pertama kali bertemu Max Brod pada 23 Oktober 1902 usai ceramah Brod tentang Schopenhauer), Café Louvre menjadi tempat berkumpul rutin Kafka, Max Brod, dan Felix Weltsch bersama kelompok murid-murid filsuf Franz Brentano yang dipimpin Emil Utitz dan Oskar Kraus. Doktrin psikologi deskriptif dan etika penilaian (Urteilslehre) Brentano menanamkan kerangka analitis yang tajam terhadap cara Kafka membedah struktur rasa bersalah dan persepsi batin.",
    connectedWorks: [
      "Beschreibung eines Kampfes (dialog malam melintasi Ferdinandstraße)",
      "Das Urteil (ambivalensi kata Urteil antara proposisi logis dan vonis pidana)",
      "Hochzeitsvorbereitungen auf dem Lande (Persiapan Pernikahan di Pedesaan, 1907)"
    ],
    walkingOrder: 5
  },
  {
    id: "landmark-06-landes-und-strafgericht",
    mapCode: "PRG-06",
    name: "Pengadilan Negeri & Pengadilan Pidana Praha",
    czechName: "Zemský a trestní soud v Praze",
    germanHistoricalName: "K.k. Landes- und Strafgericht in Prag (Karlsplatz)",
    yearsActive: "1 Oktober 1906 - 30 September 1907",
    district: "Nove Mesto",
    svgX: 598,
    svgY: 488,
    category: "pendidikan-hukum",
    historicalAddress:
      "Karlovo náměstí 1 / Spálená 2 (Karlsplatz Nr. 1, Ecke Brenntegasse), Nové Město, Praha",
    architecturalNote:
      "Kompleks kehakiman monumental berwarna oker kusam bekas biara dan balai kota Nové Město yang diperluas pada abad ke-19 menjadi labirin koridor batu dingin, ruang sidang berpanel gelap, gudang arsip bertumpuk hingga plafon, dan halaman penjara investigasi tertutup di belakang alun-alun terbesar Praha.",
    biographicalRole:
      "Di gedung inilah Dr. Franz Kafka menjalani masa magang yudisial wajib selama dua belas bulan penuh di bagian pidana dan perdata sebelum diizinkan melamar jabatan hukum profesional. Sebagai panitera muda tak bergaji, ia mencatat interogasi pencuri kecil, penipu bisnis, janda miskin yang digusur, serta terdakwa kejahatan kekerasan, menyaksikan dari jarak satu meja bagaimana bahasa formal undang-undang menggiling orang-orang awam yang kebingungan.",
    connectedWorks: [
      "Der Process (seluruh topografi kepaniteraan, ruang cambuk, dan interogasi K.)",
      "Ein Brudermord (Pembunuhan Saudara, 1917)",
      "Der Schlag ans Hoftor (Ketukan di Gerbang Halaman, 1917)"
    ],
    walkingOrder: 6
  },
  {
    id: "landmark-07-zum-schiff-niklasstrasse",
    mapCode: "PRG-07",
    name: "Apartemen Terobosan Sastra Zum Schiff",
    czechName: "Dům U Lodě (bývalá Mikulášská třída 36)",
    germanHistoricalName: "Wohnhaus 'Zum Schiff' (Niklasstraße Nr. 36)",
    yearsActive: "Mei 1907 - November 1913",
    district: "Josefov",
    svgX: 466,
    svgY: 208,
    category: "kediaman",
    historicalAddress:
      "Pařížská 36 / tepi utara bekas jalan Mikulášská menuju Jembatan Čechův (dahulu Niklasstraße Nr. 36, di lokasi sayap hotel modern dekat tepi Vltava), Josefov, Praha",
    architecturalNote:
      "Gedung apartemen lima lantai bergaya Art Nouveau / Secession megah karya arsitek Rudolf Koukola (selesai 1906-1907) dengan balkon besi tempa menghadap Sungai Vltava dan lereng hijau taman Letná. Gedung asli hancur akibat tembakan artileri pada hari-hari terakhir Pemberontakan Praha Mei 1945.",
    biographicalRole:
      "Kamar sempit di lantai paling atas gedung inilah saksi bisu kelahiran sastra modernis abad ke-20. Karena kamarnya terletak sebagai ruang penghubung menuju kamar mandi dan kamar tidur orang tuanya, Kafka hanya bisa menulis setelah tengah malam ketika seluruh penghuni terlelap. Pada malam 22 hingga 23 September 1912 pukul 22.00 hingga 06.00 pagi tanpa henti, ia menuntaskan Das Urteil; lalu antara November dan Desember 1912 di meja yang sama ia menulis Der Heizer dan Die Verwandlung.",
    connectedWorks: [
      "Das Urteil (Putusan, ditulis dalam satu malam 22-23 September 1912)",
      "Die Verwandlung (Metamorfosis, tata ruang tiga pintu kamar tidur Gregor Samsa!)",
      "Der Verschollene / Amerika (bab pertama Der Heizer dan draf awal 1912)"
    ],
    walkingOrder: 7
  },
  {
    id: "landmark-08-assicurazioni-generali",
    mapCode: "PRG-08",
    name: "Istana Assicurazioni Generali",
    czechName: "Palác Assicurazioni Generali",
    germanHistoricalName:
      "Direktionspalais der k.k. priv. Assicurazioni Generali (Wenzelsplatz Nr. 19)",
    yearsActive: "1 Oktober 1907 - 15 Juli 1908",
    district: "Nove Mesto",
    svgX: 644,
    svgY: 378,
    category: "kantor-asuransi",
    historicalAddress:
      "Václavské náměstí 19 / Jindřišská 1 (Wenzelsplatz Nr. 19, Ecke Heinrichsgasse), Nové Město, Praha",
    architecturalNote:
      "Gedung korporasi Neo-Barok monumental yang dibangun tahun 1895-1896 oleh Friedrich Ohmann dan Osvald Polívka, dihiasi patung Singa Bersayap Santo Markus lambang pelabuhan Adriatik Trieste-Venesia di atas atap kubah sudutnya, mencerminkan kapitalisme finansial kosmopolitan Kekaisaran Habsburg.",
    biographicalRole:
      "Pekerjaan berbayar pertama Kafka sebagai pegawai bantu bagian asuransi jiwa. Selama sembilan setengah bulan, rezim jam kerja ganda (08.00-18.00) di balik deretan meja kayu panjang menghancurkan waktu menulisnya hingga ia menyebut kantor itu sebagai tempat perbudakan sopan yang menyamar di balik kesantunan komersial.",
    connectedWorks: [
      "Die Verwandlung (alienasi pekerja komersial di bawah pengawasan kepala kantor)",
      "Der Verschollene (jaringan korporasi transnasional & ruang telegraf Hotel Occidental)",
      "Der Kaufmann (Sang Pedagang, dalam kumpulan Betrachtung, 1908)"
    ],
    walkingOrder: 8
  },
  {
    id: "landmark-09-auva-na-porici",
    mapCode: "PRG-09",
    name: "Kantor Asuransi Kecelakaan Buruh Kerajaan Bohemia (AUVA)",
    czechName: "Úrazová pojišťovna dělnická pro Čechy v Praze",
    germanHistoricalName:
      "Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen in Prag (Poříč Nr. 7)",
    yearsActive: "30 Juli 1908 - 1 Juli 1922",
    district: "Nove Mesto",
    svgX: 678,
    svgY: 236,
    category: "kantor-asuransi",
    historicalAddress:
      "Na Poříčí 7 (dahulu Poříč Nr. 7, Konskriptionsnummer 1075/II), Nové Město, Praha",
    architecturalNote:
      "Gedung administrasi lima lantai berfasad Neo-Renaisans akhir abad ke-19 karya arsitek Alfons Wertmüller dengan tangga utama melengkung berteralis besi, koridor berlantai teraso panjang, sistem lift berkas mekanis, dan ratusan ruang kerja pejabat yang dipenuhi rak arsip kayu tinggi.",
    biographicalRole:
      "Selama tepat empat belas tahun, gedung ini menjadi jangkar eksistensi siang hari Dr. Franz Kafka, tempat ia meniti karier dari Aushilfsbeamter hingga menjabat pangkat eksekutif senior Obersekretär. Jam kerja shift tunggal pukul 08.00 hingga 14.00 memungkinkannya tidur sore dan menulis sastra sepanjang malam, sementara ribuan laporan kecelakaan gergaji, tambang batu, dan mesin tekstil yang mengalir melewati mejanya menyuplai anatomi konkret bagi karya-karya besarnya.",
    connectedWorks: [
      "In der Strafkolonie (presisi mekanis mesin penyiksaan dari laporan keselamatan kerja)",
      "Der Process (struktur banding tanpa akhir & kantor-kantor kepaniteraan)",
      "Das Schloss (aparat sekretaris Klamm, Sordini, Bürgel, dan tumpukan berkas)"
    ],
    walkingOrder: 9
  },
  {
    id: "landmark-10-salon-berta-fanta-einhorn",
    mapCode: "PRG-10",
    name: "Salon Filsafat Berta Fanta di Rumah U Jednorožce",
    czechName: "Dům U Bílého jednorožce (Salon Berty Fantové)",
    germanHistoricalName:
      "Haus 'Zum weißen Einhorn' (Salon Berta Fanta, Altstädter Ring Nr. 17)",
    yearsActive: "1907 - 1915",
    district: "Stare Mesto",
    svgX: 550,
    svgY: 290,
    category: "salon-sastra",
    historicalAddress:
      "Staroměstské náměstí 17 / Celetná 1 (Altstädter Ring Nr. 17, tepat di seberang Gereja Týn), Staré Město, Praha",
    architecturalNote:
      "Rumah bangsawan kota berfondasi Romawi bawah tanah dengan fasad Barok Tinggi, portal batu berornamen patung kuda bertanduk satu (Unicorn) di atas apotek tua Einhorn-Apotheke milik suami Berta, apoteker Eduard Fanta.",
    biographicalRole:
      "Setiap Selasa malam di ruang tamu berpanel kayu lantai atas, Berta Fanta menyelenggarakan lingkaran diskusi filsafat paling bergengsi di Praha. Kafka hadir secara teratur membaca dan membedah Critique of Pure Reason karya Immanuel Kant, Phenomenology of Spirit karya Hegel, psikologi Franz Brentano, serta teori relativitas bersama Max Brod, Felix Weltsch, Hugo Bergmann (menantu Berta Fanta), fisikawan Philipp Frank, dan Albert Einstein yang kerap bermain biola di salon ini semasa menjabat guru besar fisika di Praha tahun 1911-1912.",
    connectedWorks: [
      "Zürauer Aphorismen (epistemologi batas bahasa, ruang, dan kebenaran)",
      "Forschungen eines Hundes (Penyelidikan Seekor Anjing, parodi metode ilmiah murni)",
      "Von den Gleichnissen (Tentang Parabel-Parabel, 1922)"
    ],
    walkingOrder: 10
  },
  {
    id: "landmark-11-obcanska-plovarna-moldau",
    mapCode: "PRG-11",
    name: "Sekolah Renang Sipil Tepi Barat Sungai Vltava",
    czechName: "Občanská plovárna na Malé Straně",
    germanHistoricalName:
      "K.k. Civilschwimmschule an der Moldau (Unterhalb der Chotekschen Anlagen)",
    yearsActive: "1895 - 1920",
    district: "Mala Strana",
    svgX: 334,
    svgY: 182,
    category: "sanatorium-peristirahatan",
    historicalAddress:
      "Kosárkovo nábřeží 1 (Tepi barat Sungai Vltava di kaki tebing Taman Chotek / Letná), Malá Strana, Praha",
    architecturalNote:
      "Bangunan klasikis putih satu lantai berkolonade Dorik tahun 1840 yang menghadap rakit-rakit kayu terapung di atas aliran deras Sungai Vltava, dilengkapi kabin ganti papan pinus, tambatan perahu dayung ramping (Seelenverkäufer), dan pelataran berjemur.",
    biographicalRole:
      "Berlawanan dengan mitos populer tentang Kafka yang pasif secara fisik, ia adalah perenang tangguh, pendayung perahu kayu solo di jeram bendungan Vltava, dan praktisi senam harian tanpa busana sistem J. P. Müller. Di sekolah renang inilah remaja dan pemuda Kafka menemukan kebebasan jasmani dari himpitan kota batu, sekaligus mengalami luka rasa malu tubuh kurusnya saat harus berganti pakaian bersama sang ayah yang bertubuh raksasa di bilik kayu yang sama.",
    connectedWorks: [
      "Brief an den Vater (adegan perbandingan tubuh telanjang ayah dan anak di bilik renang)",
      "Der große Schwimmer (Sang Perenang Agung, fragmen buku harian 1920)",
      "Das Urteil (lompatan atletis Georg Bendemann sebagai pesenam ulung dari jembatan ke sungai)"
    ],
    walkingOrder: 11
  },
  {
    id: "landmark-12-cafe-savoy-jiddisches-theater",
    mapCode: "PRG-12",
    name: "Café Savoy & Panggung Teater Yiddi Timur",
    czechName: "Kavárna Savoy (Kozí plácek)",
    germanHistoricalName: "Café Savoy am Ziegenplatz (Jiddische Schauspielertruppe)",
    yearsActive: "Oktober 1911 - Januari 1912",
    district: "Josefov",
    svgX: 534,
    svgY: 194,
    category: "salon-sastra",
    historicalAddress:
      "Kozí plácek 8 / Vězeňská 9 (Ziegenplatz Nr. 8, Konskriptionsnummer 915/I), perbatasan Josefov dan Staré Město, Praha",
    architecturalNote:
      "Kafe sederhana kelas pekerja di sudut lapangan kambing tua yang berasap tebal rokok murah, dilengkapi panggung papan darurat rendah di ujung ruangan tanpa tirai beludru mewah maupun tata lampu teater modern.",
    biographicalRole:
      "Antara Oktober 1911 dan awal 1912, Kafka menghadiri lebih dari dua puluh pertunjukan kelompok sandiwara Yahudi Eropa Timur dari Lemberg dan Warsawa pimpinan aktor karismatik Jizchak Löwy di kafe ini. Perjumpaan dengan bahasa Yiddi hidup, nyanyian melodrama keluarga Yahudi Galisia, dan dongeng Hasidim mengguncang kesadaran identitas Kafka yang sebelumnya terasing dalam asimilasi Jerman borjuis, mendorongnya mempelajari sejarah sastra Yahudi dan menyampaikan pidato terkenal Rede über die jiddische Sprache pada Februari 1912.",
    connectedWorks: [
      "Rede über die jiddische Sprache (Pidato tentang Bahasa Yiddi, 18 Februari 1912)",
      "Tagebücher 1911 (manifesto tentang 'Sastra Kecil' / Kleine Literatur, 25 Desember 1911)",
      "Das Urteil (gestur dramatis ekspresif keluarga dan sosok sahabat di Rusia)"
    ],
    walkingOrder: 12
  },
  {
    id: "landmark-13-cafe-arco-prager-kreis",
    mapCode: "PRG-13",
    name: "Café Arco: Markas Intelektual Lingkar Praha",
    czechName: "Kavárna Arco",
    germanHistoricalName: "Café Arco (Hibernergasse Nr. 16, Ecke Pflastergasse)",
    yearsActive: "1908 - 1923",
    district: "Nove Mesto",
    svgX: 706,
    svgY: 268,
    category: "salon-sastra",
    historicalAddress:
      "Dlážděná 6 / Hybernská 16 (Hibernergasse Nr. 16, dekat Stasiun Kereta Staatsbahnhof / Masarykovo nádraží), Nové Město, Praha",
    architecturalNote:
      "Kafe sudut bergaya fungsionalis awal abad ke-20 karya arsitek Jan Kotěra (dibuka 1907) dengan kubah kaca patri geometris, meja marmer bundar, rak ratusan surat kabar Eropa Tengah, dan aula berlangit-langit terang hanya beberapa ratus meter dari kantor AUVA Kafka.",
    biographicalRole:
      "Kafe ini merupakan pusat gravitasi generasi sastrawan ekspresionis dan jurnalis Praha yang dijuluki Karl Kraus secara satir sebagai 'Arconauten': Max Brod, Franz Werfel, Egon Erwin Kisch, Willy Haas, Otto Pick, Johannes Urzidil, dan Ernst Polak. Di meja-meja marmer Café Arco pula Kafka pertama kali berpapasan secara sosial dengan jurnalis dan penerjemah Ceko berbakat, Milena Jesenská (saat itu istri Ernst Polak), yang kelak menerjemahkan karya-karya pertamanya ke bahasa Ceko pada 1920.",
    connectedWorks: [
      "Briefe an Milena (Surat-Surat kepada Milena, 1920)",
      "Ein Hungerkünstler (dialog kritis tentang publik tontonan metropolitan)",
      "Josefine, die Sängerin oder Das Volk der Mäuse (1924)"
    ],
    walkingOrder: 13
  },
  {
    id: "landmark-14-oppeltuv-dum",
    mapCode: "PRG-14",
    name: "Rumah Keluarga Oppeltův Dům & Kamar Mandiri Bílkova",
    czechName: "Oppeltův dům",
    germanHistoricalName:
      "Oppelt-Haus (Altstädter Ring Nr. 5, Ecke Niklasstraße) & Ausweichzimmer Bilekgasse 10",
    yearsActive: "November 1913 - Agustus 1914 & 1918 - 1923",
    district: "Stare Mesto",
    svgX: 504,
    svgY: 226,
    category: "kediaman",
    historicalAddress:
      "Staroměstské náměstí 5 / Pařížská 1 (Altstädter Ring Nr. 5, Konskriptionsnummer 934/I; serta kamar sewa mandiri dekatnya di Bílkova 10 / Bilekgasse 10 tahun 1915-1916), Staré Město, Praha",
    architecturalNote:
      "Gedung sudut klasikis akhir yang elegan dengan fasad lengkung bundar dan menara kubah sudut menatap lurus ke Alun-Alun Kota Tua serta patung Jan Hus. Berbeda dengan apartemen Zum Schiff di seberangnya yang hancur pada 1945, Oppeltův dům tetap berdiri utuh hingga hari ini.",
    biographicalRole:
      "Keluarga Kafka pindah ke lantai teratas gedung ini pada November 1913, namun kebisingan lift dan cengkeraman keluarga mendorong Franz bolak-balik melarikan diri ke kamar sewaan pertamanya sendiri beberapa blok di utara pada Bílkova 10 (1915-1916) setelah kakak iparnya berangkat perang. Ketika penyakit tuberkulosis memaksanya kembali ke perawatan orang tua antara 1918 dan 1923, kamar menghadap jalan Pařížská di Oppeltův dům menjadi markas sunyi sebelum keberangkatan terakhirnya ke Berlin.",
    connectedWorks: [
      "Der Process (ditulis mulai Agustus 1914 segera sesudah pembatalan pertunangan Berlin)",
      "In der Strafkolonie (ditulis selama cuti kantor Oktober 1914)",
      "Erstes Leid & Forschungen eines Hundes (periode 1921-1922)"
    ],
    walkingOrder: 14
  },
  {
    id: "landmark-15-zlata-ulicka-22",
    mapCode: "PRG-15",
    name: "Pondok Alkemis Gang Emas Nomor 22",
    czechName: "Zlatá ulička čp. 22",
    germanHistoricalName: "Alchimistengasse Nr. 22 (Goldenes Gässchen auf dem Hradschin)",
    yearsActive: "Akhir November 1916 - Maret 1917",
    district: "Hradcany",
    svgX: 252,
    svgY: 126,
    category: "kediaman",
    historicalAddress:
      "Zlatá ulička u Daliborky 22, Pražský hrad (Alchimistengasse Nr. 22), Hradčany, Praha",
    architecturalNote:
      "Rumah mungil selebar satu kamar yang ditempelkan langsung ke ceruk lengkungan dinding benteng pertahanan utara Kastil Praha dari akhir abad ke-16 (dibangun bagi prajurit penjaga gerbang Kaisar Rudolf II). Pintunya begitu rendah hingga Kafka yang bertinggi 182 cm harus sedikit menunduk, dengan jendela belakang menatap jurang curam parit Jelení příkop (Hirschgraben).",
    biographicalRole:
      "Disewa secara diam-diam oleh adik kesayangannya, Ottla Kafka, agar sang kakak memiliki tempat persembunyian menulis yang mutlak hening setiap petang seusai pulang kantor. Setiap sore musim dingin bersalju 1916-1917, Kafka mendaki bukit Hradčany sementara Ottla sudah menyalakan tungku kayu kecil dan menyiapkan makan malam vegetarian. Di ruang sempit serupa sel pertapa inilah meledak masa produktivitas cerita pendek paling memesona dalam hidup Kafka.",
    connectedWorks: [
      "Ein Landarzt (Seorang Dokter Desa, musim dingin 1916-1917)",
      "Auf der Galerie (Di Galeri), Schakale und Araber (Jakal dan Orang Arab)",
      "Beim Bau der Chinesischen Mauer & Der Jäger Gracchus (Pemburu Gracchus)"
    ],
    walkingOrder: 15
  },
  {
    id: "landmark-16-katedrala-sv-vita-hradcany",
    mapCode: "PRG-16",
    name: "Katedral Santo Vitus & Kanselari Bukit Hradčany",
    czechName: "Katedrála svatého Víta a Hradčanské náměstí",
    germanHistoricalName:
      "Veitsdom und k.k. Statthalterei-Kanzleien auf dem Hradschin",
    yearsActive: "1904 - 1922 (Jalur Jalan Malam & Observasi Arsitektur)",
    district: "Hradcany",
    svgX: 178,
    svgY: 156,
    category: "pendidikan-hukum",
    historicalAddress:
      "III. nádvoří Pražského hradu & Hradčanské náměstí (Hradschiner Platz), puncak bukit barat Sungai Vltava, Hradčany, Praha",
    architecturalNote:
      "Siluet raksasa menara-menara penopang layang Gotik hitam Katedral Santo Vitus (dimulai oleh Peter Parler abad ke-14 dan sedang dirampungkan bagian baratnya semasa hidup Kafka) yang menjulang di tengah hamparan istana memanjang tempat berkantornya Gubernur Kekaisaran (Statthalterei) dan kanselari gerejawi.",
    biographicalRole:
      "Dari setiap sudut Kota Tua di lembah timur sungai, mata Kafka sehari-hari tertuju pada kompleks benteng memanjang di atas bukit berkabut di seberang sungai: bukan kastil dongeng romantis berujung runcing tunggal, melainkan deretan gedung administrasi berjendela ratusan yang tampak mengawasi seluruh kota di bawahnya.",
    connectedWorks: [
      "Der Process (Bab IX: 'Im Dom' / Di Katedral, khotbah Pastor Penjara tentang Vor dem Gesetz)",
      "Das Schloss (siluet Kastil yang dari jauh tampak agung namun dari dekat berupa deretan rumah rendah kusam)",
      "Ein altes Blatt (Sehelai Lembar Tua, halaman istana kekaisaran)"
    ],
    walkingOrder: 16
  },
  {
    id: "landmark-17-palac-schonborn-blutsturz",
    mapCode: "PRG-17",
    name: "Istana Schönborn: Malam Pendarahan Paru Pertama",
    czechName: "Schönbornův palác",
    germanHistoricalName: "Schönborn-Palais (Marktgasse Nr. 15, Kleinseite)",
    yearsActive: "Maret 1917 - akhir Agustus 1917",
    district: "Mala Strana",
    svgX: 228,
    svgY: 274,
    category: "kediaman",
    historicalAddress:
      "Tržiště 15 (Marktgasse Nr. 15, Konskriptionsnummer 365/III, kini Kedutaan Besar Amerika Serikat), Malá Strana, Praha",
    architecturalNote:
      "Istana bangsawan Barok Awal berlantai tinggi dengan empat halaman dalam dan taman teras bertingkat yang memanjat lereng bukit Petřín hingga paviliun gloriette karya Giovanni Battista Alliprandi. Sayangnya, kamar sewaan Kafka di sayap samping sangat tinggi, lembap, dan nyaris mustahil dihangatkan saat kelangkaan batu bara perang.",
    biographicalRole:
      "Sebulan setelah bertunangan untuk kedua kalinya dengan Felice Bauer pada Juli 1917, pada dini hari pukul empat tanggal 12 menjelang 13 Agustus 1917 di kamar dingin Istana Schönborn ini, Kafka terbangun merasakan semburan cairan hangat memenuhi tenggorokannya: pendarahan paru hebat pertama (Blutsturz) selama sepuluh menit lebih. Pada 4 September 1917 Prof. Gottlieb Pick mengonfirmasi tuberkulosis laring-paru; Kafka menafsirkannya sebagai 'putusan pengadilan darah' yang membebaskannya dari pernikahan borjuis namun memulai hitung mundur tujuh tahun menuju kematian.",
    connectedWorks: [
      "Briefe an Felice (surat-surat perpisahan akhir musim gugur 1917)",
      "Tagebücher Agustus-September 1917 ('luka paru-paru sebagai lambang luka batin')",
      "Ein Landarzt (firaset profetik tentang luka mematikan yang sudah ia tulis beberapa bulan sebelumnya!)"
    ],
    walkingOrder: 17
  },
  {
    id: "landmark-18-zurau-sirem-aphorismen",
    mapCode: "PRG-18",
    name: "Rumah Pertanian Siřem (Zürau): Suaka Aforisme",
    czechName: "Statek v Siřemi čp. 34",
    germanHistoricalName: "Bauerngut Zürau Nr. 34 (Bezirk Podersam, Nordwestböhmen)",
    yearsActive: "12 September 1917 - 29 April 1918",
    district: "Luar Praha",
    svgX: 848,
    svgY: 112,
    category: "sanatorium-peristirahatan",
    historicalAddress:
      "Siřem čp. 34, Blšany u Podbořan (dahulu Zürau Nr. 34 bei Flöhau, Bezirk Podersam), kawasan perkebunan hop tanah merah Bohemia Barat Laut (Inset Peta Eropa Tengah)",
    architecturalNote:
      "Rumah pertanian desa sederhana dua lantai di dekat alun-alun kecil menghadap gereja barok desa dan perbukitan ladang hop, tempat Ottla Kafka mengelola lahan pertanian milik kakak ipar mereka, Karl Hermann.",
    biographicalRole:
      "Menolak masuk sanatorium medis tertutup, Kafka mengambil cuti panjang ke desa Zürau yang sunyi bersama Ottla dan menyebut delapan bulan ini kepada Milena dan Max Brod sebagai masa paling damai dan mungkin paling bahagia dalam hidupnya. Di tengah malam-malam penuh gemerisik tikus rumah ('bangsa nokturnal kecil'), ia berhenti menulis fiksi naratif panjang dan menyalin 109 butir renungan filosofis-teologis bernomor di atas carik-carik kertas terpisah dari dua buku catatan oktavo biru: Zürauer Aphorismen.",
    connectedWorks: [
      "Betrachtungen über Sünde, Leid, Hoffnung und den wahren Weg (109 Aforisme Zürau, 1917-1918)",
      "Das Schweigen der Sirenen (Keheningan Para Siren, Oktober 1917)",
      "Die Wahrheit über Sancho Pansa & Prometheus (1917-1918)"
    ],
    walkingOrder: 18
  },
  {
    id: "landmark-19-berlin-steglitz-dora-diamant",
    mapCode: "PRG-19",
    name: "Kediaman Kemerdekaan Akhir di Berlin-Steglitz",
    czechName: "Berlínské útočiště v Steglitzu",
    germanHistoricalName:
      "Wohnungen Berlin-Steglitz (Miquelstraße 8 & Grunewaldstraße 13, Villa Seifert)",
    yearsActive: "24 September 1923 - 17 Maret 1924",
    district: "Luar Praha",
    svgX: 882,
    svgY: 214,
    category: "kediaman",
    historicalAddress:
      "Miquelstraße 8, lalu sejak 15 November 1923 di Grunewaldstraße 13 (Villa Seifert), serta bulan terakhir di Heidestraße 25-26 (Zehlendorf), Berlin-Steglitz, Republik Weimar Jerman (Inset Peta Eropa Tengah)",
    architecturalNote:
      "Vila taman pinggiran kota dua lantai bergaya Wilhelmine dikelilingi pepohonan rindang kawasan hijau Steglitz dekat Kebun Raya Berlin, disewakan oleh janda penulis Hermann Seifert di tengah puncak krisis hiperinflasi mata uang Reichsmark musim dingin 1923.",
    biographicalRole:
      "Pada usia empat puluh tahun, setelah jatuh cinta kepada pengajar muda Yahudi Hasidim asal Polandia berusia 25 tahun, Dora Diamant, di tepi Laut Baltik (Müritz, Juli 1923), Kafka akhirnya berhasil memutus tali pusar kota Praha dan tinggal mandiri di Berlin. Meski diterpa kelangkaan batu bara, harga sepotong roti yang melambung miliaran Mark, dan demam tuberkulosis tinggi, ia menghadiri kuliah Talmud di Hochschule für die Wissenschaft des Judentums, menulis Der Bau, serta membakar sekitar dua puluh buku catatan lamanya di tungku atas permintaannya sendiri di hadapan Dora.",
    connectedWorks: [
      "Der Bau (Liang, musim dingin 1923-1924)",
      "Eine kleine Frau (Seorang Perempuan Mungil, Oktober 1923)",
      "Josefine, die Sängerin oder Das Volk der Mäuse (karya terakhir, Maret 1924)"
    ],
    walkingOrder: 19
  },
  {
    id: "landmark-20-sanatorium-kierling-wafat",
    mapCode: "PRG-20",
    name: "Sanatorium Dr. Hoffmann di Kierling: Kamar Terakhir",
    czechName: "Sanatorium Dr. Hoffmanna v Kierlingu u Vídně",
    germanHistoricalName:
      "Sanatorium Dr. Hugo Hoffmann, Kierling bei Klosterneuburg (Niederösterreich)",
    yearsActive: "19 April 1924 - 3 Juni 1924",
    district: "Luar Praha",
    svgX: 904,
    svgY: 324,
    category: "sanatorium-peristirahatan",
    historicalAddress:
      "Hauptstraße 187, Kierling, A-3400 Klosterneuburg bei Wien, Austria Hilir (Inset Peta Eropa Tengah)",
    architecturalNote:
      "Vila sanatorium swasta kecil dua lantai bercat kuning pucat di lembah Hutan Wina (Wienerwald) dengan balkon kayu terbuka di lantai dua tempat ranjang pasien didorong menghadap taman bunga musim semi yang rimbun.",
    biographicalRole:
      "Ketika tuberkulosis menyebar ganas menggerogoti katup laringnya (Kehlkopftuberkulose) hingga menelan seteguk air pun menimbulkan nyeri bagai tertelan pecahan kaca dan suaranya nyaris hilang, Kafka dipindahkan dari Klinik Prof. Hajek di Wina ke sanatorium tenang ini. Dirawat penuh kasih setiap jam oleh Dora Diamant dan sahabat mudanya mahasiswa kedokteran Robert Klopstock, ia berkomunikasi melalui 'lembar-lembar percakapan' tertulis (Gesprächsblätter) dan meneteskan air mata sembari mengoreksi cetak coba Ein Hungerkünstler sebelum mengembuskan napas terakhir pada Selasa siang, 3 Juni 1924, genap sebulan sebelum ulang tahunnya ke-41.",
    connectedWorks: [
      "Gesprächsblätter aus Kierling (Lembar-Lembar Percakapan Bisu Kierling, April-Juni 1924)",
      "Ein Hungerkünstler (koreksi cetak coba penerbit Die Schmiede di ranjang kematian)",
      "Josefine, die Sängerin (metafora seniman yang suaranya kian meredup menuju keheningan)"
    ],
    walkingOrder: 20
  }
];
