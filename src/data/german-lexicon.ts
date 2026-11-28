import type { GermanLexiconEntry } from "@/types/archive";

/**
 * Glosarium 36 istilah kunci bahasa Jerman dalam karya Franz Kafka
 * beserta dilema penerjemahan dan muatan filosofisnya dalam Bahasa Indonesia.
 */
export const GERMAN_LEXICON_ENTRIES: GermanLexiconEntry[] = [
  {
    id: "lex-01-ungeziefer",
    term: "Ungeziefer",
    phoneticHint: "UN-ge-tsi-fer",
    grammaticalGender: "das (netral)",
    literalMeaning: "Hama, binatang kotor perusak; secara kuno: binatang yang tak layak dijadikan kurban",
    philosophicalMeaning:
      "Status ontologis makhluk yang dikeluarkan dari tatanan suci maupun tatanan sosial, bukan spesies biologi spesifik.",
    translationDilemma:
      "Menerjemahkannya sebagai 'kecoak' mempersempit horor metafisik menjadi gambar hewan biasa; kata 'hama' atau 'serangga tak terperikan' lebih setia pada ketakpastian asli Kafka.",
    keyWorkAppearance: "Die Verwandlung (kalimat pembuka, 1915)",
    exampleSentenceGerman: "Zu einem ungeheueren Ungeziefer verwandelt.",
    exampleSentenceIndonesian: "Berubah menjadi seekor hama raksasa yang mengerikan.",
  },
  {
    id: "lex-02-schuld",
    term: "Schuld",
    phoneticHint: "SHULT",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Kesalahan moral/pidana sekaligus utang finansial (jamak: Schulden)",
    philosophicalMeaning:
      "Simpul antara ekonomi kapitalis (utang keluarga) dan pengadilan eksistensial (rasa bersalah tanpa pasal jelas).",
    translationDilemma:
      "Bahasa Indonesia dan Inggris memisahkan 'utang' dan 'bersalah', padahal seluruh tegangan Die Verwandlung dan Der Process berdiri di atas satu kata ganda ini.",
    keyWorkAppearance: "Der Process, Die Verwandlung, In der Strafkolonie",
    exampleSentenceGerman: "Die Schuld ist immer zweifellos.",
    exampleSentenceIndonesian: "Kesalahan selalu tidak diragukan lagi.",
  },
  {
    id: "lex-03-process",
    term: "Process / Prozeß",
    phoneticHint: "pro-TSES",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Perkara pengadilan sekaligus proses yang berlangsung terus-menerus",
    philosophicalMeaning:
      "Peradilan modern bukan vonis satu momen, melainkan proses berkepanjangan yang meresap ke seluruh kehidupan terdakwa hingga menyatu dengan penyakit dan rutinitas.",
    translationDilemma:
      "Terjemahan 'Pengadilan' menekankan ruang sidang, sedangkan 'Proses' menekankan mekanisme tanpa ujung. Ejaan asli naskah Kafka memakai huruf 'c' (Der Process).",
    keyWorkAppearance: "Der Process (1914 sampai 1915, terbit 1925)",
    exampleSentenceGerman: "Das Verfahren geht allmählich ins Urteil über.",
    exampleSentenceIndonesian: "Proses peradilan itu berangsur-angsur beralih menjadi vonis itu sendiri.",
  },
  {
    id: "lex-04-verwandlung",
    term: "Verwandlung",
    phoneticHint: "fer-VAND-lung",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Perubahan wujud, transformasi mendasar",
    philosophicalMeaning:
      "Bukan evolusi biologis bertahap melainkan keterputusan mendadak yang menyingkap keterasingan yang sebenarnya sudah lama berlangsung di bawah permukaan.",
    translationDilemma:
      "Kata serapan 'Metamorfosis' terkesan ilmiah ala Ovidius atau entomologi, sedangkan 'Verwandlung' dalam bahasa Jerman sehari-hari terdengar jauh lebih sederhana dan akrab.",
    keyWorkAppearance: "Die Verwandlung (1915)",
    exampleSentenceGerman: "Die Verwandlung geschah über Nacht.",
    exampleSentenceIndonesian: "Perubahan wujud itu terjadi dalam semalam.",
  },
  {
    id: "lex-05-gesetz",
    term: "Gesetz",
    phoneticHint: "ge-ZETS",
    grammaticalGender: "das (netral)",
    literalMeaning: "Hukum, undang-undang, ketetapan ilahi maupun negara",
    philosophicalMeaning:
      "Tatanan tertinggi yang mengikat semua manusia secara mutlak namun isinya tetap tak terjangkau dan tak terucapkan di balik berlapis penjaga.",
    translationDilemma:
      "Dalam tradisi Yahudi-Jerman, 'Gesetz' sekaligus menyiratkan Taurat (hukum suci) dan kode hukum positif kekaisaran; penerjemahan ke 'hukum' perlu menjaga gema ganda ini.",
    keyWorkAppearance: "Vor dem Gesetz (1915), Zur Frage der Gesetze (1920)",
    exampleSentenceGerman: "Vor dem Gesetz steht ein Türhüter.",
    exampleSentenceIndonesian: "Di hadapan Hukum berdiri seorang penjaga gerbang.",
  },
  {
    id: "lex-06-tuerhueter",
    term: "Türhüter",
    phoneticHint: "TÜR-hü-ter",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Penjaga pintu, penjaga gerbang",
    philosophicalMeaning:
      "Pejabat rendahan paling luar dari hierarki otoritas yang melumpuhkan pemohon hanya lewat wibawa jabatan dan kata 'tidak sekarang'.",
    translationDilemma:
      "Lebih tepat diterjemahkan sebagai 'penjaga gerbang' daripada 'satpam' agar nuansa arketipal dan sakral-birokratisnya terjaga.",
    keyWorkAppearance: "Vor dem Gesetz / Der Process Bab IX",
    exampleSentenceGerman: "Der Türhüter ist dem Gesetz untergeordnet.",
    exampleSentenceIndonesian: "Penjaga gerbang itu pun tunduk pada Hukum.",
  },
  {
    id: "lex-07-schloss",
    term: "Schloss",
    phoneticHint: "SHLOS",
    grammaticalGender: "das (netral)",
    literalMeaning: "Kastil, istana benteng, sekaligus kunci/gembok",
    philosophicalMeaning:
      "Pusat kekuasaan yang tampak dekat di atas bukit desa tetapi secara struktural terkunci rapat dari segala pendekatan rasional.",
    translationDilemma:
      "Permainan makna ganda dalam bahasa Jerman antara 'kastil' (bangunan) dan 'gembok' (alat pengunci) hilang dalam bahasa Indonesia, padahal keduanya bekerja bersamaan dalam novel Das Schloss.",
    keyWorkAppearance: "Das Schloss (1922, terbit 1926)",
    exampleSentenceGerman: "Vom Schloßberg war nichts zu sehen.",
    exampleSentenceIndonesian: "Dari bukit Kastil tidak ada apa pun yang tampak terlihat.",
  },
  {
    id: "lex-08-landvermesser",
    term: "Landvermesser",
    phoneticHint: "LANT-fer-me-ser",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Juru ukur tanah; juga mengandung akar 'vermessen' (lancang, keliru mengukur)",
    philosophicalMeaning:
      "Pencari batas yang sah dan terukur di dunia yang batas-batas kekuasaannya selalu bergeser; sekaligus sindiran atas keangkuhan rasio manusia.",
    translationDilemma:
      "Penerjemah jarang bisa menangkap gema kata sifat 'vermessen' (lancang/salah ukur) yang tersembunyi di balik profesi resmi 'juru ukur tanah'.",
    keyWorkAppearance: "Das Schloss (1922)",
    exampleSentenceGerman: "Ich bin der Landvermesser, den der Graf hat kommen lassen.",
    exampleSentenceIndonesian: "Akulah juru ukur tanah yang dipanggil datang oleh Tuan Graaf.",
  },
  {
    id: "lex-09-unzerstoerbare",
    term: "Das Unzerstörbare",
    phoneticHint: "das un-tser-SHTÖR-ba-re",
    grammaticalGender: "das (netral)",
    literalMeaning: "Yang tak terhancurkan",
    philosophicalMeaning:
      "Konsep metafisik sentral Aforisme Zürau: inti keberadaan tunggal yang menopang setiap manusia secara diam-diam sekaligus menyatukan seluruh umat manusia.",
    translationDilemma:
      "Tidak boleh disamakan mentah-mentah dengan konsep teologis 'jiwa abadi' tradisional, karena Kafka sengaja membiarkannya netral dan tanpa nama agama tertentu.",
    keyWorkAppearance: "Aforisme Zürau #50, #69, #70/71 (1917 sampai 1918)",
    exampleSentenceGerman: "Das Unzerstörbare ist eines.",
    exampleSentenceIndonesian: "Yang tak terhancurkan itu adalah satu.",
  },
  {
    id: "lex-10-verschollene",
    term: "Der Verschollene",
    phoneticHint: "der fer-SHO-le-ne",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Orang yang hilang tak tentu rimbanya (istilah hukum bagi orang hilang secara sipil)",
    philosophicalMeaning:
      "Penghapusan perlahan identitas seorang pemuda imigran oleh mesin ekonomi modern hingga namanya pun hilang dari catatan resmi.",
    translationDilemma:
      "Max Brod mengganti judul asli Kafka menjadi 'Amerika', yang terkesan eksotis dan mengaburkan nuansa hukum tentang 'orang yang dinyatakan hilang'.",
    keyWorkAppearance: "Der Verschollene (1912 sampai 1914)",
    exampleSentenceGerman: "Karl Roßmann, der von seinen armen Eltern nach Amerika geschickt worden war.",
    exampleSentenceIndonesian: "Karl Rossmann, yang dikirim oleh orang tuanya yang malang ke Amerika.",
  },
  {
    id: "lex-11-ausweg",
    term: "Ausweg",
    phoneticHint: "AUS-vek",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Jalan keluar",
    philosophicalMeaning:
      "Pilihan bertahan hidup yang pragmatis dan realistis, dibedakan secara tajam oleh Rotpeter dari cita-cita abstrak 'Freiheit' (kebebasan).",
    translationDilemma:
      "Harus selalu dibedakan tegas dari 'kebebasan' maupun 'pelarian'; Ausweg adalah langkah konkret menembus kurungan yang sempit.",
    keyWorkAppearance: "Ein Bericht für eine Akademie (1917)",
    exampleSentenceGerman: "Nein, Freiheit wollte ich nicht. Nur einen Ausweg.",
    exampleSentenceIndonesian: "Tidak, kebebasan bukanlah yang kuinginkan. Hanya suatu jalan keluar.",
  },
  {
    id: "lex-12-urteil",
    term: "Urteil",
    phoneticHint: "UR-tail",
    grammaticalGender: "das (netral)",
    literalMeaning: "Putusan pengadilan, vonis, penilaian",
    philosophicalMeaning:
      "Kalimat kekuasaan yang seketika mengubah status hidup seseorang menjadi terdakwa dan terhukum tanpa ruang banding.",
    translationDilemma:
      "Dalam bahasa Jerman, 'Urteil' berarti sekaligus 'putusan hukum' dan 'penilaian logis'; dalam Das Urteil, penilaian ayah langsung berlaku sebagai vonis mati.",
    keyWorkAppearance: "Das Urteil (1912), Der Process (1914)",
    exampleSentenceGerman: "Ich verurteile dich jetzt zum Tode des Ertrinkens!",
    exampleSentenceIndonesian: "Sekarang aku menjatuhkan vonis kepadamu: hukuman mati dengan tenggelam!",
  },
  {
    id: "lex-13-kanzlei",
    term: "Kanzlei",
    phoneticHint: "kan-TSLAI",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Kantor kepaniteraan, ruang berkas administrasi",
    philosophicalMeaning:
      "Ruang pengap berlapis loteng tempat nasib warga diputuskan melalui tumpukan berkas tanpa pernah melihat wajah hakim tertinggi.",
    translationDilemma:
      "Kata 'kantor' terlalu modern dan netral; 'kepaniteraan' atau 'ruang berkas' lebih menangkap aroma debu kertas Kekaisaran Austro-Hungaria.",
    keyWorkAppearance: "Der Process, Das Schloss",
    exampleSentenceGerman: "Die Kanzleien liegen auf dem Dachboden jedes Mietshauses.",
    exampleSentenceIndonesian: "Ruang-ruang kepaniteraan itu terletak di loteng setiap rumah sewa.",
  },
  {
    id: "lex-14-beamte",
    term: "Beamte",
    phoneticHint: "be-AM-te",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Pejabat negeri, pegawai birokrasi",
    philosophicalMeaning:
      "Roda gigi sistem kekuasaan yang sopan, dingin, sekaligus tak tersentuh pertanggungjawaban pribadi; juga cermin profesi siang hari Kafka sendiri.",
    translationDilemma:
      "Dalam konteks Habsburg, 'Beamte' menyandang wibawa kasta sosial khusus yang jauh lebih hierarkis dibanding 'karyawan' biasa.",
    keyWorkAppearance: "Das Schloss, Der Process, tulisan kantor AUVA",
    exampleSentenceGerman: "Die Beamten sind niemals persönlich erreichbar.",
    exampleSentenceIndonesian: "Para pejabat itu tidak pernah dapat dijangkau secara pribadi.",
  },
  {
    id: "lex-15-verhaftung",
    term: "Verhaftung",
    phoneticHint: "fer-HAF-tung",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Penangkapan, penahanan",
    philosophicalMeaning:
      "Interupsi eksistensial pada pagi hari yang memisahkan kehidupan rutin dari keadaan teradili, meski terdakwa dibiarkan tetap pergi bekerja.",
    translationDilemma:
      "Dalam Der Process, 'verhaftet' bukan berarti langsung dijebloskan ke sel besi, melainkan 'terikat secara hukum' ke dalam proses yang mengawasi setiap langkah.",
    keyWorkAppearance: "Der Process Bab I",
    exampleSentenceGerman: "Ohne daß er etwas Böses getan hätte, wurde er eines Morgens verhaftet.",
    exampleSentenceIndonesian: "Tanpa ia melakukan sesuatu yang jahat, suatu pagi ia ditangkap.",
  },
  {
    id: "lex-16-gleichnis",
    term: "Gleichnis",
    phoneticHint: "GLAIKH-nis",
    grammaticalGender: "das (netral)",
    literalMeaning: "Perumpamaan, parabel",
    philosophicalMeaning:
      "Bentuk sastra yang menunjuk kebenaran secara tak langsung namun justru menantang pembaca yang berharap mendapatkan nasihat praktis sehari-hari.",
    translationDilemma:
      "Kafka sendiri skeptis terhadap istilah ini jika dimaknai sebagai dongeng bermoral sederhana, seperti terungkap dalam fragmen 'Von den Gleichnissen'.",
    keyWorkAppearance: "Von den Gleichnissen (1922), surat kepada Martin Buber (1917)",
    exampleSentenceGerman: "Alle diese Gleichnisse wollen eigentlich nur sagen, daß das Unfaßbare unfaßbar ist.",
    exampleSentenceIndonesian: "Semua perumpamaan ini sesungguhnya hanya hendak mengatakan bahwa yang tak terpahami tetap tak terpahami.",
  },
  {
    id: "lex-17-ungeduld",
    term: "Ungeduld",
    phoneticHint: "UN-ge-dult",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Ketidaksabaran",
    philosophicalMeaning:
      "Dosa pokok manusia menurut Aforisme Zürau #2: dorongan tergesa-gesa menuntut hasil segera yang menyebabkan pengusiran dari Firdaus sekaligus menghalangi kepulangan.",
    translationDilemma:
      "Lebih dalam daripada sekadar sifat pemarah; dalam kosa kata Kafka, Ungeduld adalah cacat metafisik manusia modern yang tak sanggup bertahan dalam keheningan.",
    keyWorkAppearance: "Aforisme Zürau #2 dan #3 (1917)",
    exampleSentenceGerman: "Wegen der Ungeduld sind sie vertrieben worden.",
    exampleSentenceIndonesian: "Karena ketidaksabaranlah mereka telah diusir.",
  },
  {
    id: "lex-18-angst",
    term: "Angst",
    phoneticHint: "ANGST",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Kecemasan mendalam, gentar eksistensial",
    philosophicalMeaning:
      "Bukan ketakutan pada benda konkret tertentu (Furcht), melainkan kesadaran tajam akan kerentanan keberadaan dan ketidakpastian dasar hidup.",
    translationDilemma:
      "Kafka sering membedakan 'Furcht' (rasa takut spesifik, misal kepada ayahnya) dan 'Angst' (kecemasan ontologis yang disebutnya 'bagian terbaik dariku' kepada Milena).",
    keyWorkAppearance: "Briefe an Milena, Brief an den Vater, Der Bau",
    exampleSentenceGerman: "Die Angst ist vielleicht mein Bestes.",
    exampleSentenceIndonesian: "Kecemasan itu barangkali merupakan bagian terbaik dari diriku.",
  },
  {
    id: "lex-19-bau",
    term: "Bau",
    phoneticHint: "BAU",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Liang binatang, bangunan, konstruksi",
    philosophicalMeaning:
      "Arsitektur pertahanan diri yang terlalu rumit hingga berubah menjadi penjara paranoia bagi pembangunnya sendiri; juga metafora bagi karya sastra.",
    translationDilemma:
      "Kata Indonesia 'liang' menekankan lubang binatang, sementara 'bangunan' menekankan kerja arsitektur; 'Der Bau' menyatukan keduanya.",
    keyWorkAppearance: "Der Bau (1923 sampai 1924)",
    exampleSentenceGerman: "Ich habe den Bau eingerichtet.",
    exampleSentenceIndonesian: "Aku telah selesai menata liang bangunan ini.",
  },
  {
    id: "lex-20-teilbau",
    term: "Teilbau",
    phoneticHint: "TAIL-bau",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Pembangunan sebagian atau terpotong-potong",
    philosophicalMeaning:
      "Metode membangun proyek raksasa lewat potongan-potongan terpisah yang sengaja menyisakan celah demi menjaga semangat pekerja, sekaligus metode penulisan fragmen Kafka.",
    translationDilemma:
      "Istilah khas buatan Kafka sendiri; paling tepat diterjemahkan sebagai 'sistem pembangunan sebagian'.",
    keyWorkAppearance: "Beim Bau der chinesischen Mauer (1917)",
    exampleSentenceGerman: "Das System des Teilbaues wurde angewendet.",
    exampleSentenceIndonesian: "Sistem pembangunan sebagianlah yang diterapkan.",
  },
  {
    id: "lex-21-hungerkuenstler",
    term: "Hungerkünstler",
    phoneticHint: "HUNG-er-künst-ler",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Seniman lapar, pelaku seni puasa profesional",
    philosophicalMeaning:
      "Sosok pencipta yang mengolah penolakan terhadap dunia material menjadi pertunjukan kesunyian, sebelum disingkirkan oleh selera tontonan massa.",
    translationDilemma:
      "Merujuk pada fenomena historis nyata akhir abad ke-19 di Eropa ketika orang benar-benar mempertunjukkan puasa berhari-hari di kotak kaca demi tiket masuk.",
    keyWorkAppearance: "Ein Hungerkünstler (1922)",
    exampleSentenceGerman: "In den letzten Jahrzehnten ist das Interesse an Hungerkünstlern sehr zurückgegangen.",
    exampleSentenceIndonesian: "Dalam beberapa dekade terakhir minat terhadap para seniman lapar sangat merosot.",
  },
  {
    id: "lex-22-strafe",
    term: "Strafe / Strafkolonie",
    phoneticHint: "SHTRA-fe",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Hukuman / koloni penghukuman",
    philosophicalMeaning:
      "Ruang kekuasaan kolonial di mana badan terhukum dijadikan kertas tempat pasal hukum dituliskan secara fisik oleh jarum mesin.",
    translationDilemma:
      "Menjaga ketegasan kata 'koloni hukuman' penting agar konteks kolonialisme dan eksperimen pidana modern tetap terasa.",
    keyWorkAppearance: "In der Strafkolonie (1914, terbit 1919)",
    exampleSentenceGerman: "Es ist ein eigentümlicher Apparat.",
    exampleSentenceIndonesian: "Ini adalah sebuah aparat yang amat khas.",
  },
  {
    id: "lex-23-apparat",
    term: "Apparat",
    phoneticHint: "a-pa-RAT",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Aparat, perangkat mesin, sekaligus aparatur birokrasi",
    philosophicalMeaning:
      "Penyatuan antara teknologi mekanis dan struktur organisasi negara yang bekerja otomatis melampaui kehendak moral para operatornya.",
    translationDilemma:
      "Bahasa Indonesia memiliki kata serapan 'aparat' yang secara indah mempertahankan makna ganda mesin dan birokrasi.",
    keyWorkAppearance: "In der Strafkolonie, Der Process, Das Schloss",
    exampleSentenceGerman: "Der Apparat arbeitet ohne menschliches Mitgefühl.",
    exampleSentenceIndonesian: "Aparat itu bekerja tanpa belas kasih manusiawi.",
  },
  {
    id: "lex-24-aufschub",
    term: "Verschleppung / Aufschub",
    phoneticHint: "fer-SHLE-pung / AUF-shup",
    grammaticalGender: "die / der",
    literalMeaning: "Penundaan tak berujung, penguluran perkara",
    philosophicalMeaning:
      "Salah satu dari tiga jalan keluar semu yang dijelaskan pelukis Titorelli kepada Josef K.: menjaga perkara terus menggantung di tahap paling rendah agar vonis tak pernah jatuh.",
    translationDilemma:
      "'Verschleppung' berkonotasi menyeret-nyeret perkara secara lelah, lebih gelap daripada sekadar penjadwalan ulang biasa.",
    keyWorkAppearance: "Der Process (Bab Titorelli) & Vor dem Gesetz",
    exampleSentenceGerman: "Die Verschleppung besteht darin, daß der Prozeß dauernd im niedrigsten Stadium erhalten wird.",
    exampleSentenceIndonesian: "Penguluran perkara berarti mempertahankan persidangan terus-menerus pada tahap yang paling rendah.",
  },
  {
    id: "lex-25-scheinbare-freisprechung",
    term: "Scheinbare Freisprechung",
    phoneticHint: "SHAIN-ba-re FRAI-shpre-khung",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Pembebasan semu",
    philosophicalMeaning:
      "Kebebasan sementara dari dakwaan yang tetap meninggalkan berkas di arsip pengadilan sehingga terdakwa sewaktu-waktu dapat ditangkap ulang di gerbang keluar.",
    translationDilemma:
      "Menunjukkan sinisme Kafka terhadap jaminan hukum formal tanpa pembebasan sejati (wirkliche Freisprechung) yang hanya dikenal lewat legenda.",
    keyWorkAppearance: "Der Process (Bab VII)",
    exampleSentenceGerman: "Bei der scheinbaren Freisprechung bleibt der Akt im Umlauf.",
    exampleSentenceIndonesian: "Pada pembebasan semu, berkas perkara tetap beredar di dalam sistem.",
  },
  {
    id: "lex-26-gebet",
    term: "Schreiben als Gebet",
    phoneticHint: "SHRAI-ben als ge-BET",
    grammaticalGender: "frasa",
    literalMeaning: "Menulis sebagai bentuk doa",
    philosophicalMeaning:
      "Kesungguhan perhatian penuh tanpa pamrih duniawi yang menempatkan aktivitas menulis sejajar dengan kontemplasi spiritual.",
    translationDilemma:
      "Tidak bermakna tulisan religius dogmatis, melainkan kemurnian konsentrasi batin di meja tulis malam hari.",
    keyWorkAppearance: "Fragmen Oktavheft G (1918)",
    exampleSentenceGerman: "Schreiben als Form des Gebetes.",
    exampleSentenceIndonesian: "Menulis sebagai suatu bentuk doa.",
  },
  {
    id: "lex-27-gespenster",
    term: "Gespenster",
    phoneticHint: "ge-SHPEN-ster",
    grammaticalGender: "die (jamak)",
    literalMeaning: "Hantu-hantu, bayangan tak bertubuh",
    philosophicalMeaning:
      "Kekuatan mediasi teknis dalam surat, telegraf, dan telepon yang menghisap keintiman manusia di tengah perjalanan pesan.",
    translationDilemma:
      "Dalam surat kepada Milena, kata ini bukan takhayul gaib, melainkan kritik tajam atas alienasi teknologi komunikasi modern.",
    keyWorkAppearance: "Briefe an Milena (Maret 1922)",
    exampleSentenceGerman: "Die geschriebenen Küsse kommen nicht an ihr Ziel, sondern werden von den Gespenstern auf dem Wege ausgetrunken.",
    exampleSentenceIndonesian: "Ciuman-ciuman tertulis tidak pernah sampai ke tujuannya, melainkan diminum habis oleh para hantu di tengah jalan.",
  },
  {
    id: "lex-28-scham",
    term: "Scham",
    phoneticHint: "SHAM",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Rasa malu",
    philosophicalMeaning:
      "Perasaan terakhir yang bahkan hidup lebih lama daripada kematian Josef K., menandakan kehinaan manusia yang dieksekusi 'seperti seekor anjing'.",
    translationDilemma:
      "Kalimat penutup Der Process ini memicu puluhan tafsir: rasa malu karena kalah, rasa malu karena patuh, atau rasa malu menyaksikan dunia yang tetap berjalan dingin.",
    keyWorkAppearance: "Der Process (kalimat penutup Bab X)",
    exampleSentenceGerman: "Es war, als sollte die Scham ihn überleben.",
    exampleSentenceIndonesian: "Seolah-olah rasa malu itu akan hidup lebih lama darinya.",
  },
  {
    id: "lex-29-pfeifen",
    term: "Pfeifen",
    phoneticHint: "PFAI-fen",
    grammaticalGender: "das (netral)",
    literalMeaning: "Siulan, decitan tikus",
    philosophicalMeaning:
      "Ungkapan suara sehari-hari yang paling sederhana dan tak istimewa, namun ketika ditempatkan di ruang dengar bersama berubah menjadi seni yang menggetarkan.",
    translationDilemma:
      "Dalam Josefine, kata ini sengaja mengambang antara 'siulan' manusia dan 'decitan' tikus.",
    keyWorkAppearance: "Josefine, die Sängerin (1924)",
    exampleSentenceGerman: "Ist es denn überhaupt Gesang? Ist es nicht vielleicht doch nur ein Pfeifen?",
    exampleSentenceIndonesian: "Apakah itu memang nyanyian? Bukankah barangkali itu hanya sekadar decitan biasa?",
  },
  {
    id: "lex-30-verkehr",
    term: "Verkehr",
    phoneticHint: "fer-KER",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Lalu lintas, pergaulan sosial, sekaligus hubungan intim",
    philosophicalMeaning:
      "Arus kehidupan tak terbendung yang terus mengalir melintasi jembatan tepat pada detik individu (Georg Bendemann) menjatuhkan dirinya ke sungai.",
    translationDilemma:
      "Salah satu kata Jerman dengan tiga lapisan makna (lalu lintas, interaksi manusia, dan seksual) yang sengaja dimanfaatkan Kafka di kalimat penutup Das Urteil.",
    keyWorkAppearance: "Das Urteil (1912) & Aforisme Zürau #77",
    exampleSentenceGerman: "Über die Brücke ging ein geradezu unendlicher Verkehr.",
    exampleSentenceIndonesian: "Di atas jembatan melintaslah lalu lintas yang nyaris tak berujung.",
  },
  {
    id: "lex-31-muedigkeit",
    term: "Müdigkeit",
    phoneticHint: "MÜ-dik-kait",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Kelelahan mendalam",
    philosophicalMeaning:
      "Keadaan ambang di mana kehendak keras mereda; dalam Das Schloss (bab Bürgel) dan Prometheus, kelelahan justru menentukan nasib lebih kuat daripada perlawanan sadar.",
    translationDilemma:
      "Bukan sekadar kantuk fisik, melainkan batas daya tahan subjek modern di hadapan tuntutan sistem yang tak pernah tidur.",
    keyWorkAppearance: "Das Schloss (bab Bürgel), Prometheus (1918)",
    exampleSentenceGerman: "Die Götter wurden müde, die Adler wurden müde, die Wunde schloß sich müde.",
    exampleSentenceIndonesian: "Para dewa menjadi lelah, para elang menjadi lelah, dan luka pun menutup karena lelah.",
  },
  {
    id: "lex-32-gehilfe",
    term: "Gehilfe",
    phoneticHint: "ge-HIL-fe",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Asisten, pembantu",
    philosophicalMeaning:
      "Pasangan kembar yang dikirim otoritas untuk 'membantu' tokoh utama namun justru mengawasi, mengganggu privasi, dan menciptakan komedi konyol.",
    translationDilemma:
      "Walter Benjamin menyoroti para Gehilfen sebagai tokoh peralihan paling penting di antara dunia manusia dan dunia birokrasi.",
    keyWorkAppearance: "Das Schloss (Artur dan Jeremias), Blumfeld",
    exampleSentenceGerman: "Die Gehilfen gleichen einander wie Schlangen.",
    exampleSentenceIndonesian: "Kedua asisten itu menyerupai satu sama lain bagaikan ular.",
  },
  {
    id: "lex-33-nachlass",
    term: "Nachlaß",
    phoneticHint: "NAKH-las",
    grammaticalGender: "der (maskulin)",
    literalMeaning: "Warisan naskah peninggalan sesudah wafat",
    philosophicalMeaning:
      "Seluruh buku kuarto, surat, dan novel tak selesai yang menjadi inti sengketa etis antara kehendak pembakaran Kafka dan penyelamatan Max Brod.",
    translationDilemma:
      "Istilah baku filologi Jerman yang mencakup bukan hanya karya jadi melainkan seluruh kertas kerja dan buku harian seorang penulis.",
    keyWorkAppearance: "Catatan wasiat kepada Max Brod (1921 dan 1922)",
    exampleSentenceGerman: "Alles was sich in meinem Nachlaß befindet.",
    exampleSentenceIndonesian: "Segala sesuatu yang berada di dalam peninggalan naskahku.",
  },
  {
    id: "lex-34-gespraechsblaetter",
    term: "Gesprächsblätter",
    phoneticHint: "ge-SHPREKHS-ble-ter",
    grammaticalGender: "die (jamak)",
    literalMeaning: "Lembar-lembar percakapan",
    philosophicalMeaning:
      "Carik-carik kertas berisi kalimat pendek yang ditulis Kafka dengan pensil di Sanatorium Kierling pada April sampai Juni 1924 saat laringnya tak lagi bisa bersuara.",
    translationDilemma:
      "Dokumen paling mengharukan dalam korpus Kafka karena menunjukkan kejernihan perhatian, humor lembut, dan kasih sayangnya hingga jam-jam terakhir hidup.",
    keyWorkAppearance: "Arsip Kierling (April sampai Juni 1924)",
    exampleSentenceGerman: "Leg die Hand auf meine Stirn ein Weilchen, damit ich Mut bekomme.",
    exampleSentenceIndonesian: "Letakkan tanganmu sejenak di dahiku agar aku memperoleh keberanian.",
  },
  {
    id: "lex-35-doppelleben",
    term: "Doppelleben",
    phoneticHint: "DO-pel-le-ben",
    grammaticalGender: "das (netral)",
    literalMeaning: "Kehidupan ganda",
    philosophicalMeaning:
      "Keterbelahan harian Kafka antara pegawai hukum teladan pada siang hari dan penulis malam yang mengikis dirinya sendiri di depan buku kuarto.",
    translationDilemma:
      "Menjelaskan mengapa gaya prosa Kafka menggabungkan ketepatan laporan asuransi dengan mimpi buruk eksistensial.",
    keyWorkAppearance: "Tagebücher (1911) dan surat-surat Praha",
    exampleSentenceGerman: "Mein schreckliches Doppelleben, aus dem es wahrscheinlich nur den Irrsinn als Ausweg gibt.",
    exampleSentenceIndonesian: "Kehidupan gandaku yang mengerikan, yang barangkali hanya menyisakan kegilaan sebagai jalan keluar.",
  },
  {
    id: "lex-36-wahrheit",
    term: "Wahrheit",
    phoneticHint: "VAR-hait",
    grammaticalGender: "die (feminin)",
    literalMeaning: "Kebenaran",
    philosophicalMeaning:
      "Dalam Aforisme Zürau, kebenaran bersifat tak terbagi sehingga tak dapat diobjekkan oleh pikiran pengamat; seni hanya menangkap silau wajah yang tersentak olehnya.",
    translationDilemma:
      "Kafka membedakan kebenaran eksistensial yang utuh dari sekadar ketepatan fakta administratif.",
    keyWorkAppearance: "Aforisme Zürau #63 dan #80 (1917 sampai 1918)",
    exampleSentenceGerman: "Wahrheit ist unteilbar.",
    exampleSentenceIndonesian: "Kebenaran tidak dapat dibagi.",
  },
];
