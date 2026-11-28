import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

/**
 * R-06: Plus Jakarta Sans untuk tajuk poster (ketegasan neo-grotesk seperti referensi),
 * Newsreader untuk esai panjang (serif buku cetak), IBM Plex Mono khusus label nomor arsip.
 */
const sans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const serif = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://franzkafka-three.vercel.app"),
  title: "Franz Kafka: Monografi Filosofis & Arsip Praha | Karya Razief Afkar Rusli",
  description:
    "Arsip monografi filosofis Franz Kafka (1883 sampai 1924) oleh Razief Afkar Rusli: kehidupan ganda Praha, berkas asuransi kecelakaan kerja, 22 karya sastra, 109 aforisme Zürau, surat, peta Praha, kronologi, dan glosarium istilah Jerman.",
  keywords: [
    "Franz Kafka",
    "Razief Afkar Rusli",
    "Filsafat Franz Kafka",
    "Arsip Franz Kafka",
    "Monografi Franz Kafka",
    "Aforisme Zurau",
    "Der Process",
    "Die Verwandlung",
    "Kafkaesque",
  ],
  authors: [{ name: "Razief Afkar Rusli" }],
  creator: "Razief Afkar Rusli",
  publisher: "Razief Afkar Rusli",
  verification: {
    google: "bM9GN2BDPy7vHCP-09xzjfVqQw-_PVlGPbt4H33-AF4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://franzkafka-three.vercel.app",
    title: "Franz Kafka: Monografi Filosofis & Arsip Praha | Razief Afkar Rusli",
    description:
      "Arsip monografi filosofis Franz Kafka oleh Razief Afkar Rusli: 22 karya, 109 Aforisme Zürau, 28 surat historis, peta Praha, kronologi, dan mesin halftone interaktif.",
    siteName: "Monografi Franz Kafka oleh Razief Afkar Rusli",
  },
  twitter: {
    card: "summary_large_image",
    title: "Franz Kafka: Monografi Filosofis & Arsip Praha | Razief Afkar Rusli",
    description:
      "Arsip monografi filosofis Franz Kafka oleh Razief Afkar Rusli.",
    creator: "Razief Afkar Rusli",
  },
};

const JSON_LD_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: "https://franzkafka-three.vercel.app",
  name: "Franz Kafka: Monografi Filosofis & Arsip Praha",
  description:
    "Arsip monografi filosofis Franz Kafka (1883 sampai 1924) yang dirancang dan disusun oleh Razief Afkar Rusli.",
  inLanguage: "id",
  author: {
    "@type": "Person",
    name: "Razief Afkar Rusli",
  },
  creator: {
    "@type": "Person",
    name: "Razief Afkar Rusli",
  },
  about: {
    "@type": "Person",
    name: "Franz Kafka",
    birthDate: "1883-07-03",
    deathDate: "1924-06-03",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8B1A19",
};

/**
 * Skrip kecil sebelum hidrasi agar tema tersimpan langsung diterapkan
 * tanpa kedipan warna (rendering-hydration-no-flicker).
 */
const THEME_BOOT_SCRIPT = `(function(){try{var t=localStorage.getItem("franz_kafka_theme_v1");if(t==="parchment"||t==="crimson"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      data-theme="crimson"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
