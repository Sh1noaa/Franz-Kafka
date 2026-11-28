/**
 * Mesin Pencarian Terpadu Seluruh Arsip Monografi Franz Kafka
 * Mengindeks karya sastra, 109 Aforisme Zürau, korespondensi, konsep filosofis,
 * lokasi Praha, kronologi, dan glosarium istilah Jerman.
 */

import type { SearchResultEntry } from "@/types/archive";
import { ALL_LITERARY_WORKS } from "@/data/works-index";
import { ALL_ZURAU_APHORISMS } from "@/data/zurau-index";
import { ARCHIVAL_LETTERS } from "@/data/correspondence-archive";
import { PHILOSOPHICAL_CONCEPTS } from "@/data/philosophy-concepts";
import { PRAGUE_LANDMARKS } from "@/data/prague-landmarks";
import { CHRONOLOGY_MILESTONES } from "@/data/chronology-events";
import { GERMAN_LEXICON_ENTRIES } from "@/data/german-lexicon";

interface IndexedDocument {
  id: string;
  kind: SearchResultEntry["kind"];
  code: string;
  title: string;
  subtitle: string;
  searchableTitle: string;
  searchableBody: string;
  snippetSource: string;
  sectionHref: string;
}

let cachedIndex: IndexedDocument[] | null = null;

function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function buildSearchIndex(): IndexedDocument[] {
  if (cachedIndex) return cachedIndex;

  const docs: IndexedDocument[] = [];

  for (const work of ALL_LITERARY_WORKS) {
    docs.push({
      id: `work:${work.id}`,
      kind: "karya",
      code: work.catalogCode,
      title: `${work.germanTitle} (${work.indonesianTitle})`,
      subtitle: `${work.yearWritten} / ${work.publicationStatus}`,
      searchableTitle: normalizeQuery(`${work.germanTitle} ${work.indonesianTitle} ${work.catalogCode}`),
      searchableBody: normalizeQuery(
        `${work.openingThesis} ${work.synopsis} ${work.keyMotifs.map((m) => m.motif).join(" ")}`
      ),
      snippetSource: work.openingThesis,
      sectionHref: "#karya-utama",
    });
  }

  for (const aph of ALL_ZURAU_APHORISMS) {
    docs.push({
      id: `zurau:${aph.number}`,
      kind: "aforisme",
      code: `ZUR-${aph.number}`,
      title: `Aforisme Zürau #${aph.number}`,
      subtitle: aph.germanText,
      searchableTitle: normalizeQuery(`aforisme zurau ${aph.number} ${aph.germanText}`),
      searchableBody: normalizeQuery(`${aph.indonesianText} ${aph.commentary} ${aph.crossReference}`),
      snippetSource: aph.indonesianText,
      sectionHref: "#malam-dan-surat",
    });
  }

  for (const letter of ARCHIVAL_LETTERS) {
    docs.push({
      id: `letter:${letter.id}`,
      kind: "surat",
      code: letter.catalogId,
      title: `${letter.subjectTitle} (kepada ${letter.recipientName})`,
      subtitle: `${letter.date}, ${letter.originPlace}`,
      searchableTitle: normalizeQuery(
        `${letter.subjectTitle} ${letter.recipientName} ${letter.year} ${letter.originPlace}`
      ),
      searchableBody: normalizeQuery(
        `${letter.germanExcerpt} ${letter.indonesianExcerpt} ${letter.historicalBackground}`
      ),
      snippetSource: letter.indonesianExcerpt,
      sectionHref: "#malam-dan-surat",
    });
  }

  for (const concept of PHILOSOPHICAL_CONCEPTS) {
    docs.push({
      id: `concept:${concept.id}`,
      kind: "konsep",
      code: concept.code,
      title: `${concept.indonesianTitle} (${concept.germanTerm})`,
      subtitle: "Konsep Filsafat Kafkaesque",
      searchableTitle: normalizeQuery(
        `${concept.indonesianTitle} ${concept.germanTerm} ${concept.code}`
      ),
      searchableBody: normalizeQuery(
        `${concept.shortDefinition} ${concept.coreQuestion} ${concept.essayParagraphs.join(" ")}`
      ),
      snippetSource: concept.shortDefinition,
      sectionHref: "#filsafat",
    });
  }

  for (const landmark of PRAGUE_LANDMARKS) {
    docs.push({
      id: `prague:${landmark.id}`,
      kind: "lokasi",
      code: landmark.mapCode,
      title: landmark.name,
      subtitle: `${landmark.district} / ${landmark.yearsActive}`,
      searchableTitle: normalizeQuery(
        `${landmark.name} ${landmark.czechName} ${landmark.germanHistoricalName} ${landmark.district}`
      ),
      searchableBody: normalizeQuery(
        `${landmark.historicalAddress} ${landmark.biographicalRole} ${landmark.connectedWorks.join(" ")}`
      ),
      snippetSource: landmark.biographicalRole,
      sectionHref: "#peta-praha",
    });
  }

  for (const item of CHRONOLOGY_MILESTONES) {
    docs.push({
      id: `chrono:${item.id}`,
      kind: "kronologi",
      code: String(item.year),
      title: item.headline,
      subtitle: `${item.dateLabel} / ${item.location}`,
      searchableTitle: normalizeQuery(`${item.headline} ${item.dateLabel} ${item.location}`),
      searchableBody: normalizeQuery(`${item.detail} ${item.primaryDocument}`),
      snippetSource: item.detail,
      sectionHref: "#kronologi",
    });
  }

  for (const entry of GERMAN_LEXICON_ENTRIES) {
    docs.push({
      id: `lex:${entry.id}`,
      kind: "istilah",
      code: entry.grammaticalGender.toUpperCase(),
      title: `${entry.term} (${entry.literalMeaning})`,
      subtitle: entry.keyWorkAppearance,
      searchableTitle: normalizeQuery(`${entry.term} ${entry.literalMeaning}`),
      searchableBody: normalizeQuery(
        `${entry.philosophicalMeaning} ${entry.translationDilemma} ${entry.exampleSentenceIndonesian}`
      ),
      snippetSource: entry.philosophicalMeaning,
      sectionHref: "#glosarium-dan-tanya",
    });
  }

  cachedIndex = docs;
  return docs;
}

export function getArchiveIndexStats(): {
  totalDocuments: number;
  byKind: Record<SearchResultEntry["kind"], number>;
} {
  const index = buildSearchIndex();
  const byKind: Record<SearchResultEntry["kind"], number> = {
    karya: 0,
    aforisme: 0,
    surat: 0,
    konsep: 0,
    lokasi: 0,
    kronologi: 0,
    istilah: 0,
  };
  for (const doc of index) {
    byKind[doc.kind] += 1;
  }
  return { totalDocuments: index.length, byKind };
}

export function searchFullArchive(
  rawQuery: string,
  kindFilter: SearchResultEntry["kind"] | "semua" = "semua",
  limit = 24
): SearchResultEntry[] {
  const normalized = normalizeQuery(rawQuery);
  const index = buildSearchIndex();

  if (!normalized) {
    const base = kindFilter === "semua" ? index : index.filter((d) => d.kind === kindFilter);
    return base.slice(0, limit).map((doc) => ({
      id: doc.id,
      kind: doc.kind,
      code: doc.code,
      title: doc.title,
      subtitle: doc.subtitle,
      snippet: doc.snippetSource.slice(0, 175),
      sectionHref: doc.sectionHref,
      score: 1,
    }));
  }

  const tokens = normalized.split(/\s+/).filter((t) => t.length > 0);
  const matches: SearchResultEntry[] = [];

  for (const doc of index) {
    if (kindFilter !== "semua" && doc.kind !== kindFilter) continue;

    let score = 0;
    if (doc.searchableTitle.includes(normalized)) {
      score += 14;
    }
    if (doc.searchableBody.includes(normalized)) {
      score += 7;
    }

    let matchedTokenCount = 0;
    for (const token of tokens) {
      const inTitle = doc.searchableTitle.includes(token);
      const inBody = doc.searchableBody.includes(token);
      if (inTitle) {
        score += 6;
        matchedTokenCount += 1;
      } else if (inBody) {
        score += 2;
        matchedTokenCount += 1;
      }
    }

    if (score > 0 && matchedTokenCount === tokens.length) {
      matches.push({
        id: doc.id,
        kind: doc.kind,
        code: doc.code,
        title: doc.title,
        subtitle: doc.subtitle,
        snippet:
          doc.snippetSource.length > 185
            ? `${doc.snippetSource.slice(0, 182)}...`
            : doc.snippetSource,
        sectionHref: doc.sectionHref,
        score,
      });
    }
  }

  return matches.sort((a, b) => b.score - a.score).slice(0, limit);
}
