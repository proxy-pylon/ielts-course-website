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
import { BookmarkPlus, CheckCircle2, Loader2, Pencil, X } from "lucide-react";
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
  lookupEnglishDefinition,
} from "@/lib/vocab/mining";
import { applyVocabRating, type VocabRating } from "@/lib/vocab/scheduler";
import type { VocabCard } from "@/lib/schemas/vocab";

export interface AnchorRect {
  top: number;
  bottom: number;
  left: number;
  width: number;
}

export interface MineRequest {
  word: string;
  sentence: string;
  sourceTitle?: string;
  anchorRect?: AnchorRect;
}

interface VocabContextValue {
  cards: VocabCard[];
  isLoaded: boolean;
  savedWordsLower: Set<string>;
  miningEnabled: boolean;
  setMiningEnabled: (enabled: boolean) => void;
  toggleMining: () => void;
  openMinePopover: (req: MineRequest) => void;
  closeMinePopover: () => void;
  addOrUpdateCard: (
    input: Omit<VocabCard, "id" | "createdAt" | "strength" | "reviewCount"> & {
      id?: string;
      createdAt?: string;
      strength?: number;
      reviewCount?: number;
    }
  ) => VocabCard;
  rateCard: (id: string, rating: VocabRating) => VocabCard | null;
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
  const [miningEnabled, setMiningEnabled] = useState(true);

  // Compact popover state
  const [activeRequest, setActiveRequest] = useState<MineRequest | null>(null);
  const [existingCardId, setExistingCardId] = useState<string | null>(null);
  const [draftWord, setDraftWord] = useState("");
  const [draftSentence, setDraftSentence] = useState("");
  const [draftMeaning, setDraftMeaning] = useState("");
  const [draftPos, setDraftPos] = useState("");
  const [draftNote, setDraftNote] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupMissing, setLookupMissing] = useState(false);
  const [editExpanded, setEditExpanded] = useState(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const popoverRef = useRef<HTMLDivElement | null>(null);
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
      input: Omit<VocabCard, "id" | "createdAt" | "strength" | "reviewCount"> & {
        id?: string;
        createdAt?: string;
        strength?: number;
        reviewCount?: number;
      }
    ): VocabCard => {
      const existing = input.id
        ? cardsRef.current.find((c) => c.id === input.id)
        : undefined;
      const card: VocabCard = {
        id: input.id ?? makeCardId(),
        word: cleanWord(input.word) || input.word.trim(),
        sentence: input.sentence.trim(),
        meaning: input.meaning.trim(),
        partOfSpeech: input.partOfSpeech?.trim() || undefined,
        note: input.note?.trim() || undefined,
        sourceTitle: input.sourceTitle?.trim() || undefined,
        createdAt: input.createdAt ?? existing?.createdAt ?? new Date().toISOString(),
        strength: input.strength ?? existing?.strength ?? 0,
        reviewCount: input.reviewCount ?? existing?.reviewCount ?? 0,
        lastReviewedAt: input.lastReviewedAt ?? existing?.lastReviewedAt,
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
          saveLocalVocabCards(nextCards);
        });
      } else {
        saveLocalVocabCards(nextCards);
      }

      return card;
    },
    [supabase]
  );

  const rateCard = useCallback(
    (id: string, rating: VocabRating): VocabCard | null => {
      const existing = cardsRef.current.find((c) => c.id === id);
      if (!existing) return null;

      const updated = applyVocabRating(existing, rating);
      const nextCards = cardsRef.current.map((c) =>
        c.id === id ? updated : c
      );
      cardsRef.current = nextCards;
      setCards(nextCards);

      const currentUser = userRef.current;
      if (currentUser && supabase) {
        void upsertRemoteVocabCard(supabase, currentUser.id, updated).catch(
          () => {
            saveLocalVocabCards(nextCards);
          }
        );
      } else {
        saveLocalVocabCards(nextCards);
      }

      return updated;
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

  const closeMinePopover = useCallback(() => {
    setActiveRequest(null);
  }, []);

  const toggleMining = useCallback(() => {
    setMiningEnabled((prev) => {
      if (prev) setActiveRequest(null);
      return !prev;
    });
  }, []);

  // Auto-lookup definition when a word is clicked
  useEffect(() => {
    if (!activeRequest) return;

    const cleaned = cleanWord(activeRequest.word);
    setDraftWord(cleaned);
    setDraftSentence(activeRequest.sentence);
    setDraftMeaning("");
    setDraftPos("");
    setDraftNote("");
    setLookupMissing(false);
    setEditExpanded(false);

    const existing = cardsRef.current.find(
      (c) => c.word.toLowerCase() === cleaned.toLowerCase()
    );
    if (existing) {
      setExistingCardId(existing.id);
      setDraftMeaning(existing.meaning);
      setDraftPos(existing.partOfSpeech ?? "");
      setDraftNote(existing.note ?? "");
      setLookingUp(false);
      return;
    }

    setExistingCardId(null);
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
        setEditExpanded(true);
      }
    });

    return () => {
      controller.abort();
    };
  }, [activeRequest]);

  // Dismiss popover on Escape, scroll, or outside click
  useEffect(() => {
    if (!activeRequest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveRequest(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setActiveRequest(null);
      }
    };
    const onScroll = () => setActiveRequest(null);

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeRequest]);

  const openMinePopover = useCallback((req: MineRequest) => {
    setActiveRequest(req);
  }, []);

  const commitSave = () => {
    if (!draftWord.trim() || !draftMeaning.trim() || !draftSentence.trim()) {
      setEditExpanded(true);
      return;
    }
    const existing = existingCardId
      ? cardsRef.current.find((c) => c.id === existingCardId)
      : undefined;

    addOrUpdateCard({
      id: existing?.id,
      createdAt: existing?.createdAt,
      word: draftWord,
      sentence: draftSentence,
      meaning: draftMeaning,
      partOfSpeech: draftPos,
      note: draftNote,
      sourceTitle: activeRequest?.sourceTitle ?? existing?.sourceTitle,
    });
    const savedLabel = draftWord.trim();
    setActiveRequest(null);
    setSavedToast(`Saved "${savedLabel}"`);
    setTimeout(() => {
      setSavedToast((prev) =>
        prev === `Saved "${savedLabel}"` ? null : prev
      );
    }, 2200);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    commitSave();
  };

  const savedWordsLower = useMemo(
    () => new Set(cards.map((c) => c.word.toLowerCase())),
    [cards]
  );

  // Compute compact anchored popover position
  const popoverStyle = useMemo(() => {
    if (!activeRequest?.anchorRect || typeof window === "undefined") {
      return {
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      };
    }
    const rect = activeRequest.anchorRect;
    const width = 320;
    const left = Math.min(
      Math.max(rect.left + rect.width / 2 - width / 2, 12),
      window.innerWidth - width - 12
    );
    const showAbove = rect.bottom > window.innerHeight - (editExpanded ? 310 : 210);
    if (showAbove) {
      return {
        top: `${Math.max(12, rect.top - 8)}px`,
        left: `${left}px`,
        transform: "translateY(-100%)",
      };
    }
    return {
      top: `${rect.bottom + 8}px`,
      left: `${left}px`,
    };
  }, [activeRequest, editExpanded]);

  return (
    <VocabContext.Provider
      value={{
        cards,
        isLoaded,
        savedWordsLower,
        miningEnabled,
        setMiningEnabled,
        toggleMining,
        openMinePopover,
        closeMinePopover,
        addOrUpdateCard,
        rateCard,
        deleteCard,
      }}
    >
      {children}

      {/* Compact Floating Dictionary Popover */}
      {activeRequest && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label={`Dictionary entry for ${draftWord}`}
          style={popoverStyle}
          className="fixed z-50 w-80 border border-neutral-300 border-t-2 border-t-neutral-950 bg-[#fdfcf9] p-4 font-sans shadow-xl dark:border-neutral-700 dark:border-t-neutral-100 dark:bg-[#141413]"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="font-display text-base font-bold text-neutral-950 dark:text-white">
                {draftWord}
              </span>
              {draftPos && (
                <span className="font-serif text-xs text-neutral-500 italic dark:text-neutral-400">
                  {draftPos}
                </span>
              )}
              {existingCardId && (
                <span className="border border-neutral-300 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:border-neutral-700 dark:text-neutral-300">
                  Saved
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setActiveRequest(null)}
              className="cursor-pointer p-0.5 text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {!editExpanded ? (
            <div className="mt-2">
              {lookingUp ? (
                <div className="flex items-center gap-1.5 py-1 text-xs text-neutral-500 dark:text-neutral-400">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-neutral-700 dark:text-neutral-300" />
                  <span>Looking up definition…</span>
                </div>
              ) : (
                <p className="line-clamp-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {draftMeaning || "No definition found."}
                </p>
              )}

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-neutral-200/80 pt-2.5 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setEditExpanded(true)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold tracking-[0.08em] text-neutral-500 uppercase hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit / Note</span>
                </button>

                <button
                  type="button"
                  disabled={lookingUp || !draftMeaning.trim()}
                  onClick={commitSave}
                  className="inline-flex cursor-pointer items-center gap-1 border border-neutral-950 bg-neutral-950 px-3 py-1 text-[10px] font-semibold tracking-[0.09em] text-white uppercase hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  <BookmarkPlus className="h-3 w-3" />
                  <span>{existingCardId ? "Update" : "Save"}</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="mt-2.5 space-y-2.5">
              <div>
                <label className="block text-[10px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
                  {lookupMissing ? "Meaning (not found — type yours)" : "Meaning"}
                </label>
                <textarea
                  required
                  rows={2}
                  autoFocus
                  value={draftMeaning}
                  onChange={(e) => setDraftMeaning(e.target.value)}
                  placeholder="Definition or translation…"
                  className="mt-1 w-full border border-neutral-300 bg-white px-2.5 py-1.5 text-xs text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
                  Note (optional)
                </label>
                <input
                  type="text"
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="Translation or memory cue"
                  className="mt-1 w-full border border-neutral-300 bg-white px-2.5 py-1.5 text-xs text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => setActiveRequest(null)}
                  className="cursor-pointer px-2 py-1 text-[10px] font-semibold tracking-[0.08em] text-neutral-500 uppercase hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1 border border-neutral-950 bg-neutral-950 px-3 py-1 text-[10px] font-semibold tracking-[0.09em] text-white uppercase hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  <BookmarkPlus className="h-3 w-3" />
                  <span>{existingCardId ? "Update" : "Save"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Subtle Toast on Save */}
      {savedToast && (
        <div
          role="status"
          className="fixed right-4 bottom-6 z-50 flex items-center gap-2 border border-neutral-950 bg-neutral-950 px-3.5 py-2 font-sans text-xs font-medium text-white shadow-lg dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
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
