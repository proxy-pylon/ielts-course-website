"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { BookmarkPlus, CheckCircle2, Loader2, X } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  deleteRemoteVocabCard,
  loadLocalVocabCards,
  migrateGuestVocabToRemote,
  saveLocalVocabCards,
  subscribeLocalVocab,
  upsertRemoteVocabCard,
} from "@/lib/storage/vocab-storage";
import {
  cleanWord,
  highlightWordInSentence,
  lookupEnglishDefinition,
} from "@/lib/vocab/mining";
import type { VocabCard } from "@/lib/schemas/vocab";

export interface MineRequest {
  word: string;
  sentence: string;
  sourceTitle?: string;
}

interface VocabContextValue {
  cards: VocabCard[];
  isLoaded: boolean;
  savedWordsLower: Set<string>;
  openMineModal: (req: MineRequest) => void;
  addOrUpdateCard: (
    input: Omit<VocabCard, "id" | "createdAt"> & {
      id?: string;
      createdAt?: string;
    }
  ) => VocabCard;
  deleteCard: (id: string) => void;
}

const VocabContext = createContext<VocabContextValue | null>(null);

function makeCardId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `card-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

export function VocabProvider({ children }: { children: ReactNode }) {
  const { user, authLoading } = useProgress();
  const supabase = createSupabaseBrowserClient();

  const [cards, setCards] = useState<VocabCard[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Modal state for mining a clicked word
  const [activeRequest, setActiveRequest] = useState<MineRequest | null>(null);
  const [draftWord, setDraftWord] = useState("");
  const [draftSentence, setDraftSentence] = useState("");
  const [draftMeaning, setDraftMeaning] = useState("");
  const [draftPos, setDraftPos] = useState("");
  const [draftNote, setDraftNote] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupMissing, setLookupMissing] = useState(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const userRef = useRef(user);
  userRef.current = user;
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  // Load cards (local for guests, synced Supabase for signed-in users)
  useEffect(() => {
    if (authLoading) return;

    let cancelled = false;

    if (!user || !supabase) {
      setCards(loadLocalVocabCards());
      setIsLoaded(true);
      return;
    }

    const guestCards = loadLocalVocabCards();
    void migrateGuestVocabToRemote(supabase, user.id, guestCards)
      .then((merged) => {
        if (cancelled) return;
        if (guestCards.length > 0) {
          saveLocalVocabCards([]);
        }
        setCards(merged);
        setIsLoaded(true);
      })
      .catch(() => {
        if (cancelled) return;
        // Fallback to local if vocab_cards table isn't created yet
        setCards(guestCards);
        setIsLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [user, authLoading, supabase]);

  useEffect(() => {
    return subscribeLocalVocab(() => {
      if (!userRef.current) {
        setCards(loadLocalVocabCards());
      }
    });
  }, []);

  const addOrUpdateCard = useCallback(
    (
      input: Omit<VocabCard, "id" | "createdAt"> & {
        id?: string;
        createdAt?: string;
      }
    ): VocabCard => {
      const card: VocabCard = {
        id: input.id ?? makeCardId(),
        word: cleanWord(input.word) || input.word.trim(),
        sentence: input.sentence.trim(),
        meaning: input.meaning.trim(),
        partOfSpeech: input.partOfSpeech?.trim() || undefined,
        note: input.note?.trim() || undefined,
        sourceTitle: input.sourceTitle?.trim() || undefined,
        createdAt: input.createdAt ?? new Date().toISOString(),
      };

      const existingIdx = cardsRef.current.findIndex((c) => c.id === card.id);
      const nextCards =
        existingIdx >= 0
          ? cardsRef.current.map((c) => (c.id === card.id ? card : c))
          : [card, ...cardsRef.current];

      cardsRef.current = nextCards;
      setCards(nextCards);

      const currentUser = userRef.current;
      if (currentUser && supabase) {
        void upsertRemoteVocabCard(supabase, currentUser.id, card).catch(() => {
          // Persist locally as fallback if table hasn't been created yet
          saveLocalVocabCards(nextCards);
        });
      } else {
        saveLocalVocabCards(nextCards);
      }

      return card;
    },
    [supabase]
  );

  const deleteCard = useCallback(
    (id: string) => {
      const nextCards = cardsRef.current.filter((c) => c.id !== id);
      cardsRef.current = nextCards;
      setCards(nextCards);

      const currentUser = userRef.current;
      if (currentUser && supabase) {
        void deleteRemoteVocabCard(supabase, currentUser.id, id).catch(() => {
          saveLocalVocabCards(nextCards);
        });
      } else {
        saveLocalVocabCards(nextCards);
      }
    },
    [supabase]
  );

  // Auto-lookup definition whenever a word is clicked
  useEffect(() => {
    if (!activeRequest) return;

    const cleaned = cleanWord(activeRequest.word);
    setDraftWord(cleaned);
    setDraftSentence(activeRequest.sentence);
    setDraftMeaning("");
    setDraftPos("");
    setDraftNote("");
    setLookupMissing(false);

    // If word is already saved, prefill existing meaning/note for quick review or edit
    const existing = cardsRef.current.find(
      (c) => c.word.toLowerCase() === cleaned.toLowerCase()
    );
    if (existing) {
      setDraftMeaning(existing.meaning);
      setDraftPos(existing.partOfSpeech ?? "");
      setDraftNote(existing.note ?? "");
      setLookingUp(false);
      return;
    }

    const controller = new AbortController();
    setLookingUp(true);
    void lookupEnglishDefinition(cleaned, controller.signal).then((result) => {
      if (controller.signal.aborted) return;
      setLookingUp(false);
      if (result) {
        setDraftMeaning(result.meaning);
        setDraftPos(result.partOfSpeech ?? "");
      } else {
        setLookupMissing(true);
      }
    });

    return () => {
      controller.abort();
    };
  }, [activeRequest]);

  // Escape closes modal
  useEffect(() => {
    if (!activeRequest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveRequest(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeRequest]);

  const openMineModal = useCallback((req: MineRequest) => {
    setActiveRequest(req);
  }, []);

  const handleSaveModal = (e: FormEvent) => {
    e.preventDefault();
    if (!draftWord.trim() || !draftMeaning.trim() || !draftSentence.trim()) {
      return;
    }
    addOrUpdateCard({
      word: draftWord,
      sentence: draftSentence,
      meaning: draftMeaning,
      partOfSpeech: draftPos,
      note: draftNote,
      sourceTitle: activeRequest?.sourceTitle,
    });
    const savedLabel = draftWord.trim();
    setActiveRequest(null);
    setSavedToast(`Saved "${savedLabel}" to Word Bank`);
    setTimeout(() => {
      setSavedToast((prev) =>
        prev === `Saved "${savedLabel}" to Word Bank` ? null : prev
      );
    }, 2600);
  };

  const savedWordsLower = useMemo(
    () => new Set(cards.map((c) => c.word.toLowerCase())),
    [cards]
  );

  return (
    <VocabContext.Provider
      value={{
        cards,
        isLoaded,
        savedWordsLower,
        openMineModal,
        addOrUpdateCard,
        deleteCard,
      }}
    >
      {children}

      {/* Sentence Mining Save Modal */}
      {activeRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveRequest(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Add word to Word Bank"
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700 ring-1 ring-amber-200/80">
                  <BookmarkPlus className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Add to Word Bank
                  </h2>
                  {activeRequest.sourceTitle && (
                    <p className="text-xs text-slate-500">
                      From: {activeRequest.sourceTitle}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveRequest(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Front-of-card sentence preview */}
            <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5">
              <p className="mb-1 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                Card Front (Context Sentence)
              </p>
              <p className="font-serif text-sm leading-relaxed text-slate-800 sm:text-base">
                {highlightWordInSentence(draftSentence, draftWord).map(
                  (seg, idx) =>
                    seg.highlighted ? (
                      <mark
                        key={idx}
                        className="rounded-xs bg-amber-200/80 px-1 py-0.5 font-semibold text-slate-900"
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <span key={idx}>{seg.text}</span>
                    )
                )}
              </p>
            </div>

            <form onSubmit={handleSaveModal} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Word
                  </label>
                  <input
                    type="text"
                    required
                    value={draftWord}
                    onChange={(e) => setDraftWord(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Part of speech
                  </label>
                  <input
                    type="text"
                    value={draftPos}
                    onChange={(e) => setDraftPos(e.target.value)}
                    placeholder="noun / verb"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-slate-700">
                    Meaning (Card Back)
                  </label>
                  {lookingUp && (
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      Looking up definition…
                    </span>
                  )}
                  {lookupMissing && !lookingUp && (
                    <span className="text-xs text-slate-400">
                      Type your own meaning or translation
                    </span>
                  )}
                </div>
                <textarea
                  required
                  rows={2}
                  value={draftMeaning}
                  onChange={(e) => setDraftMeaning(e.target.value)}
                  placeholder="Definition or translation…"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Personal note / translation (optional)
                </label>
                <input
                  type="text"
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="e.g. synonym, translation, memory cue"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveRequest(null)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
                >
                  <BookmarkPlus className="h-4 w-4" />
                  <span>Save Card</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subtle Toast on Save */}
      {savedToast && (
        <div
          role="status"
          className="fixed right-4 bottom-20 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{savedToast}</span>
        </div>
      )}
    </VocabContext.Provider>
  );
}

export function useVocab(): VocabContextValue {
  const ctx = useContext(VocabContext);
  if (!ctx) {
    throw new Error("useVocab must be used inside VocabProvider");
  }
  return ctx;
}
