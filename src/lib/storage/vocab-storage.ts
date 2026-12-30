import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { VocabCardSchema, type VocabCard } from "@/lib/schemas/vocab";

const LOCAL_STORAGE_KEY = "ielts-vocab-bank-v1";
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
  created_at: string;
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

function rowToCard(row: VocabCardRow): VocabCard {
  return {
    id: row.id,
    word: row.word,
    sentence: row.sentence,
    meaning: row.meaning,
    partOfSpeech: row.part_of_speech ?? undefined,
    note: row.note ?? undefined,
    sourceTitle: row.source_title ?? undefined,
    createdAt: row.created_at,
  };
}

function cardToRow(userId: string, card: VocabCard) {
  return {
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
}

export async function fetchRemoteVocabCards(
  supabase: SupabaseClient,
  userId: string
): Promise<VocabCard[]> {
  const { data, error } = await supabase
    .from("vocab_cards")
    .select(
      "id, user_id, word, sentence, meaning, part_of_speech, note, source_title, created_at"
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return ((data ?? []) as VocabCardRow[]).map(rowToCard);
}

export async function upsertRemoteVocabCard(
  supabase: SupabaseClient,
  userId: string,
  card: VocabCard
): Promise<void> {
  const { error } = await supabase
    .from("vocab_cards")
    .upsert(cardToRow(userId, card), { onConflict: "id" });
  if (error) throw error;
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
        toUpload.map((c) => cardToRow(userId, c)),
        { onConflict: "id" }
      );
    if (error) throw error;
  }

  return [...toUpload, ...remoteCards].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}
