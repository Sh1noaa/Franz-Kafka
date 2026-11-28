/**
 * Mesin Pembacaan Hermeneutik Interaktif: "Vor dem Gesetz" (Di Hadapan Hukum, 1914)
 * Memungkinkan pembaca menelusuri ketegangan dialektis antara Pria dari Desa dan
 * Penjaga Gerbang melalui tahapan argumen filosofis yang terstruktur.
 */

export interface ParableGateStage {
  id: string;
  stageNumber: string;
  title: string;
  germanExcerpt: string;
  indonesianExcerpt: string;
  countrymanAssumption: string;
  gatekeeperParadox: string;
  interpretiveLenses: {
    lensName: string;
    thinker: string;
    interpretation: string;
  }[];
  readerPromptQuestion: string;
  choices: {
    id: string;
    label: string;
    philosophicalConsequence: string;
  }[];
}

export const PARABLE_GATE_STAGES: ParableGateStage[] = [
  {
    id: "gate-01-arrival",
    stageNumber: "TAHAP I",
    title: "Gerbang yang Terbuka Namun Dilarang",
    germanExcerpt:
      "Vor dem Gesetz steht ein Türhüter. Zu diesem Türhüter kommt ein Mann vom Lande und bittet um Eintritt in das Gesetz. Aber der Türhüter sagt, daß er ihm jetzt den Eintritt nicht gewähren könne.",
    indonesianExcerpt:
      "Di hadapan Hukum berdiri seorang penjaga gerbang. Kepada penjaga ini datanglah seorang pria dari desa dan memohon izin masuk ke dalam Hukum. Namun penjaga gerbang berkata bahwa ia tidak dapat mengizinkannya masuk sekarang.",
    countrymanAssumption:
      "Hukum seharusnya terbuka bagi setiap manusia pada setiap waktu tanpa perantara birokrasi.",
    gatekeeperParadox:
      "Pintu gerbang itu sama sekali tidak dikunci dan dibiarkan menganga lebar, tetapi kata 'tidak sekarang' menciptakan tembok tak kasatmata yang lebih kuat daripada besi.",
    interpretiveLenses: [
      {
        lensName: "Kritik Kekuasaan Berdaulat",
        thinker: "Giorgio Agamben & Walter Benjamin",
        interpretation:
          "Hukum berlaku murni melalui penangguhannya: ia mengikat subjek justru dengan menolak memberikan isi konkret selain larangan menunggu.",
      },
      {
        lensName: "Psikologi Kepatuhan Sukarela",
        thinker: "Elias Canetti",
        interpretation:
          "Kekuasaan penjaga gerbang tidak pernah diuji secara fisik; kepatuhan lahir dari ketakutan batin akan hierarki penjaga berikutnya yang hanya diceritakan.",
      },
    ],
    readerPromptQuestion:
      "Mengapa pria dari desa memilih duduk di bangku kecil di samping pintu alih-alih melangkah melewati ambang yang terbuka?",
    choices: [
      {
        id: "c1-legitimacy",
        label: "Karena ia merindukan izin sah, bukan sekadar ruang fisik",
        philosophicalConsequence:
          "Tepat di sinilah jebakan Kafka bekerja: masuk tanpa izin dianggap melanggar Hukum, sehingga demi menghormati Hukum ia justru mengasingkan diri dari Hukum seumur hidup.",
      },
      {
        id: "c1-fear",
        label: "Karena ancaman berantai tentang penjaga ruang ketiga dan seterusnya",
        philosophicalConsequence:
          "Birokrasi Kafkaesque tidak membutuhkan kekerasan langsung; cukup imajinasi tentang tingkatan otoritas tak berujung untuk melumpuhkan kehendak bertindak.",
      },
    ],
  },
  {
    id: "gate-02-waiting",
    stageNumber: "TAHAP II",
    title: "Tahun-Tahun Penyogokan dan Kutu di Kerah Bulu",
    germanExcerpt:
      "Er vergißt die andern Türhüter und dieser erste scheint ihm das einzige Hindernis für den Eintritt in das Gesetz.",
    indonesianExcerpt:
      "Ia melupakan penjaga-penjaga gerbang lainnya, dan penjaga pertama ini tampak baginya sebagai satu-satunya penghalang untuk masuk ke dalam Hukum.",
    countrymanAssumption:
      "Jika rintangan terdekat dipelajari hingga ke kutu di kerah mantel bulunya, jalan menuju kebenaran akan terbuka.",
    gatekeeperParadox:
      "Penjaga menerima segala pemberian pria itu hanya dengan kalimat dingin: 'Aku menerimanya semata agar engkau tidak merasa telah melewatkan satu usaha pun.'",
    interpretiveLenses: [
      {
        lensName: "Penyempitan Cakrawala Eksistensial",
        thinker: "Søren Kierkegaard",
        interpretation:
          "Fiksasi pada perantara duniawi mengaburkan panggilan batin yang sesungguhnya; semakin dekat ia mengamati kerah penjaga, semakin jauh ia dari makna Hukum.",
      },
      {
        lensName: "Kritik Prosedur Administratif",
        thinker: "Hannah Arendt",
        interpretation:
          "Aparatur menerima berkas dan permohonan warga bukan untuk mengabulkan keadilan, melainkan agar prosedur permohonan terus berputar tanpa henti.",
      },
    ],
    readerPromptQuestion:
      "Apa arti kalimat penjaga ketika ia menerima seluruh harta pria desa tanpa menjanjikan izin masuk?",
    choices: [
      {
        id: "c2-guilt",
        label: "Memindahkan beban kegagalan sepenuhnya ke pundak pemohon",
        philosophicalConsequence:
          "Dengan menerima suap secara prosedural, sistem menjaga ilusi bahwa pemohon masih memiliki harapan, sehingga pemohon tidak pernah memberontak terhadap aturan main.",
      },
      {
        id: "c2-absurd",
        label: "Menunjukkan kemustahilan transaksi rasional di depan yang Absurd",
        philosophicalConsequence:
          "Logika dagang dan pengorbanan materi runtuh total ketika berhadapan dengan tatanan metafisik yang tidak mengenal timbal balik.",
      },
    ],
  },
  {
    id: "gate-03-revelation",
    stageNumber: "TAHAP III",
    title: "Cahaya di Ambang Ajal dan Pintu yang Ditutup",
    germanExcerpt:
      "Hier konnte niemand sonst Einlaß erhalten, denn dieser Eingang war nur für dich bestimmt. Ich gehe jetzt und schließe ihn.",
    indonesianExcerpt:
      "Tak seorang pun selain engkau dapat memperoleh izin masuk lewat sini, sebab pintu masuk ini diperuntukkan semata-mata bagimu. Sekarang aku pergi dan menutupnya.",
    countrymanAssumption:
      "Jika semua orang mendambakan Hukum, mengapa selama puluhan tahun tidak ada satu pun orang lain yang datang meminta masuk?",
    gatekeeperParadox:
      "Pintu yang tampak universal dan impersonal ternyata bersifat radikal-personal: dibuat hanya untuk satu subjek tunggal, dan ditutup tepat saat subjek itu kehabisan waktu.",
    interpretiveLenses: [
      {
        lensName: "Debat Katedral Bab IX Der Process",
        thinker: "Josef K. & Pastor Penjara",
        interpretation:
          "Pastor memperingatkan Josef K. agar tidak terburu-buru menyalahkan penjaga: bisa jadi penjaga sendiri juga terikat dan tertipu oleh tugas menjaga satu pintu itu.",
      },
      {
        lensName: "Panggilan Tunggal Subjektivitas",
        thinker: "Jacques Derrida",
        interpretation:
          "Hukum dalam parabel ini tidak memiliki isi umum sebelum langkah subjek sendiri; menunggu otorisasi eksternal berarti menyia-nyiakan pintu yang hanya memiliki nama kita.",
      },
    ],
    readerPromptQuestion:
      "Siapakah yang sesungguhnya tertipu di akhir parabel menurut pembacaan Pastor di Katedral?",
    choices: [
      {
        id: "c3-countryman",
        label: "Pria dari desa, karena menyerahkan kebebasannya pada kata 'nanti'",
        philosophicalConsequence:
          "Penafsiran pertama Josef K.: manusia mengkhianati hidupnya sendiri dengan menunggu restu otoritas untuk menjalani kebenarannya.",
      },
      {
        id: "c3-both",
        label: "Keduanya terkurung dalam mesin yang sama tanpa kebebasan sejati",
        philosophicalConsequence:
          "Penafsiran Pastor yang mengguncang Josef K.: penjaga pun menghabiskan seluruh hidupnya berdiri di ambang luar tanpa pernah masuk ke bagian dalam Hukum.",
      },
    ],
  },
];
