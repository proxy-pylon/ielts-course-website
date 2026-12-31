"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useVocab } from "@/components/providers/VocabProvider";
import { highlightWordInSentence } from "@/lib/vocab/mining";
import {
  getStrengthLabel,
  pickNextVocabCard,
  sortWeakestFirst,
  type VocabRating,
} from "@/lib/vocab/scheduler";
import { cn } from "@/lib/utils";
import type { VocabCard } from "@/lib/schemas/vocab";

export function WordBankClient() {
  const { cards, isLoaded, addOrUpdateCard, rateCard, deleteCard } = useVocab();
  const [tab, setTab] = useState<"flashcards" | "list">("flashcards");

  // Endless adaptive flashcard state (no daily limit)
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // List & Add/Edit state
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCard, setEditingCard] = useState<VocabCard | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [posInput, setPosInput] = useState("");
  const [sentenceInput, setSentenceInput] = useState("");
  const [meaningInput, setMeaningInput] = useState("");
  const [noteInput, setNoteInput] = useState("");

  // Ensure activeCardId always points to an existing card, starting with the weakest
  useEffect(() => {
    if (cards.length === 0) {
      setActiveCardId(null);
      return;
    }
    if (!activeCardId || !cards.some((c) => c.id === activeCardId)) {
      const first = pickNextVocabCard(cards, []);
      if (first) {
        setActiveCardId(first.id);
        setRecentIds([first.id]);
        setFlipped(false);
      }
    }
  }, [cards, activeCardId]);

  const currentCard = useMemo(
    () => (activeCardId ? cards.find((c) => c.id === activeCardId) ?? null : null),
    [cards, activeCardId]
  );

  const handleRate = useCallback(
    (rating: VocabRating) => {
      if (!currentCard) return;
      const updated = rateCard(currentCard.id, rating);
      const nextCards = updated
        ? cards.map((c) => (c.id === updated.id ? updated : c))
        : cards;
      const nextRecent = [...recentIds.slice(-15), currentCard.id];
      const next = pickNextVocabCard(nextCards, nextRecent);

      setSessionReviewed((n) => n + 1);
      setFlipped(false);
      setConfirmDeleteId(null);
      if (next) {
        setActiveCardId(next.id);
        setRecentIds([...nextRecent.slice(-15), next.id]);
      }
    },
    [currentCard, rateCard, cards, recentIds]
  );

  // Subtle keyboard support when reviewing flashcards (1=Bad, 2=Okay, 3=Good)
  useEffect(() => {
    if (tab !== "flashcards" || showAddForm || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!flipped) return;
      if (e.key === "1") {
        e.preventDefault();
        handleRate("bad");
      } else if (e.key === "2") {
        e.preventDefault();
        handleRate("okay");
      } else if (e.key === "3") {
        e.preventDefault();
        handleRate("good");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tab, showAddForm, currentCard, flipped, handleRate]);

  const openEditor = (card: VocabCard) => {
    setEditingCard(card);
    setWordInput(card.word);
    setPosInput(card.partOfSpeech ?? "");
    setSentenceInput(card.sentence);
    setMeaningInput(card.meaning);
    setNoteInput(card.note ?? "");
    setShowAddForm(true);
    setTab("list");
  };

  const openNewForm = () => {
    setEditingCard(null);
    setWordInput("");
    setPosInput("");
    setSentenceInput("");
    setMeaningInput("");
    setNoteInput("");
    setShowAddForm(true);
    setTab("list");
  };

  const handleSubmitForm = (e: FormEvent) => {
    e.preventDefault();
    if (!wordInput.trim() || !sentenceInput.trim() || !meaningInput.trim()) {
      return;
    }
    addOrUpdateCard({
      id: editingCard?.id,
      createdAt: editingCard?.createdAt,
      word: wordInput,
      partOfSpeech: posInput,
      sentence: sentenceInput,
      meaning: meaningInput,
      note: noteInput,
      sourceTitle: editingCard?.sourceTitle ?? "Custom",
    });
    setShowAddForm(false);
    setEditingCard(null);
  };

  const filteredList = useMemo(() => {
    const ordered = sortWeakestFirst(cards);
    if (!search.trim()) return ordered;
    const q = search.toLowerCase();
    return ordered.filter((c) =>
      `${c.word} ${c.meaning} ${c.sentence} ${c.note ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [cards, search]);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Loading your Word Bank…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-7 sm:px-6">
      <Link
        href="/"
        className="mb-5 inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.11em] text-neutral-500 uppercase transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to skills</span>
      </Link>

      {/* Broadsheet Section Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-300/90 dark:border-neutral-800">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => {
              setTab("flashcards");
              setShowAddForm(false);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 font-sans text-[11px] tracking-[0.12em] uppercase transition-colors",
              tab === "flashcards" && !showAddForm
                ? "border-neutral-950 font-bold text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <span>Flashcards</span>
            <span className="font-normal text-neutral-400 tabular-nums dark:text-neutral-500">
              ({cards.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("list");
              setShowAddForm(false);
            }}
            className={cn(
              "cursor-pointer border-b-2 pb-2.5 font-sans text-[11px] tracking-[0.12em] uppercase transition-colors",
              tab === "list" && !showAddForm
                ? "border-neutral-950 font-bold text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            My Words
          </button>

          <button
            type="button"
            onClick={openNewForm}
            className={cn(
              "cursor-pointer border-b-2 pb-2.5 font-sans text-[11px] tracking-[0.12em] uppercase transition-colors",
              showAddForm && !editingCard
                ? "border-neutral-950 font-bold text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            Add Word
          </button>
        </div>

        {tab === "flashcards" && !showAddForm && sessionReviewed > 0 && (
          <span className="pb-2.5 font-sans text-[11px] font-medium tracking-[0.1em] text-neutral-400 uppercase tabular-nums dark:text-neutral-500">
            Reviewed: {sessionReviewed}
          </span>
        )}
      </div>

      {/* Empty State */}
      {cards.length === 0 && !showAddForm && (
        <div className="mt-7 border border-dashed border-neutral-300 bg-[#fdfcf9] p-10 text-center dark:border-neutral-800 dark:bg-[#141413]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
            <Bookmark className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-xl font-bold text-neutral-950 dark:text-white">
            Your Word Bank is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md font-sans text-sm text-neutral-600 dark:text-neutral-400">
            Click any unknown word while practicing to save a flashcard here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/practice/reading"
              className="inline-flex items-center gap-2 border border-neutral-950 bg-neutral-950 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-white uppercase hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Practice Reading</span>
            </Link>
            <button
              type="button"
              onClick={openNewForm}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-neutral-900 bg-transparent px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-neutral-950 uppercase hover:bg-neutral-950 hover:text-white dark:border-neutral-300 dark:text-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Custom Card</span>
            </button>
          </div>
        </div>
      )}

      {/* FLASHCARDS TAB (Endless, weakest-first printed index card) */}
      {tab === "flashcards" && !showAddForm && currentCard && (
        <section className="mt-7">
          {/* Printed Index Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              setConfirmDeleteId(null);
              setFlipped((f) => !f);
            }}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                setConfirmDeleteId(null);
                setFlipped((f) => !f);
              }
            }}
            className="cursor-pointer border border-neutral-300/90 border-t-2 border-t-neutral-950 bg-[#fdfcf9] font-sans transition-colors hover:border-neutral-500 dark:border-neutral-800 dark:border-t-neutral-100 dark:bg-[#141413] dark:hover:border-neutral-600"
          >
            {/* Locked Top Half: Context Sentence */}
            <div className="p-6 sm:p-10">
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="min-w-0 truncate text-[10px] font-semibold tracking-[0.14em] text-neutral-400 uppercase dark:text-neutral-500">
                  {currentCard.sourceTitle || "\u00A0"}
                </p>

                <div
                  className="flex shrink-0 items-center gap-3 text-[10px] font-semibold tracking-[0.1em] uppercase"
                  onClick={(e) => e.stopPropagation()}
                >
                  {confirmDeleteId === currentCard.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-neutral-500 dark:text-neutral-400">
                        Delete?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmDeleteId(null);
                          setFlipped(false);
                          deleteCard(currentCard.id);
                        }}
                        className="cursor-pointer text-rose-700 underline underline-offset-4 hover:text-rose-900 dark:text-rose-400 dark:hover:text-rose-300"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="cursor-pointer text-neutral-400 hover:text-neutral-950 dark:text-neutral-500 dark:hover:text-white"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => openEditor(currentCard)}
                        className="inline-flex cursor-pointer items-center gap-1 text-neutral-400 transition-colors hover:text-neutral-950 dark:text-neutral-500 dark:hover:text-white"
                        title="Edit card"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(currentCard.id)}
                        className="inline-flex cursor-pointer items-center gap-1 text-neutral-400 transition-colors hover:text-rose-600 dark:text-neutral-500 dark:hover:text-rose-400"
                        title="Delete card"
                        aria-label={`Delete ${currentCard.word}`}
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              <p className="text-center text-lg leading-[1.8] text-neutral-950 sm:text-xl dark:text-neutral-100">
                {highlightWordInSentence(
                  currentCard.sentence,
                  currentCard.word
                ).map((seg, i) =>
                  seg.highlighted ? (
                    <mark
                      key={i}
                      className="bg-neutral-950 px-1.5 py-0.5 font-semibold text-white dark:bg-neutral-100 dark:text-neutral-950"
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  )
                )}
              </p>
            </div>

            {/* Fixed-height Bottom Half: Answer Reveal Zone */}
            <div className="flex min-h-44 flex-col items-center justify-center border-t border-neutral-200/90 bg-[#f5f3ec]/60 px-6 py-6 text-center sm:px-10 dark:border-neutral-800 dark:bg-neutral-900/50">
              {!flipped ? (
                <p className="font-sans text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase dark:text-neutral-500">
                  Click card to reveal meaning
                </p>
              ) : (
                <div className="w-full">
                  <div className="inline-flex flex-wrap items-baseline justify-center gap-2.5">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                      {currentCard.word}
                    </h2>
                    {currentCard.partOfSpeech && (
                      <span className="font-serif text-sm text-neutral-500 italic dark:text-neutral-400">
                        {currentCard.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-800 sm:text-base dark:text-neutral-300">
                    {currentCard.meaning}
                  </p>
                  {currentCard.note && (
                    <p className="mx-auto mt-3 max-w-lg border-l-2 border-neutral-400 bg-[#fdfcf9] px-3.5 py-2 text-left text-xs text-neutral-700 sm:text-sm dark:border-neutral-600 dark:bg-[#141413] dark:text-neutral-300">
                      {currentCard.note}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Rating Controls: Bad / Okay / Good */}
          <div className="mt-5 flex min-h-11 items-center justify-center">
            {flipped && (
              <div className="grid w-full max-w-md grid-cols-3 gap-2.5 font-sans">
                <button
                  type="button"
                  onClick={() => handleRate("bad")}
                  className="cursor-pointer border border-neutral-300 bg-[#fdfcf9] py-2.5 text-[11px] font-semibold tracking-[0.1em] text-neutral-800 uppercase transition-colors hover:border-rose-500 hover:bg-rose-50/70 hover:text-rose-800 dark:border-neutral-700 dark:bg-[#141413] dark:text-neutral-200 dark:hover:border-rose-700 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
                >
                  Bad
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("okay")}
                  className="cursor-pointer border border-neutral-300 bg-[#fdfcf9] py-2.5 text-[11px] font-semibold tracking-[0.1em] text-neutral-800 uppercase transition-colors hover:border-neutral-950 hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:bg-[#141413] dark:text-neutral-200 dark:hover:border-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
                >
                  Okay
                </button>
                <button
                  type="button"
                  onClick={() => handleRate("good")}
                  className="cursor-pointer border border-neutral-300 bg-[#fdfcf9] py-2.5 text-[11px] font-semibold tracking-[0.1em] text-neutral-800 uppercase transition-colors hover:border-emerald-600 hover:bg-emerald-50/70 hover:text-emerald-800 dark:border-neutral-700 dark:bg-[#141413] dark:text-neutral-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                >
                  Good
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ADD / EDIT FORM */}
      {showAddForm && (
        <form
          onSubmit={handleSubmitForm}
          className="mt-7 space-y-4 border border-neutral-300/90 border-t-2 border-t-neutral-950 bg-[#fdfcf9] p-6 font-sans sm:p-7 dark:border-neutral-800 dark:border-t-neutral-100 dark:bg-[#141413]"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              {editingCard ? `Edit "${editingCard.word}"` : "Add New Word"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer p-1 text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
                Unknown Word
              </label>
              <input
                type="text"
                required
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder="e.g. precarious"
                className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
                Part of speech
              </label>
              <input
                type="text"
                value={posInput}
                onChange={(e) => setPosInput(e.target.value)}
                placeholder="adjective"
                className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
              Sentence (Card Front)
            </label>
            <textarea
              required
              rows={2}
              value={sentenceInput}
              onChange={(e) => setSentenceInput(e.target.value)}
              placeholder="Paste the sentence containing this word…"
              className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
              Meaning (Card Back)
            </label>
            <textarea
              required
              rows={2}
              value={meaningInput}
              onChange={(e) => setMeaningInput(e.target.value)}
              placeholder="Definition or translation…"
              className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold tracking-[0.08em] text-neutral-600 uppercase dark:text-neutral-400">
              Note (optional)
            </label>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Personal note or translation"
              className="mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer border border-neutral-300 px-4 py-2 text-[11px] font-semibold tracking-[0.08em] text-neutral-700 uppercase hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-200 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer border border-neutral-950 bg-neutral-950 px-4 py-2 text-[11px] font-semibold tracking-[0.08em] text-white uppercase hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              {editingCard ? "Save Changes" : "Add to Word Bank"}
            </button>
          </div>
        </form>
      )}

      {/* LIST TAB (sorted weakest first) */}
      {tab === "list" && !showAddForm && cards.length > 0 && (
        <section className="mt-7 space-y-5 font-sans">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search words, sentences, or meanings…"
              className="w-full border border-neutral-300 bg-[#fdfcf9] py-2 pr-3 pl-9 text-sm text-neutral-950 outline-none focus:border-neutral-950 dark:border-neutral-800 dark:bg-[#141413] dark:text-white dark:focus:border-neutral-400"
            />
          </div>

          <div className="divide-y divide-neutral-200/90 border-t-2 border-b border-t-neutral-950 border-b-neutral-200/90 dark:divide-neutral-800 dark:border-t-neutral-100 dark:border-b-neutral-800">
            {filteredList.map((card) => {
              const strengthLabel = getStrengthLabel(card);
              return (
                <div
                  key={card.id}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg font-bold text-neutral-950 dark:text-white">
                        {card.word}
                      </span>
                      {card.partOfSpeech && (
                        <span className="font-serif text-xs text-neutral-500 italic dark:text-neutral-400">
                          {card.partOfSpeech}
                        </span>
                      )}
                      <span className="text-[10px] font-semibold tracking-[0.08em] text-neutral-400 uppercase dark:text-neutral-500">
                        · {strengthLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-neutral-800 dark:text-neutral-300">
                      {card.meaning}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {highlightWordInSentence(card.sentence, card.word).map(
                        (seg, i) =>
                          seg.highlighted ? (
                            <strong
                              key={i}
                              className="font-semibold text-neutral-900 dark:text-neutral-100"
                            >
                              {seg.text}
                            </strong>
                          ) : (
                            <span key={i}>{seg.text}</span>
                          )
                      )}
                    </p>
                    {card.note && (
                      <p className="mt-1.5 text-xs text-neutral-500 italic dark:text-neutral-400">
                        Note: {card.note}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {confirmDeleteId === card.id ? (
                      <div className="flex items-center gap-2 font-sans text-[10px] font-semibold tracking-[0.08em] uppercase">
                        <span className="text-neutral-500 dark:text-neutral-400">
                          Delete?
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            deleteCard(card.id);
                          }}
                          className="cursor-pointer text-rose-700 underline underline-offset-4 hover:text-rose-900 dark:text-rose-400 dark:hover:text-rose-300"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="cursor-pointer text-neutral-400 hover:text-neutral-950 dark:text-neutral-500 dark:hover:text-white"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditor(card)}
                          className="cursor-pointer p-2 text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(card.id)}
                          className="cursor-pointer p-2 text-neutral-400 hover:text-rose-600 dark:hover:text-rose-400"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
