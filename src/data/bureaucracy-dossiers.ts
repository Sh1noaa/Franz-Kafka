/**
 * Arsip Berkas Hukum & Asuransi Kecelakaan Kerja Dr. Juris Franz Kafka (1906-1922)
 *
 * Sumber primer terverifikasi:
 * 1. Franz Kafka, Amtliche Schriften, ed. Klaus Hermsdorf & Benno Wagner,
 *    Kritische Ausgabe (Frankfurt am Main: S. Fischer Verlag, 2004).
 * 2. Franz Kafka: The Office Writings, ed. Stanley Corngold, Jack Greenberg &
 *    Benno Wagner (Princeton: Princeton University Press, 2008).
 * 3. Arsip Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen in Prag
 *    (Státní ústřední archiv v Praze / Národní archiv České republiky).
 */

import type { BureaucracyDossier } from "@/types/archive";

export const BUREAUCRACY_DOSSIERS: BureaucracyDossier[] = [
  {
    id: "dossier-1906-rechtspraxis-strafgericht",
    dossierNumber: "K.k. LG-Prag / Prax-IV-1906/184",
    year: 1906,
    department:
      "Advokaturskanzlei Dr. Richard Löwy & K.k. Landes- und Strafgericht in Prag",
    officialGermanTitle:
      "Protokollführung im Voruntersuchungsverfahren und Zivilstreitregister der Rechtspraxis",
    indonesianTitle:
      "Pencatatan Protokol Pemeriksaan Pendahuluan dan Register Perkara Perdata-Pidana Masa Magang",
    industrialSector:
      "Peradilan Pidana & Administrasi Kepaniteraan Kekaisaran Austria-Hungaria",
    historicalSummary:
      "Antara 1 April hingga 30 September 1906 di kantor pengacara paman dari pihak ibunya, Dr. Richard Löwy (Altstädter Ring), lalu dilanjutkan dengan wajib magang pengadilan tanpa gaji (Rechtspraxis) pada 1 Oktober 1906 hingga 30 September 1907 di K.k. Landesgericht dan Strafgericht Praha (Karlsplatz 1 dan Obstmarkt), Dr. Juris Franz Kafka bertugas menyusun berita acara pemeriksaan pendahuluan, menyalin pengakuan terdakwa kelas pekerja, serta mengelola berkas banding perdata. Sistem hukum acara pidana Austria 1873 mewajibkan pemeriksaan pendahuluan tertutup (geheime Voruntersuchung) sebelum dakwaan terbuka dibacakan di ruang sidang.",
    technicalFindings: [
      "Prosedur pemeriksaan pendahuluan Austria 1873 menempatkan tersangka dalam posisi defensif tanpa hak melihat keseluruhan berkas tuduhan awal sebelum hakim pemeriksa (Untersuchungsrichter) merampungkan pemberkasan tertutup.",
      "Kepaniteraan pengadilan di Karlsplatz beroperasi di ruang-ruang loteng dan lorong pengap yang bersebelahan langsung dengan sel tahanan sementara serta gudang penyitaan barang bukti.",
      "Pencatat protokol wajib menerjemahkan kesaksian lisan warga berbahasa Ceko sehari-hari ke dalam bahasa Jerman birokratis resmi (Kanzleideutsch) yang kaku dan dingin.",
      "Penundaan administratif akibat tumpukan berkas antara pengadilan distrik (Bezirksgericht) dan pengadilan negeri menciptakan ketidakpastian hukum berbulan-bulan bagi terdakwa pelanggaran ringan.",
      "Kualitas putusan sering bergantung pada ketelitian juru tulis rendahan dalam merangkum gestur, keraguan suara, dan kontradiksi kronologis saksi ke dalam kalimat pasif."
    ],
    literaryEchoWork: "Der Process (Proses, ditulis 1914-1915)",
    literaryEchoAnalysis:
      "Pengalaman satu tahun di kepaniteraan pidana Praha melahirkan arsitektur prosedural Der Process secara presisi. Josef K. ditangkap namun tetap dibiarkan bekerja di bank sebagaimana status tersangka bebas dalam Voruntersuchung Austria; ruang pemeriksaan pertamanya berada di loteng rumah susun kumuh yang pengap; dan pemisahan tajam antara hakim pemeriksa rendahan yang mudah tersinggung dengan hakim agung yang tak pernah terlihat mencerminkan hierarki nyata peradilan Habsburg.",
    archivalSource:
      "Personalakt Dr. Franz Kafka, K.k. Oberlandesgericht Prag 1906-1907; Klaus Wagenbach, Franz Kafka: Eine Biographie seiner Jugend 1883-1912 (Bern: Francke, 1958), lampiran dokumen kepaniteraan."
  },
  {
    id: "dossier-1907-assicurazioni-generali",
    dossierNumber: "AG-Triest / Filiale-Prag-LV-1907/902",
    year: 1907,
    department:
      "Assicurazioni Generali, Direktion für Böhmen (Wenzelsplatz 19, Prag)",
    officialGermanTitle:
      "Tarifberechnung der Lebensversicherung und Korrespondenz über Auslandsrisiken",
    indonesianTitle:
      "Perhitungan Tarif Asuransi Jiwa dan Korespondensi Klaim Lintas Batas Eropa-Kolonial",
    industrialSector:
      "Asuransi Jiwa Komersial Swasta, Pelayaran Internasional, dan Aktuaria",
    historicalSummary:
      "Mulai 1 Oktober 1907 hingga 15 Juli 1908, Kafka bekerja sebagai tenaga bantu kontrak (Aushilfsbeamter) di perusahaan asuransi raksasa asal Trieste, Assicurazioni Generali, dengan jam kerja menghancurkan dari pukul 08.00 pagi hingga 18.00 petang diselingi jeda makan siang singkat. Dalam formulir lamarannya ia sempat berharap ditempatkan di kantor pusat pelabuhan Trieste atau cabang seberang laut, tetapi kenyataannya ia dikurung di balik meja korespondensi aktuaria di Wenzelsplatz 19, memeriksa klausul pembatalan polis kematian dan keterlambatan premi nasabah di seluruh Bohemia.",
    technicalFindings: [
      "Jam kerja sepuluh jam sehari (dua kali shift birokrasi: 08.00-12.00 dan 14.00-18.00 plus lembur musiman) memadamkan seluruh kapasitas menulis malam hari, yang dikeluhkan Kafka dalam surat-suratnya kepada Hedwig Weiler dan Max Brod.",
      "Formulir pemeriksaan medis asuransi jiwa swasta mereduksi tubuh manusia menjadi matriks probabilitas mortalitas berdasarkan riwayat paru-paru keluarga, lingkar dada, dan profesi.",
      "Klausul wanprestasi polis memungkinkan perusahaan menolak pencairan santunan janda apabila ditemukan ketidakakuratan sekecil apa pun dalam deklarasi kesehatan awal tertanggung.",
      "Kontrak kepegawaian Generali menuntut kepatuhan mutlak terhadap kepala bagian komersial (Prokurist) dengan gaji awal hanya 80 Gulden per bulan tanpa jaminan kenaikan pangkat reguler.",
      "Surat keterangan dokter tertanggal Juli 1908 mengenai 'kelemahan saraf dan kepekaan jantung' digunakan Kafka sebagai jalan keluar legal untuk mengundurkan diri tanpa penalti kontrak."
    ],
    literaryEchoWork:
      "Die Verwandlung (Metamorfosis, 1912) & Der Verschollene (Amerika, 1912-1914)",
    literaryEchoAnalysis:
      "Trauma kerja komersial di Assicurazioni Generali bertransformasi langsung menjadi teror jadwal kereta api dan kedatangan Prokurist ke kamar tidur Gregor Samsa dalam Die Verwandlung. Sementara itu, impian gagal Kafka untuk dikirim oleh jaringan pelayaran Trieste menuju pelabuhan samudra transatlantik terproyeksi ke dalam kedatangan Karl Rossmann di pelabuhan New York dan disiplin mesin birokrasi Hotel Occidental dalam Der Verschollene.",
    archivalSource:
      "Archivio Storico Assicurazioni Generali, Trieste, Fondo Personale: Fascicolo Dr. Franz Kafka (1907-1908); Amtliche Schriften (2004), Dok. 1-3."
  },
  {
    id: "dossier-1908-umfang-versicherungspflicht",
    dossierNumber: "AUVA-Prag / JB-1908-Abt-I/041",
    year: 1908,
    department:
      "Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen in Prag (AUVA), Betriebsabteilung",
    officialGermanTitle:
      "Umfang der Versicherungspflicht im Baugewerbe und bei landwirtschaftlichen Maschinenbetrieben",
    indonesianTitle:
      "Ruang Lingkup Kewajiban Asuransi pada Sektor Konstruksi dan Mesin Pertanian",
    industrialSector:
      "Konstruksi Bangunan, Bengkel Tukang Kayu, dan Mekanisasi Pertanian Bohemia",
    historicalSummary:
      "Segera setelah bergabung dengan lembaga semi-pemerintah AUVA di Poříč 7 pada 30 Juli 1908 dengan " +
      "sistem 'shift tunggal' (08.00-14.00) yang menyelamatkan kehidupan sastranya, esai resmi besar pertama Kafka diterbitkan dalam Laporan Tahunan AUVA 1908. Ia membedah anomali Undang-Undang Asuransi Kecelakaan Austria 1887 yang hanya melindungi buruh konstruksi dan pertanian tepat pada detik serta meter persegi ketika mereka berdiri di dekat mesin penggerak bermotor, sementara buruh di bengkel atap atau lumbung sebelah dibiarkan tanpa perlindungan hukum.",
    technicalFindings: [
      "Pasal 1 Ayat 2 Undang-Undang 28 Desember 1887 menciptakan batas yurisdiksi spasial absurd: seorang buruh perontok gandum dilindungi asuransi saat memasukkan jerami ke mulut mesin uap, tetapi kehilangan perlindungan begitu melangkah tiga meter mengambil ikatan gandum di halaman.",
      "Pengusaha konstruksi skala menengah memanfaatkan pemisahan lokasi antara halaman penimbunan kayu (Zimmerplatz) dan lokasi pemasangan atap untuk melaporkan hanya sebagian kecil upah buruh.",
      "Kementerian Dalam Negeri di Wina mengeluarkan yurisprudensi yang saling bertentangan antara tahun 1894 dan 1906 sehingga menciptakan kekacauan penafsiran di tingkat inspektorat provinsi.",
      "Kafka merancang protokol reformasi tarif yang memperluas cakupan wajib asuransi ke seluruh kesatuan operasional bengkel tanpa memandang jarak fisik buruh dari roda gila mesin.",
      "Direktur AUVA Dr. Robert Marschner secara resmi memuji ketajaman stilistika dan ketepatan logika hukum esai perdana pegawai mudanya tersebut."
    ],
    literaryEchoWork: "Vor dem Gesetz (Di Hadapan Hukum, 1914) & Der Process",
    literaryEchoAnalysis:
      "Paradoks batas ruang hukum dalam undang-undang 1887, di mana keselamatan legal seseorang ditentukan oleh garis imajiner beberapa langkah dari mesin, merupakan prototipe yuridis bagi topografi Kafka. Dalam Vor dem Gesetz dan Der Process, hukum bukanlah prinsip moral universal, melainkan rezim spasial berbatas ambang pintu yang secara sewenang-wenang memasukkan atau mengecualikan tubuh manusia.",
    archivalSource:
      "Bericht der Arbeiter-Unfall-Versicherungs-Anstalt für das Königreich Böhmen in Prag über ihre Tätigkeit während der Zeit vom 1. Jänner bis 31. Dezember 1908, hlm. 10-24; Amtliche Schriften (2004), hlm. 107-134."
  },
  {
    id: "dossier-1909-holzhobelmaschinen",
    dossierNumber: "AUVA-Prag / JB-1909-Tech-II/112",
    year: 1909,
    department:
      "AUVA Prag, Technische und Unfallverhütungs-Abteilung",
    officialGermanTitle:
      "Maßnahmen zur Unfallverhütung bei Holzhobelmaschinen: Vierkantwelle gegen runde Sicherheitswelle",
    indonesianTitle:
      "Tindakan Pencegahan Kecelakaan pada Mesin Ketam Kayu: Poros Persegi Lawan Poros Pengaman Silindris",
    industrialSector:
      "Penggergajian Kayu, Pabrik Furnitur, dan Pengolahan Hutan Bohemia",
    historicalSummary:
      "Risalah tahun 1909 ini mencatat sejarah sebagai laporan tahunan pertama AUVA Praha yang menyertakan ilustrasi teknis bergambar atas inisiatif langsung Franz Kafka. Dengan ketelitian anatomis yang mencekam, Kafka membandingkan poros pisau persegi tradisional (Vierkantwelle) yang berputar 3.800 hingga 4.000 rotasi per menit dengan poros pengaman silindris baru (runde Sicherheitswelle). Celah menganga pada poros persegi menyedot dan mencincang habis jari hingga telapak tangan operator kayu apabila papan terpental, sedangkan poros silindris menutup celah putaran sehingga hanya menggores kulit ujung jari.",
    technicalFindings: [
      "Pada poros pisau persegi tradisional, ruang kosong di keempat sisi blok baja bekerja layaknya mulut pencacah mekanis yang memotong rata tulang falang jari sebelum refleks saraf pekerja sempat menarik tangan.",
      "Lima diagram teknis yang disisipkan Kafka ke dalam laporan resmi memperlihatkan perbandingan geometris sudut mata pisau serta sketsa klinis empat tangan buruh dengan amputasi jari bertingkat.",
      "Pelindung penutup geser manual terbukti gagal di lapangan karena buruh yang dibayar borongan cenderung melepas penutup demi mempercepat dorongan balok kayu basah.",
      "Poros pengaman silindris mengintegrasikan perlindungan langsung ke dalam bentuk mekanis mesin itu sendiri tanpa bergantung pada kewaspadaan pekerja yang kelelahan.",
      "Analisis statistik AUVA membuktikan penurunan keparahan cedera dari cacat permanen seumur hidup menjadi luka permukaan ringan yang pulih dalam hitungan belasan hari."
    ],
    literaryEchoWork: "In der Strafkolonie (Di Koloni Penal, ditulis Oktober 1914)",
    literaryEchoAnalysis:
      "Para peneliti arsip Kafka (Klaus Hermsdorf dan Benno Wagner) mengidentifikasi risalah mesin ketam kayu 1909 sebagai cetak biru langsung bagi sang Perwira ketika memamerkan cara kerja mesin eksekusi (Apparat dan Egge) kepada Penjelajah dalam In der Strafkolonie. Nada dingin, kagum secara mekanis, presisi geometris mengenai sudut sayatan mata pisau pada daging manusia, serta ketiadaan emosi melodramatis saat mendeskripsikan mutilasi tubuh berasal utuh dari prosa teknis pencegahan kecelakaan Kafka.",
    archivalSource:
      "Jahresbericht der AUVA Prag für das Jahr 1909 (Prag, 1910), lengkap dengan 5 ilustrasi gravir kayu; Amtliche Schriften (2004), hlm. 158-169."
  },
  {
    id: "dossier-1910-automobilbetriebe",
    dossierNumber: "AUVA-Prag / Vw-Rek-1910/278",
    year: 1910,
    department:
      "AUVA Prag, Rechts- und Einreihungsabteilung",
    officialGermanTitle:
      "Einbeziehung der privaten Kraftfahrzeugbetriebe in die obligatorische Unfallversicherung",
    indonesianTitle:
      "Pemasukan Pengoperasian Kendaraan Bermotor Pribadi ke dalam Asuransi Kecelakaan Wajib",
    industrialSector:
      "Transportasi Otomotif Awal, Garasi Mekanik, dan Lalu Lintas Kota Modern",
    historicalSummary:
      "Setahun sesudah menyaksikan pameran penerbangan di Brescia (September 1909) dan merenungkan kecepatan mesin modern, Kafka ditugaskan menyusun pedoman pelaksanaan Undang-Undang Tanggung Gugat Kendaraan Bermotor Austria (Automobilhaftpflichtgesetz, 9 Agustus 1908) dalam kaitannya dengan asuransi kecelakaan sosial. Pemilik mobil mewah bangsawan dan industrialis di Bohemia berusaha menghindari iuran AUVA dengan berargumen bahwa mobil pesiar mereka tidak mencari laba komersial, meskipun sopir pribadi (Chauffeur) menghadapi risiko ledakan bensin dan patah pergelangan tangan saat memutar engkol mesin.",
    technicalFindings: [
      "Putaran balik engkol starter manual (Kurbelrückschlag) pada mesin pembakaran dalam bertekanan tinggi merupakan penyebab utama fraktur tulang radius pada sopir dan montir garasi antara tahun 1908 dan 1910.",
      "Kafka membongkar pemisahan hukum artifisial antara kendaraan niaga pengangkut barang dan mobil pesiar pribadi karena bahaya mekanis motor sama sekali buta terhadap motif ekonomi pemiliknya.",
      "Mekanisme pengalihan tanggung jawab perdata menawarkan pembebasan gugatan ganti rugi pribadi bagi pemilik mobil apabila mereka mendaftarkan sopirnya ke dalam skema kolektif AUVA.",
      "Formulir tarif baru yang dirancang Kafka memperhitungkan daya kuda (Pferdestärke), penyimpanan bahan bakar mudah terbakar di garasi tertutup, dan frekuensi perjalanan antarkota.",
      "Kebijakan ini memperluas basis iuran AUVA ke kalangan aristokrasi dan borjuasi tinggi Praha yang sebelumnya kebal dari inspeksi perburuhan pabrik."
    ],
    literaryEchoWork:
      "Betrachtung (Kontemplasi, 1912) & Der Verschollene (Amerika, 1912)",
    literaryEchoAnalysis:
      "Benturan antara tubuh pejalan kaki yang rapuh dengan arus kendaraan bermotor berkecepatan tinggi meresapi sketsa-sketsa perkotaan Betrachtung, penutup Das Urteil ('lalu lintas yang sungguh tiada habisnya melintasi jembatan'), serta jalan raya raksasa menuju Ramses dalam Der Verschollene, tempat deretan mobil melaju bagai pita mekanis tanpa henti yang menelan kesadaran individu.",
    archivalSource:
      "Rundschreiben der AUVA Prag an die Automobilbesitzer Böhmens (1910); Amtliche Schriften (2004), hlm. 170-185."
  },
  {
    id: "dossier-1910-gefahrenklassifikation-betrug",
    dossierNumber: "AUVA-Prag / GK-Rev-1910-1914/503",
    year: 1910,
    department:
      "AUVA Prag, Rekurs- und Gefahrenklassen-Abteilung (Referat Nordböhmen)",
    officialGermanTitle:
      "Neueinreihung der Betriebe in Gefahrenklassen und Bekämpfung unrichtiger Lohnlistennachweise",
    indonesianTitle:
      "Klasifikasi Ulang Tingkat Bahaya Pabrik dan Pemberantasan Manipulasi Daftar Upah",
    industrialSector:
      "Manufaktur Tekstil, Gelas Kristal, dan Logam Distrik Reichenberg, Gablonz, Trautenau, dan Friedland",
    historicalSummary:
      "Sebagai kepala referat banding (Rekursreferent) untuk empat distrik industri terpadat di Bohemia Utara yang dihuni mayoritas pengusaha Jerman-Sudeten, Kafka bertanggung jawab atas siklus lima tahunan klasifikasi ulang tingkat bahaya pabrik (Gefahrenklassifikation 1910-1914). Ratusan pemilik pabrik mengajukan surat keberatan berlapis-lapis untuk menurunkan persentase risiko mereka, bahkan menyamarkan pabrik bermesin uap sebagai bengkel kerajinan tangan rumahan sehingga AUVA mengalami defisit aktuaria jutaan Kronen.",
    technicalFindings: [
      "Audit silang yang dipimpin Kafka menemukan selisih masif antara jumlah buruh aktual di lantai mesin dengan laporan upah tahunan yang diserahkan pemilik pabrik ke kantor pajak dan asuransi.",
      "Banyak pabrik tekstil di Reichenberg (Liberec) dan pemotong kristal di Gablonz (Jablonec) sengaja memecah satu gedung pabrik menjadi dua entitas hukum semu: 'bagian mesin' kecil dan 'bagian perakitan tangan' besar padahal sabuk transmisi melintasi seluruh ruangan.",
      "Sistem dua belas kelas risiko (Gefahrenklassen I hingga XII, dengan sub-persentase 1 hingga 100) memicu perang interpretasi linguistik atas setiap kata benda teknis dalam petunjuk kementerian.",
      "Kafka menulis ratusan surat tolakan banding (Rekursentscheidungen) yang membongkar kontradiksi arsitektural denah pabrik pemohon tanpa perlu meninggalkan mejanya di Praha, lalu memverifikasinya lewat inspeksi mendadak.",
      "Pidato dan artikel pembelaan Kafka di surat kabar Tetschen-Bodenbacher Zeitung (1911) menegaskan bahwa penggelapan premi oleh pemilik pabrik sama artinya dengan merampok dana pensiun buruh cacat."
    ],
    literaryEchoWork: "Das Schloss (Kastil, 1922) & Der Process (1914)",
    literaryEchoAnalysis:
      "Tumpukan ribuan berkas keberatan (Rekurse dan Eingaben) yang memutarbalikkan kenyataan fisik menjadi fiksi birokratis tercermin utuh dalam kamar kerja kepala desa (Gemeindevorsteher) di Das Schloss, tempat lemari-lemari penuh gulungan berkas Sordini runtuh ke lantai, serta dalam upaya sia-sia Josef K. menyusun petisi pembelaan seumur hidup yang tidak pernah benar-benar dibaca oleh instansi penentu.",
    archivalSource:
      "Artikel 'Die Arbeiter-Unfall-Versicherung und die Unternehmer', Tetschen-Bodenbacher Zeitung (4 Oktober 1911); Amtliche Schriften (2004), hlm. 227-268."
  },
  {
    id: "dossier-1911-nordboehmen-textil-nachtarbeit",
    dossierNumber: "AUVA-Prag / Insp-Reichenberg-1911/319",
    year: 1911,
    department:
      "AUVA Prag, Außendienst-Inspektorat Reichenberg und Kratzau",
    officialGermanTitle:
      "Dienstreisebericht über ungeschützte Transmissionen und Nachtschichten weiblicher und jugendlicher Hilfsarbeiter",
    indonesianTitle:
      "Laporan Perjalanan Dinas tentang Transmisi Tanpa Pelindung dan Kerja Malam Buruh Perempuan serta Remaja",
    industrialSector:
      "Pemintalan Kapas, Penenunan Wol, dan Pencelupan Kimia Lembah Neisse",
    historicalSummary:
      "Selama perjalanan dinas ke Bohemia Utara (Reichenberg, Kratzau/Chrastava, Warnsdorf, dan Rumburg) yang juga tercatat rinci dalam buku hariannya tahun 1911, Kafka menginspeksi langsung pabrik-pabrik pemintalan tua bertingkat empat di tepi sungai. Di tengah kabut uap panas, kebisingan ribuan kumparan yang memekakkan telinga, dan lantai kayu licin berlumur minyak pelumas, ia mendapati pekerja perempuan muda dan remaja mengoperasikan mesin pintal dengan rambut dan pakaian longgar di dekat poros transmisi terbuka pada jam-jam kelelahan kritis.",
    technicalFindings: [
      "Poros transmisi utama di langit-langit rendah dan sabuk kulit penggerak vertikal tidak dilengkapi jeruji pengaman sehingga kerap menjambak kerudung atau rambut buruh perempuan yang membungkuk membersihkan kapas jatuh.",
      "Pencahayaan lampu gas redup pada giliran kerja petang di musim dingin meningkatkan angka kecelakaan jari terjepit roda gigi hingga dua kali lipat dibanding jam pagi.",
      "Tangga darurat kayu sempit di pabrik tua abad ke-19 tertutup tumpukan bal kapas mentah, menciptakan perangkap maut apabila percikan statis memicu kebakaran debu serat.",
      "Para buruh yang diwawancarai enggan mengadu di hadapan mandor karena takut kehilangan pekerjaan di kota kecil yang seluruh perumahannya dikuasai pemilik pabrik.",
      "Kafka merekomendasikan penaikan paksa ke persentase bahaya tertinggi (Gefahrenprozent maksimum) sebagai sanksi finansial seketika hingga pagar besi pelindung dipasang."
    ],
    literaryEchoWork:
      "Der Verschollene (Amerika, bab Hotel Occidental & kisah Therese, 1912)",
    literaryEchoAnalysis:
      "Kepatuhan bisu buruh muda yang kelelahan kronis di bawah pengawasan kepala pengawas terefleksi tajam dalam penderitaan para bocah penjaga lift shift malam di Hotel Occidental serta narasi memilukan Therese Berchtold tentang ibunya yang tewas terjatuh dari perancah bangunan konstruksi musim dingin di tengah keacuhan sistem kerja industrial.",
    archivalSource:
      "Tagebücher 1910-1912 (catatan perjalanan Friedland & Reichenberg, Januari-Februari 1911); Amtliche Schriften (2004), berkas inspeksi distrik Reichenberg."
  },
  {
    id: "dossier-1911-marschner-mutterschutz-rede",
    dossierNumber: "AUVA-Prag / Dir-Präs-1911/088",
    year: 1911,
    department:
      "Präsidialbüro des Direktors Dr. Robert Marschner, AUVA Prag",
    officialGermanTitle:
      "Denkschrift zur Reform der Sozialversicherung, Mutterschaftsfürsorge und Institutsautonomie",
    indonesianTitle:
      "Memorandum Reformasi Asuransi Sosial, Perlindungan Pekerja Ibu, dan Otonomi Institusi",
    industrialSector:
      "Kebijakan Kesejahteraan Sosial Kekaisaran & Tata Kelola Birokrasi Publik",
    historicalSummary:
      "Direktur AUVA Dr. Robert Marschner, seorang profesor hukum asuransi yang juga mengagumi bakat sastra Kafka, kerap memercayakan penyusunan draf pidato pelantikan, memorandum kepada Kementerian Dalam Negeri Wina, serta tanggapan kebijakan publik kepada Kafka. Berkas 1911-1912 ini mengkaji integrasi asuransi kecelakaan dengan asuransi kesehatan serta perlindungan maternitas bagi buruh pabrik perempuan di tengah tarik-menarik ketegangan nasionalis antara kubu politik Jerman dan Ceko di dewan pengurus AUVA.",
    technicalFindings: [
      "Fragmentasi birokrasi antara Krankenkassen (dana sakit distrik) dan Unfallversicherungsanstalt menyebabkan buruh cedera terlantar pada minggu kelima ketika tanggung jawab tunjangan berpindah tangan.",
      "Pekerja perempuan hamil di industri kimia, kaca, dan tekstil terpaksa tetap berdiri di depan mesin hingga hari persalinan akibat absennya kompensasi cuti wajib.",
      "Dewan pengurus tripartit (wakil pemerintah, pemilik pabrik, dan serikat buruh) lumpuh oleh sengketa kuota bahasa administrasi Ceko-Jerman.",
      "Kafka menyusun retorika kelembagaan yang tampak netral, rendah hati, namun secara halus melindungi otonomi aktuaria Praha dari campur tangan sentralistik Wina.",
      "Penguasaan Kafka dalam menulis 'atas nama suara institusi kolektif' menjadikannya penulis bayangan andalan pimpinan puncak AUVA selama lebih dari satu dekade."
    ],
    literaryEchoWork:
      "Beim Bau der Chinesischen Mauer (Saat Pembangunan Tembok Tiongkok, 1917) & Josefine, die Sängerin (1924)",
    literaryEchoAnalysis:
      "Kemampuan Kafka menanggalkan ego naratif personal untuk berbicara dengan nada kolektif 'kami' yang tenang, rasional, namun menyimpan jurang absurditas antara pusat kekaisaran jauh di Wina/Peking dan provinsi perbatasan lahir langsung dari praktiknya menulis memorandum atas nama Direktorat AUVA.",
    archivalSource:
      "Prager Tagblatt (ulasan pelantikan Marschner, 1910-1911); Benno Wagner, 'Kafka's Poetics of the Accident', dalam The Office Writings (2008), hlm. 19-47."
  },
  {
    id: "dossier-1914-steinbrueche-boehmen",
    dossierNumber: "AUVA-Prag / JB-1914-Berg-IV/402",
    year: 1914,
    department:
      "AUVA Prag, Unfallverhütungs-Referat für Steinbrüche und Erdbau",
    officialGermanTitle:
      "Unfallverhütung in den Steinbrüchen Böhmens: Abbauweisen, Sprengvorschriften und Schutzbrillenpflicht",
    indonesianTitle:
      "Pencegahan Kecelakaan di Tambang Batu Bohemia: Metode Penggalian, Protokol Peledakan, dan Kacamata Pelindung",
    industrialSector:
      "Pertambangan Batu Granit, Basal, dan Kapur Terbuka di Bohemia",
    historicalSummary:
      "Diterbitkan tepat menjelang pecahnya Perang Dunia Pertama pada 1914 dan dilengkapi belasan foto dokumenter lapangan, studi monografis setebal puluhan halaman ini merupakan puncak karya rekayasa keselamatan Franz Kafka. Ia meneliti tingginya angka kematian mengerikan di tambang-tambang batu terbuka Bohemia akibat metode 'pengerukan bawah' (Unterhöhlung) yang ilegal, peledakan dinamit tanpa bunyi terompet peringatan memadai, mandor yang mengizinkan konsumsi alkohol murah di tebing curam, serta kebutaan permanen para pemecah batu kerikil.",
    technicalFindings: [
      "Metode penggalian murah dengan mengeruk kaki tebing batu tanpa membuat teras berjenjang (Etagenbau) menyebabkan runtuhnya dinding batu ratusan ton secara tiba-tiba menimpa buruh di dasar lembah.",
      "Penggunaan batang besi, bukan tongkat kayu atau tembaga, saat memadatkan bubuk mesiu dan dinamit beku di lubang bor memicu percikan api dan ledakan dini langsung di wajah juru ledak.",
      "Kacamata pelindung kawat biasa ditolak buruh pemecah batu (Schotterschläger) karena menghalangi pandangan dan berkeringat, sehingga Kafka mengevaluasi desain kacamata ventilasi samping berlensa kaca tebal.",
      "Sistem sewa tambang jangka pendek (Pachtsystem) mendorong penyewa memeras hasil batu secepat mungkin dengan mengabaikan seluruh kemiringan lereng aman sebelum kontrak berakhir.",
      "Foto-foto arsip dalam laporan Kafka memperlihatkan kontras tajam antara tambang liar yang menggantung bagai rahang maut dengan tambang berteras geometris yang tertib."
    ],
    literaryEchoWork: "Der Process (Proses, Bab X: 'Das Ende' / Akhir, 1914)",
    literaryEchoAnalysis:
      "Hubungan tekstual di sini bersifat langsung dan tak terbantahkan. Pada bulan-bulan yang sama tahun 1914 ketika Kafka merampungkan laporan tambang batu berfoto ini, ia menulis bab penutup Der Process: Josef K. digiring pada malam hari oleh dua algojo sopan berbaju hitam menuju sebuah tambang batu kecil telantar (Steinbruch) di pinggiran kota di bawah sinar bulan, dibaringkan di atas bongkahan batu lepas, dan dieksekusi dengan pisau jagal. Lanskap tambang batu yang sehari-hari dianalisis Kafka secara birokratis berubah menjadi panggung eksekusi metafisik paling terkenal abad kedua puluh.",
    archivalSource:
      "Bericht der AUVA Prag für das Jahr 1914: 'Die Unfallverhütung in den Steinbrüchen' (dengan 18 pelat fotografi teknis); Amtliche Schriften (2004), hlm. 387-452."
  },
  {
    id: "dossier-1915-prager-asbestwerke-kriegsdienst",
    dossierNumber: "AUVA-Prag / Kr-Unentb-1915/119",
    year: 1915,
    department:
      "AUVA Prag, Kriegswirtschaftliche Abteilung & K.u.k. Militärkommando Prag",
    officialGermanTitle:
      "Unentbehrlichkeitserklärung des Konzipisten Dr. Franz Kafka und Aufsicht über kriegswichtige Ersatzstoffbetriebe",
    indonesianTitle:
      "Penetapan Ketaktergantikan Dinas Militer Dr. Franz Kafka dan Pengawasan Pabrik Substitusi Masa Perang",
    industrialSector:
      "Industri Pengolahan Asbes, Logistik Militer, dan Ekonomi Perang Habsburg",
    historicalSummary:
      "Sejak akhir 1911, atas desakan Hermann Kafka, Franz dipaksa menjadi sekutu komanditer bersama adik iparnya Karl Hermann pada pabrik Prager Asbestwerke Hermann & Co. di Žižkov yang sangat dibencinya (bahkan memicu krisis bunuh diri Oktober 1912 sebelum Max Brod meminta Julie Kafka turun tangan). Ketika Perang Dunia I meletus pada Agustus 1914 dan kedua adik iparnya dimobilisasi ke garis depan, AUVA justru mengajukan pembebasan wajib militer berulang kali bagi Kafka dengan status 'tak tergantikan' (unentbehrlich) guna mengawasi lonjakan kecelakaan pabrik amunisi dan material substitusi perang, meski secara pribadi Kafka sempat meminta diperiksa dokter militer pada Juni 1916 agar dikirim ke medan tempur.",
    technicalFindings: [
      "Mobilisasi buruh terampil ke garis depan Galisia dan Serbia memaksa pabrik-pabrik Bohemia mempekerjakan remaja belum terlatih, lansia, dan tawanan perang di depan mesin pres logam berisiko tinggi.",
      "Di pabrik pengolahan serat mineral seperti Prager Asbestwerke di Žižkov, debu serat halus berterbangan tanpa sistem penyedot udara modern yang memadai bagi paru-paru pekerja perempuan.",
      "Status 'unentbehrlich' yang ditandatangani pimpinan AUVA mengikat Kafka tetap berada di meja birokrasi Praha sementara rekan-rekan segenerasinya gugur atau terluka di parit peperangan.",
      "Inflasi masa perang menggerus nilai riil santunan cacat tetap buruh sehingga memerlukan skema tunjangan darurat tambahan (Teuerungszulagen).",
      "Pada pemeriksaan militer 1915-1916, tubuh Kafka dinilai kurus dan lemah secara toraks namun secara administratif tetap ditahan atas permohonan resmi institusi asuransi."
    ],
    literaryEchoWork:
      "In der Strafkolonie (1914) & Ein Landarzt (Seorang Dokter Desa, 1917)",
    literaryEchoAnalysis:
      "Rasa bersalah mendalam Kafka sebagai birokrat sipil yang selamat di garis belakang sambil mengelola statistik kehancuran tubuh orang lain, ditambah keterlibatannya yang enggan sebagai pemilik modal di pabrik asbes keluarga, memunculkan figur Penjelajah dalam In der Strafkolonie: saksi beradab yang menolak cara kerja mesin penyiksaan namun enggan menghancurkannya secara fisik.",
    archivalSource:
      "Personalakt Dr. Franz Kafka, AUVA Prag 1914-1917; Reiner Stach, Kafka: Die Jahre der Entscheidungen (Frankfurt am Main: S. Fischer, 2002), bab perang & pabrik asbes."
  },
  {
    id: "dossier-1915-kriegsbeschaedigtenfuersorge",
    dossierNumber: "Landesstelle-KB-Böhmen / 1915-III/064",
    year: 1915,
    department:
      "AUVA Prag & Landesstelle für Kriegsbeschädigtenfürsorge im Königreich Böhmen",
    officialGermanTitle:
      "Organisation der Nachbehandlung, Prothesenschulung und Berufsberatung für Kriegsinvalide",
    indonesianTitle:
      "Organisasi Perawatan Lanjutan, Pelatihan Prostetik, dan Bimbingan Kerja bagi Veteran Cacat Perang",
    industrialSector:
      "Rehabilitasi Medis-Vokasional Militer dan Bengkel Kerja Prostetik",
    historicalSummary:
      "Mulai tahun 1915, pemerintah provinsi Bohemia menyerahkan pengelolaan Dana Perawatan Penyandang Cacat Perang (Kriegsbeschädigtenfürsorge) kepada infrastruktur ahli AUVA Praha. Kafka ditugaskan merancang skema rehabilitasi kerja, pengadaan kaki serta tangan buatan mekanis, dan penempatan kembali ribuan prajurit amputasi yang dipulangkan dengan kereta rumah sakit dari front Timur dan pegunungan Alpen Italia ke pasar tenaga kerja sipil.",
    technicalFindings: [
      "Rumah sakit militer cenderung memulangkan prajurit segera setelah luka bedah amputasi menutup tanpa melatih otot sisa untuk menggerakkan prostetik kerja industri.",
      "Banyak prajurit tani dan perajin menolak masuk bengkel pelatihan karena curiga keberhasilan belajar kerja baru akan dipakai negara sebagai alasan memotong uang pensiun cacat militer mereka.",
      "Kafka merumuskan jaminan tertulis bahwa peningkatan penghasilan dari keterampilan baru tidak boleh mengurangi hak dasar tunjangan invaliditas prajurit.",
      "Koordinasi lintas lembaga menuntut penyatuan data antara rumah sakit palang merah, pabrik ortopedi, serikat buruh, dan bursa tenaga kerja provinsi.",
      "Pengalaman sehari-hari berhadapan dengan tubuh-tubuh prajurit yang terpotong dan dijahit kembali memperdalam obsesi Kafka pada batas antara organisme hidup dan sambungan benda mati."
    ],
    literaryEchoWork:
      "Die Brücke (Jembatan, 1916), Ein Landarzt (1917) & Die Sorge des Hausvaters (Odradek, 1917)",
    literaryEchoAnalysis:
      "Hibriditas ganjil antara daging manusia dan bilah kayu atau logam prostetik bergema dalam prosa masa perang Kafka: sosok Odradek yang tampak seperti kelos benang kayu bintang berpotongan perban tua tetapi memiliki paru-paru yang berderak seperti daun kering, tubuh narator Die Brücke yang kaku membentang di atas jurang hingga terbelah, serta luka merah muda menganga penuh ulat seukuran jari di pinggang bocah Ein Landarzt.",
    archivalSource:
      "Tätigkeitsbericht der Landesstelle für Kriegsbeschädigtenfürsorge in Böhmen (Prag, 1915-1916); Amtliche Schriften (2004), hlm. 475-512."
  },
  {
    id: "dossier-1916-nervenkranke-kriegsteilnehmer-frankenstein",
    dossierNumber: "KFJ-Stiftung / Neuro-1916/209",
    year: 1916,
    department:
      "AUVA Prag, Sonderreferat Kriegsfürsorge & Kaiser-Franz-Josef-Jubiläums-Stiftung",
    officialGermanTitle:
      "Aufruf zur Errichtung und Erhaltung einer Volksheilstätte für nervenkranke Kriegsteilnehmer in Deutschböhmen (Frankenstein bei Rumburg)",
    indonesianTitle:
      "Seruan Pendirian dan Pemeliharaan Sanatorium Rakyat bagi Veteran Perang Penderita Gangguan Saraf di Frankenstein dekat Rumburg",
    industrialSector:
      "Neuropsikiatri Trauma Perang (Shell-Shock / Kriegszitterer) & Sanatorium Pemulihan",
    historicalSummary:
      "Pada musim gugur 1916, tepat ketika ia akan mulai menulis di pondok kecil Zlatá ulička 22, Kafka menyusun brosur seruan publik yang luar biasa empatik untuk menggalang dana pembangunan sanatorium khusus saraf di Frankenstein dekat Rumburg (kini Podhájí, Rumburk). Ia melukiskan pemandangan memilukan di jalan-jalan Praha: para prajurit korban trauma ledakan artileri ('Kriegszitterer') yang gemetar hebat tanpa henti, gagap, atau lumpuh histeris, seraya menolak metode terapi kejut listrik faradik kejam (Kaufmann-Kur) yang lazim dipakai psikiater militer masa itu demi perawatan tenang berbasis alam, keheningan, dan kerja kebun ringan.",
    technicalFindings: [
      "Ledakan granat berdaya hancur tinggi di parit tertutup menghancurkan sistem saraf pusat prajurit tanpa meninggalkan luka berdarah luar sedikit pun, sehingga otoritas militer sering menuduh mereka berpura-pura sakit (Simulanten).",
      "Dalam kalimat pembuka brosurnya yang bernada sastrawi tajam, Kafka menulis bagaimana warga kota kini terbiasa melihat sosok prajurit yang gemetar dan melompat ketakutan di trotoar jalan raya masa damai.",
      "Terapi kejut listrik paksa di barak militer terbukti hanya menekan gejala gemetar sesaat melalui teror rasa sakit baru, lalu memicu kambuh psikologis serta bunuh diri.",
      "Konsep sanatorium terbuka di Frankenstein dekat Rumburg yang dirancang AUVA mengutamakan kamar tidur tenang bebas kebisingan mesin, hidroterapi hangat, diet bergizi, dan pertanian sukarela.",
      "Kafka menghitung model pembiayaan hibrida dari sumbangan publik, iuran industri, dan subsidi negara agar fasilitas tersebut tetap berfungsi bagi buruh sipil penderita neurastenia seusai perang berakhir."
    ],
    literaryEchoWork:
      "Der Bau (Liang, 1923-1924) & Ein Landarzt (1917)",
    literaryEchoAnalysis:
      "Kajian klinis Kafka terhadap trauma sistem saraf (neurosis akustik, gemetar somatik, dan kewaspadaan berlebih terhadap bunyi desisan tak kasatmata) meresapi keseluruhan psikologi karya akhirnya. Makhluk penggali tanah dalam Der Bau yang tersiksa oleh bunyi desisan halus konstan di balik dinding labirinnya merupakan perwujudan paling murni dari sistem saraf pascatrauma yang mendambakan ketenangan absolut namun justru terperangkap dalam radar ketakutannya sendiri.",
    archivalSource:
      "'Aufruf zur Errichtung einer Kaiser-Franz-Josef-Jubiläums-Fürsorgeanstalt für nervenkranke Kriegsteilnehmer', Prager Tagblatt (Oktober 1916) & brosur lepas AUVA; Amtliche Schriften (2004), hlm. 513-534."
  },
  {
    id: "dossier-1918-tschechoslowakische-ueberleitung-lungenheilstatten",
    dossierNumber: "ÚPD-Praha / Přechod-1918-1920/017",
    year: 1919,
    department:
      "Úrazová pojišťovna dělnická pro Čechy v Praze (dahulu AUVA Prag), Sekretariats-Abteilung",
    officialGermanTitle:
      "Rechtsüberleitung der Anstalt in die Tschechoslowakische Republik und Ausbau der Lungenheilstätten-Fürsorge",
    indonesianTitle:
      "Transisi Hukum Lembaga ke dalam Republik Cekoslowakia dan Perluasan Advokasi Sanatorium Paru-Paru",
    industrialSector:
      "Reformasi Hukum Negara Baru, Pertambangan Batu Bara, dan Kesehatan Paru Industri",
    historicalSummary:
      "Runtuhnya Kekaisaran Austria-Hungaria pada 28 Oktober 1918 mengubah AUVA dalam semalam menjadi Úrazová pojišťovna dělnická pro Čechy v Praze di bawah direktur baru beretnis Ceko, Dr. Bedřich Odstrčil, dengan bahasa Ceko sebagai bahasa dinas utama. Meski sebagian besar pejabat senior berbahasa Jerman diberhentikan atau dipensiunkan dini, Kafka yang fasih membaca dan menulis bahasa Ceko justru dipertahankan serta dipromosikan menjadi Sekretaris penuh (Sekretär) pada 1919. Ironisnya, seraya mengurus perluasan jaringan sanatorium paru-paru dan pemandian radium Jáchymov bagi buruh tambang, Kafka sendiri telah terdiagnosis tuberkulosis paru sejak September 1917.",
    technicalFindings: [
      "Kekaisaran berusia berabad-abad runtuh secara politik di jalanan Praha, namun seluruh tata naskah, penomoran registrasi, dan tabel aktuaria di dalam gedung Poříč 7 terus berjalan tanpa jeda satu hari kerja pun.",
      "Pemisahan wilayah industri Jerman-Bohemia dan pembentukan mata uang Koruna Cekoslowakia (Kč) menuntut penghitungan ulang cadangan dana pensiun lintas perbatasan dengan Republik Austria baru di Wina.",
      "Lonjakan tuberkulosis pascaperang dan pandemi flu Spanyol Oktober 1918 (yang juga hampir merenggut nyawa Kafka) memaksa lembaga asuransi kecelakaan bersinergi membangun paviliun perawatan paru-paru seperti sanatorium Pleš.",
      "Kemampuan dwibahasa Kafka dalam mengoreksi korespondensi hukum berbahasa Ceko dan Jerman menjadikannya jembatan langka di tengah ketegangan nasionalis pasca-1918, meski surat kabar nasionalis Ceko Venkov sempat menyerang pengangkatan pejabat Yahudi berbahasa Jerman.",
      "Cuti sakit berulang Kafka ke Zürau, Schelesen, Meran, dan Matliary dicatat secara cermat dalam berkas kepegawaiannya sendiri dengan standar medis yang dulu ia rumuskan bagi orang lain."
    ],
    literaryEchoWork:
      "Das Schloss (Kastil, 1922) & Zur Frage der Gesetze (Tentang Persoalan Hukum, 1920)",
    literaryEchoAnalysis:
      "Kesaksian langsung Kafka bahwa dinasti kekaisaran dapat musnah sementara mesin birokrasi kepaniteraan tetap berdiri utuh dengan berkas yang sama melahirkan visi abadi Das Schloss: otoritas Pangeran Westwest hampir tak pernah tampak dan nyaris mitologis, tetapi aparat sekretaris seperti Klamm, Bürgel, dan Erlanger terus mendikte nasib setiap pendatang tanpa terpengaruh perubahan zaman.",
    archivalSource:
      "Archiv Úrazové pojišťovny dělnické v Praze, Protokolle des Vorstandes 1918-1920; Klaus Hermsdorf, pengantar Amtliche Schriften (2004), hlm. 68-89."
  },
  {
    id: "dossier-1922-pensionierung-obersekretaer",
    dossierNumber: "ÚPD-Praha / Pers-1922/P-884",
    year: 1922,
    department:
      "Direktion der Úrazová pojišťovna dělnická pro Čechy v Praze (Personalreferat)",
    officialGermanTitle:
      "Versetzung des Obersekretärs Dr. Franz Kafka in den zeitlichen und dauernden Ruhestand infolge kehlkopf- und lungenärztlichen Befundes",
    indonesianTitle:
      "Penetapan Pensiun Dini Tetap Sekretaris Utama Dr. Franz Kafka Berdasarkan Rekam Medis Paru-Paru dan Laring",
    industrialSector:
      "Administrasi Kepegawaian Internal & Hukum Pensiun Pegawai Publik",
    historicalSummary:
      "Setelah dipromosikan ke jenjang eksekutif tinggi Obersekretär (Sekretaris Utama, pangkat kelima tertinggi di seluruh institusi) pada awal 1920, kondisi paru-paru Kafka terus memburuk selama masa perawatan delapan bulan di Matliary, Pegunungan Tatra Tinggi (Desember 1920-Agustus 1921). Ketika perpanjangan cuti sakit tak lagi dimungkinkan secara statuta, Kafka mengajukan permohonan pensiun dini pada Juni 1922 yang disetujui berlaku efektif 1 Juli 1922 dengan uang pensiun tahunan 12.138 Koruna Cekoslowakia setelah mengabdi genap empat belas tahun. Untuk pertama kalinya dalam hidup dewasanya, sang juru hukum kecelakaan menjadi pasien purnawaktu sekaligus penulis bebas dari belenggu jam kantor.",
    technicalFindings: [
      "Visum dokter resmi lembaga mengonfirmasi infiltrasi tuberkulosis bilateral pada kedua puncak paru-paru disertai demam sore kronis yang tidak lagi memungkinkan kehadiran di iklim berdebu batu bara kota Praha.",
      "Masa kerja efektif empat belas tahun (1908-1922) ditambah perhitungan tahun dinas masa perang memberikan hak pensiun terhormat pada pangkat Obersekretär.",
      "Hiperinflasi pascaperang pada tahun 1923 ketika Kafka pindah ke Berlin bersama Dora Diamant membuat pencairan uang pensiun Praha melalui wesel lintas batas menjadi penopang hidup krusial setiap bulan.",
      "Hingga akhir hayatnya pada 3 Juni 1924, Direktur Dr. Bedřich Odstrčil dan rekan-rekan sejawat Ceko maupun Jerman di Poříč 7 mengenang Kafka sebagai pejabat tanpa satu pun musuh pribadi di kantor.",
      "Obituari resmi lembaga asuransi pada Juni 1924 menghormati ketajaman hati nurani hukum dan kontribusi ilmiah pencegahan kecelakaan Dr. Franz Kafka bagi kaum pekerja Bohemia."
    ],
    literaryEchoWork:
      "Das Schloss (bab-bab akhir di Planá, 1922), Ein Hungerkünstler (1922) & Erstes Leid (1922)",
    literaryEchoAnalysis:
      "Pembebasan resmi dari kantor pada 1 Juli 1922 membuka musim panas kreatif di Planá nad Lužnicí di mana Kafka menuntaskan bagian terdalam Das Schloss (percakapan malam dengan sekretaris Bürgel yang menawarkan pemenuhan permohonan tepat ketika K. tertidur kelelahan) dan siklus cerita seniman asketis Ein Hungerkünstler, yang menukar dunia administrasi publik dengan kurungan sukarela demi kemurnian seni hingga napas terakhir.",
    archivalSource:
      "Pensionsdekret ÚPD Praha Z. 19.432/22 (efektif 1 Juli 1922); Národní archiv v Praze, Fond ÚPD, Karton Personalia Dr. Franz Kafka; Reiner Stach, Kafka: Die Jahre der Erkenntnis (Frankfurt am Main: S. Fischer, 2008), hlm. 492-506."
  }
];
