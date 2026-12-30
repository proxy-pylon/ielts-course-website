import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { VocabCardSchema, type VocabCard } from "@/lib/schemas/vocab";

const LOCAL_STORAGE_KEY = "ielts-vocab-bank-v1";
const LOCAL_RATINGS_KEY = "ielts-vocab-ratings-v1";
const CHANGE_EVENT = "ielts-vocab-bank-changed";

interface VocabCardRow {
  id: string;
  user_id: string;
  word: string;
  sentence: string;
  meaning: string;
  part_of_speech: string | null;
  note: string | null;
  source_title: string | null;
  strength?: number | null;
  review_count?: number | null;
  last_reviewed_at?: string | null;
  created_at: string;
}

interface LocalRatingMeta {
  strength: number;
  reviewCount: number;
  lastReviewedAt?: string;
}

function loadLocalRatingsMap(): Record<string, LocalRatingMeta> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_RATINGS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, LocalRatingMeta>)
      : {};
  } catch {
    return {};
  }
}

export function saveLocalRatingMeta(card: VocabCard): void {
  if (typeof window === "undefined") return;
  try {
    const map = loadLocalRatingsMap();
    map[card.id] = {
      strength: card.strength ?? 0,
      reviewCount: card.reviewCount ?? 0,
      lastReviewedAt: card.lastReviewedAt,
    };
    window.localStorage.setItem(LOCAL_RATINGS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage errors
  }
}

export function loadLocalVocabCards(): VocabCard[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = z.array(VocabCardSchema).safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function saveLocalVocabCards(cards: VocabCard[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cards));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function subscribeLocalVocab(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_STORAGE_KEY) listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

function rowToCard(
  row: VocabCardRow,
  localRatings?: Record<string, LocalRatingMeta>
): VocabCard {
  const local = localRatings?.[row.id];
  const hasRemoteRatings =
    typeof row.strength === "number" || typeof row.review_count === "number";

  return {
    id: row.id,
    word: row.word,
    sentence: row.sentence,
    meaning: row.meaning,
    partOfSpeech: row.part_of_speech ?? undefined,
    note: row.note ?? undefined,
    sourceTitle: row.source_title ?? undefined,
    createdAt: row.created_at,
    strength: hasRemoteRatings ? row.strength ?? 0 : local?.strength ?? 0,
    reviewCount: hasRemoteRatings
      ? row.review_count ?? 0
      : local?.reviewCount ?? 0,
    lastReviewedAt: hasRemoteRatings
      ? row.last_reviewed_at ?? undefined
      : local?.lastReviewedAt,
  };
}

function cardToRow(userId: string, card: VocabCard, includeRatings = true) {
  const base = {
    id: card.id,
    user_id: userId,
    word: card.word,
    sentence: card.sentence,
    meaning: card.meaning,
    part_of_speech: card.partOfSpeech ?? null,
    note: card.note ?? null,
    source_title: card.sourceTitle ?? null,
    created_at: card.createdAt,
    updated_at: new Date().toISOString(),
  };

  if (!includeRatings) return base;
  return {
    ...base,
    strength: card.strength ?? 0,
    review_count: card.reviewCount ?? 0,
    last_reviewed_at: card.lastReviewedAt ?? null,
  };
}

export async function fetchRemoteVocabCards(
  supabase: SupabaseClient,
  userId: string
): Promise<VocabCard[]> {
  const localRatings = loadLocalRatingsMap();
  const { data, error } = await supabase
    .from("vocab_cards")
    .select(
      "id, user_id, word, sentence, meaning, part_of_speech, note, source_title, strength, review_count, last_reviewed_at, created_at"
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (!error) {
    return ((data ?? []) as VocabCardRow[]).map((r) => rowToCard(r, localRatings));
  }

  // Fallback if the user hasn't run the strength/review_count SQL migration yet
  const fallback = await supabase
    .from("vocab_cards")
    .select(
      "id, user_id, word, sentence, meaning, part_of_speech, note, source_title, created_at"
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (fallback.error) throw fallback.error;
  return ((fallback.data ?? []) as VocabCardRow[]).map((r) =>
    rowToCard(r, localRatings)
  );
}

export async function upsertRemoteVocabCard(
  supabase: SupabaseClient,
  userId: string,
  card: VocabCard
): Promise<void> {
  saveLocalRatingMeta(card);
  const { error } = await supabase
    .from("vocab_cards")
    .upsert(cardToRow(userId, card, true), { onConflict: "id" });

  if (!error) return;

  // Fallback without new columns if migration hasn't been run yet
  const fallback = await supabase
    .from("vocab_cards")
    .upsert(cardToRow(userId, card, false), { onConflict: "id" });
  if (fallback.error) throw fallback.error;
}

export async function deleteRemoteVocabCard(
  supabase: SupabaseClient,
  userId: string,
  cardId: string
): Promise<void> {
  const { error } = await supabase
    .from("vocab_cards")
    .delete()
    .eq("id", cardId)
    .eq("user_id", userId);
  if (error) throw error;
}

export async function migrateGuestVocabToRemote(
  supabase: SupabaseClient,
  userId: string,
  guestCards: VocabCard[]
): Promise<VocabCard[]> {
  const remoteCards = await fetchRemoteVocabCards(supabase, userId);
  if (guestCards.length === 0) return remoteCards;

  const existingKeys = new Set(
    remoteCards.map((c) => `${c.word.toLowerCase()}|${c.sentence}`)
  );
  const toUpload = guestCards.filter(
    (c) => !existingKeys.has(`${c.word.toLowerCase()}|${c.sentence}`)
  );

  if (toUpload.length > 0) {
    const { error } = await supabase
      .from("vocab_cards")
      .upsert(
        toUpload.map((c) => cardToRow(userId, c, true)),
        { onConflict: "id" }
      );
    if (error) {
      const fallback = await supabase
        .from("vocab_cards")
        .upsert(
          toUpload.map((c) => cardToRow(userId, c, false)),
          { onConflict: "id" }
        );
      if (fallback.error) throw fallback.error;
    }
  }

  return [...toUpload, ...remoteCards].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}
