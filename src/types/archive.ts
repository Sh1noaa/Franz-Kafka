export type ArchiveTheme = "crimson" | "parchment";

export type WorkCategory =
  | "novel-anumerta"
  | "novela"
  | "parabel"
  | "cerpen"
  | "surat-otobiografi"
  | "esai-hukum";

export type LiteraryPeriod =
  | "awal-praha-1904-1911"
  | "terobosan-1912-1915"
  | "masa-perang-zurau-1916-1919"
  | "tahun-akhir-1920-1924";

export interface CharacterNode {
  id: string;
  name: string;
  role: string;
  allegoricalFunction: string;
  relationToProtagonist: string;
}

export interface BilingualPassage {
  id: string;
  contextLabel: string;
  germanOriginal: string;
  indonesianTranslation: string;
  literaryNote: string;
}

export interface StructuralChapter {
  order: string;
  title: string;
  tensionLevel: number;
  summary: string;
  philosophicalPivot: string;
}

export interface LiteraryWork {
  id: string;
  catalogCode: string;
  germanTitle: string;
  indonesianTitle: string;
  yearWritten: string;
  yearPublished: string;
  publicationStatus: "Diterbitkan Semasa Hidup" | "Anumerta oleh Max Brod";
  publisherOriginal: string;
  category: WorkCategory;
  period: LiteraryPeriod;
  manuscriptFate: string;
  openingThesis: string;
  synopsis: string;
  philosophicalExegesis: string[];
  structuralAnatomy: StructuralChapter[];
  keyMotifs: {
    motif: string;
    symbolism: string;
  }[];
  characters: CharacterNode[];
  excerpts: BilingualPassage[];
  historicalContext: string;
}

export interface CircadianSlot {
  id: string;
  hourRange: string;
  startHour: number;
  endHour: number;
  realm: "siang-birokrasi" | "jeda-pemulihan" | "malam-sastra";
  location: string;
  title: string;
  activitySummary: string;
  primarySourceQuote: string;
  sourceCitation: string;
  biographicalDetail: string;
}

export interface BiographyChapter {
  id: string;
  years: string;
  title: string;
  subtitle: string;
  pragueAddress: string;
  narrative: string[];
  definingTension: string;
  historicalArtifact: string;
}

export interface PhotoHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  detail: string;
  archiveCode: string;
}

export interface BureaucracyDossier {
  id: string;
  dossierNumber: string;
  year: number;
  department: string;
  officialGermanTitle: string;
  indonesianTitle: string;
  industrialSector: string;
  historicalSummary: string;
  technicalFindings: string[];
  literaryEchoWork: string;
  literaryEchoAnalysis: string;
  archivalSource: string;
}

export interface PhilosophicalConcept {
  id: string;
  code: string;
  germanTerm: string;
  indonesianTitle: string;
  shortDefinition: string;
  coreQuestion: string;
  essayParagraphs: string[];
  primaryTextAnchors: {
    workTitle: string;
    evidence: string;
  }[];
  relatedConceptIds: string[];
  coordinates: {
    x: number;
    y: number;
  };
}

export interface ThinkerDialogue {
  id: string;
  thinkerName: string;
  lifespan: string;
  tradition: string;
  keyWorkOnKafka: string;
  yearOfWork: string;
  centralThesis: string;
  convergenceWithKafka: string;
  divergenceFromKafka: string;
  verifiedQuoteIndonesian: string;
  citationDetail: string;
  essayAnalysis: string[];
}

export interface ZurauAphorism {
  number: string;
  numericOrder: number;
  theme:
    | "kesabaran-dan-dosa"
    | "jalan-dan-tujuan"
    | "kebenaran-dan-kebohongan"
    | "keterasingan-dan-dunia"
    | "waktu-dan-keabadian"
    | "iman-dan-ketidakpastian";
  germanText: string;
  indonesianText: string;
  commentary: string;
  crossReference: string;
}

export interface ArchivalLetter {
  id: string;
  catalogId: string;
  date: string;
  year: number;
  originPlace: string;
  recipientName: string;
  recipientRelation: string;
  subjectTitle: string;
  emotionalRegister:
    | "pengakuan-batin"
    | "kegelisahan-hukum"
    | "cinta-dan-jarak"
    | "persahabatan-sastra"
    | "ketenangan-akhir";
  germanExcerpt: string;
  indonesianExcerpt: string;
  historicalBackground: string;
  philosophicalSignificance: string;
  sourceEdition: string;
}

export interface PragueLandmark {
  id: string;
  mapCode: string;
  name: string;
  czechName: string;
  germanHistoricalName: string;
  yearsActive: string;
  district: "Stare Mesto" | "Josefov" | "Mala Strana" | "Hradcany" | "Nove Mesto" | "Luar Praha";
  svgX: number;
  svgY: number;
  category: "kediaman" | "pendidikan-hukum" | "kantor-asuransi" | "salon-sastra" | "sanatorium-peristirahatan";
  historicalAddress: string;
  architecturalNote: string;
  biographicalRole: string;
  connectedWorks: string[];
  walkingOrder: number;
}

export interface ChronologyMilestone {
  id: string;
  dateLabel: string;
  year: number;
  era:
    | "1883-1905"
    | "1906-1911"
    | "1912-1916"
    | "1917-1921"
    | "1922-1924"
    | "warisan-pasca-1924";
  location: string;
  category: "biografi" | "naskah" | "hukum" | "kesehatan" | "sejarah-arsip";
  headline: string;
  detail: string;
  primaryDocument: string;
}

export interface TestamentExhibit {
  id: string;
  exhibitCode: string;
  medium: string;
  estimatedDate: string;
  addressedTo: string;
  germanInstruction: string;
  indonesianInstruction: string;
  exceptionsListed: string[];
  brodCounterArgument: string;
  ethicalQuestion: string;
}

export interface GermanLexiconEntry {
  id: string;
  term: string;
  phoneticHint: string;
  grammaticalGender: string;
  literalMeaning: string;
  philosophicalMeaning: string;
  translationDilemma: string;
  keyWorkAppearance: string;
  exampleSentenceGerman: string;
  exampleSentenceIndonesian: string;
}

export interface ScholarlyQuestion {
  id: string;
  code: string;
  category: "terjemahan" | "biografi" | "filsafat" | "wasiat-naskah";
  question: string;
  shortAnswer: string;
  deepExplanation: string[];
  primaryReference: string;
}

export interface StudyNoteItem {
  id: string;
  createdAtIso: string;
  sectionAnchor: string;
  referenceCode: string;
  referenceTitle: string;
  personalReflection: string;
  tag: "kutipan" | "analisis" | "pertanyaan" | "perbandingan";
}

export interface SearchResultEntry {
  id: string;
  kind:
    | "karya"
    | "aforisme"
    | "surat"
    | "konsep"
    | "lokasi"
    | "kronologi"
    | "istilah";
  code: string;
  title: string;
  subtitle: string;
  snippet: string;
  sectionHref: string;
  score: number;
}
