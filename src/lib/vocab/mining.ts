export interface WordToken {
  text: string;
  isWord: boolean;
  startIndex: number;
}

const WORD_REGEX = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['’-][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;

const ABBREVIATIONS = new Set([
  "dr",
  "mr",
  "mrs",
  "ms",
  "prof",
  "st",
  "vs",
  "etc",
  "e.g",
  "i.e",
  "a.m",
  "p.m",
]);

export function tokenizeText(text: string): WordToken[] {
  const tokens: WordToken[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(WORD_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      tokens.push({
        text: text.slice(lastIndex, start),
        isWord: false,
        startIndex: lastIndex,
      });
    }
    tokens.push({
      text: match[0],
      isWord: true,
      startIndex: start,
    });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    tokens.push({
      text: text.slice(lastIndex),
      isWord: false,
      startIndex: lastIndex,
    });
  }

  return tokens;
}

export function cleanWord(raw: string): string {
  return raw.replace(/^['’-]+|['’-]+$/g, "").trim();
}

function isSentenceBoundary(text: string, punctuationIdx: number): boolean {
  const ch = text[punctuationIdx];
  if (ch !== "." && ch !== "!" && ch !== "?") return false;

  // Next char must be end-of-string, whitespace, or closing quote/paren followed by whitespace/end
  let nextIdx = punctuationIdx + 1;
  while (
    nextIdx < text.length &&
    (text[nextIdx] === '"' ||
      text[nextIdx] === "'" ||
      text[nextIdx] === "”" ||
      text[nextIdx] === "’" ||
      text[nextIdx] === ")")
  ) {
    nextIdx++;
  }
  if (nextIdx < text.length && !/\s/.test(text[nextIdx])) {
    return false;
  }

  if (ch === ".") {
    // Avoid splitting decimals or common abbreviations like "Dr." or "p.m."
    const before = text.slice(Math.max(0, punctuationIdx - 6), punctuationIdx);
    if (/\d$/.test(before)) return false;
    const abbrevMatch = before.match(/([A-Za-z.]+)$/);
    if (abbrevMatch && ABBREVIATIONS.has(abbrevMatch[1].toLowerCase())) {
      return false;
    }
  }

  return true;
}

/**
 * Extracts the complete sentence from `fullText` containing `charIndex`.
 */
export function extractSentenceAtOffset(
  fullText: string,
  charIndex: number
): string {
  const safeIndex = Math.max(0, Math.min(charIndex, fullText.length - 1));

  let start = 0;
  for (let i = safeIndex - 1; i >= 0; i--) {
    if (isSentenceBoundary(fullText, i)) {
      start = i + 1;
      break;
    }
  }

  let end = fullText.length;
  for (let i = safeIndex; i < fullText.length; i++) {
    if (isSentenceBoundary(fullText, i)) {
      end = i + 1;
      while (
        end < fullText.length &&
        (fullText[end] === '"' ||
          fullText[end] === "'" ||
          fullText[end] === "”" ||
          fullText[end] === "’")
      ) {
        end++;
      }
      break;
    }
  }

  return fullText.slice(start, end).trim();
}

export interface HighlightSegment {
  text: string;
  highlighted: boolean;
}

/**
 * Highlights occurrences of `targetWord` inside `sentence` (case-insensitive, word boundaries).
 */
export function highlightWordInSentence(
  sentence: string,
  targetWord: string
): HighlightSegment[] {
  const cleaned = cleanWord(targetWord);
  if (!cleaned) return [{ text: sentence, highlighted: false }];

  const escaped = cleaned.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`\\b${escaped}\\b`, "gi");
  const segments: HighlightSegment[] = [];
  let lastIndex = 0;

  for (const match of sentence.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      segments.push({
        text: sentence.slice(lastIndex, idx),
        highlighted: false,
      });
    }
    segments.push({ text: match[0], highlighted: true });
    lastIndex = idx + match[0].length;
  }

  if (segments.length === 0) {
    return [{ text: sentence, highlighted: false }];
  }

  if (lastIndex < sentence.length) {
    segments.push({ text: sentence.slice(lastIndex), highlighted: false });
  }
  return segments;
}

export interface DictionaryLookupResult {
  word: string;
  partOfSpeech?: string;
  meaning: string;
  phonetic?: string;
}

function buildLookupCandidates(rawWord: string): string[] {
  const lower = cleanWord(rawWord).toLowerCase();
  if (!lower) return [];

  const set = new Set<string>([lower]);
  // British -> American spelling fallback for dictionaryapi.dev
  if (lower.endsWith("ise")) set.add(`${lower.slice(0, -3)}ize`);
  if (lower.endsWith("ised")) set.add(`${lower.slice(0, -4)}ize`);
  if (lower.endsWith("ising")) set.add(`${lower.slice(0, -5)}ize`);
  if (lower.endsWith("our")) set.add(`${lower.slice(0, -3)}or`);

  // Basic English inflection stripping
  if (lower.endsWith("ies") && lower.length > 4) {
    set.add(`${lower.slice(0, -3)}y`);
  }
  if (lower.endsWith("ied") && lower.length > 4) {
    set.add(`${lower.slice(0, -3)}y`);
  }
  if (lower.endsWith("es") && lower.length > 3) {
    set.add(lower.slice(0, -2));
  }
  if (lower.endsWith("s") && !lower.endsWith("ss") && lower.length > 3) {
    set.add(lower.slice(0, -1));
  }
  if (lower.endsWith("ed") && lower.length > 4) {
    set.add(lower.slice(0, -2));
    set.add(lower.slice(0, -1));
  }
  if (lower.endsWith("ing") && lower.length > 5) {
    set.add(lower.slice(0, -3));
    set.add(`${lower.slice(0, -3)}e`);
  }

  return Array.from(set);
}

/**
 * Looks up a concise English definition from the free dictionaryapi.dev endpoint.
 * Returns null gracefully if the word isn't found or the network is unavailable.
 */
export async function lookupEnglishDefinition(
  rawWord: string,
  signal?: AbortSignal
): Promise<DictionaryLookupResult | null> {
  const candidates = buildLookupCandidates(rawWord);

  for (const candidate of candidates) {
    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
          candidate
        )}`,
        { signal }
      );
      if (!res.ok) continue;
      const data = (await res.json()) as Array<{
        word?: string;
        phonetic?: string;
        meanings?: Array<{
          partOfSpeech?: string;
          definitions?: Array<{ definition?: string }>;
        }>;
      }>;
      const first = data[0];
      const firstMeaning = first?.meanings?.[0];
      const firstDef = firstMeaning?.definitions?.[0]?.definition;
      if (firstDef) {
        return {
          word: first.word ?? candidate,
          partOfSpeech: firstMeaning?.partOfSpeech,
          meaning: firstDef,
          phonetic: first.phonetic,
        };
      }
    } catch {
      if (signal?.aborted) return null;
    }
  }

  return null;
}
