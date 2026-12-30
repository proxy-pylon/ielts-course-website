"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Pencil,
  Plus,
  Search,
  Shuffle,
  Trash2,
  X,
} from "lucide-react";
import { useVocab } from "@/components/providers/VocabProvider";
import { highlightWordInSentence } from "@/lib/vocab/mining";
import { cn } from "@/lib/utils";
import type { VocabCard } from "@/lib/schemas/vocab";

export function WordBankClient() {
  const { cards, isLoaded, addOrUpdateCard, deleteCard } = useVocab();
  const [tab, setTab] = useState<"flashcards" | "list">("flashcards");

  // Flashcard deck state
  const [deckIds, setDeckIds] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // List tab state
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCard, setEditingCard] = useState<VocabCard | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [posInput, setPosInput] = useState("");
  const [sentenceInput, setSentenceInput] = useState("");
  const [meaningInput, setMeaningInput] = useState("");
  const [noteInput, setNoteInput] = useState("");

  // Keep deck IDs synced when cards are added/deleted
  useEffect(() => {
    const validIdSet = new Set(cards.map((c) => c.id));
    setDeckIds((prev) => {
      const kept = prev.filter((id) => validIdSet.has(id));
      const keptSet = new Set(kept);
      const added = cards
        .map((c) => c.id)
        .filter((id) => !keptSet.has(id));
      return [...added, ...kept];
    });
  }, [cards]);

  const cardById = useMemo(
    () => new Map(cards.map((c) => [c.id, c])),
    [cards]
  );

  const deckCards = useMemo(
    () =>
      deckIds
        .map((id) => cardById.get(id))
        .filter((c): c is VocabCard => Boolean(c)),
    [deckIds, cardById]
  );

  const safeIdx =
    deckCards.length === 0 ? 0 : Math.min(currentIdx, deckCards.length - 1);
  const currentCard = deckCards[safeIdx] ?? null;

  const handleShuffle = () => {
    const copy = [...deckIds];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setDeckIds(copy);
    setCurrentIdx(0);
    setFlipped(false);
  };

  const handlePrev = () => {
    if (deckCards.length === 0) return;
    setFlipped(false);
    setCurrentIdx((i) => (i - 1 + deckCards.length) % deckCards.length);
  };

  const handleNext = () => {
    if (deckCards.length === 0) return;
    setFlipped(false);
    setCurrentIdx((i) => (i + 1) % deckCards.length);
  };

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
    if (!search.trim()) return cards;
    const q = search.toLowerCase();
    return cards.filter((c) =>
      `${c.word} ${c.meaning} ${c.sentence} ${c.note ?? ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [cards, search]);

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center text-sm text-slate-500">
        Loading your Word Bank…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      {/* Typographic Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setTab("flashcards");
              setShowAddForm(false);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
              tab === "flashcards" && !showAddForm
                ? "border-neutral-900 text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <span>Flashcards</span>
            <span className="font-sans text-xs text-neutral-400 tabular-nums dark:text-neutral-500">
              {cards.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab("list");
              setShowAddForm(false);
            }}
            className={cn(
              "cursor-pointer border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
              tab === "list" && !showAddForm
                ? "border-neutral-900 text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            My Words
          </button>

          <button
            type="button"
            onClick={openNewForm}
            className={cn(
              "cursor-pointer border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
              showAddForm && !editingCard
                ? "border-neutral-900 text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            Add Word
          </button>
        </div>
      </div>

      {/* Empty State */}
      {cards.length === 0 && !showAddForm && (
        <div className="mt-6 rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center dark:border-neutral-800 dark:bg-[#141414]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <Bookmark className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-neutral-950 dark:text-white">
            Your Word Bank is empty
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-neutral-500 dark:text-neutral-400">
            Turn on <strong>Mine words</strong> while practicing and click any
            unknown word to save a flashcard here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/practice/reading"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              <BookOpen className="h-4 w-4" />
              <span>Practice Reading</span>
            </Link>
            <button
              type="button"
              onClick={openNewForm}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-neutral-600"
            >
              <Plus className="h-4 w-4" />
              <span>Add Custom Card</span>
            </button>
          </div>
        </div>
      )}

      {/* FLASHCARDS TAB */}
      {tab === "flashcards" && !showAddForm && currentCard && (
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between font-sans text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <span>
              Card {safeIdx + 1} of {deckCards.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Shuffle</span>
              </button>
              <button
                type="button"
                onClick={() => openEditor(currentCard)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
                title="Edit card"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(`Delete "${currentCard.word}" from Word Bank?`)
                  ) {
                    setFlipped(false);
                    deleteCard(currentCard.id);
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-500 hover:border-rose-300 hover:text-rose-600 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-400 dark:hover:border-rose-800 dark:hover:text-rose-400"
                title="Delete card"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Anki-style Reveal Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white font-sans transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-neutral-600"
          >
            {/* Locked Top Half: Context Sentence */}
            <div className="p-6 sm:p-9">
              {currentCard.sourceTitle && (
                <p className="mb-4 text-xs font-medium text-neutral-400 dark:text-neutral-500">
                  {currentCard.sourceTitle}
                </p>
              )}

              <p className="text-center text-lg leading-[1.8] text-neutral-950 sm:text-xl dark:text-neutral-100">
                {highlightWordInSentence(
                  currentCard.sentence,
                  currentCard.word
                ).map((seg, i) =>
                  seg.highlighted ? (
                    <mark
                      key={i}
                      className="rounded-sm bg-neutral-900 px-1.5 py-0.5 font-semibold text-white dark:bg-neutral-100 dark:text-neutral-950"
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
            <div className="flex min-h-44 flex-col items-center justify-center border-t border-neutral-100 bg-neutral-50/60 px-6 py-6 text-center sm:px-9 dark:border-neutral-800/80 dark:bg-neutral-900/50">
              {!flipped ? (
                <p className="text-sm font-medium text-neutral-400 dark:text-neutral-500">
                  Click card to show answer
                </p>
              ) : (
                <div className="w-full">
                  <div className="inline-flex flex-wrap items-baseline justify-center gap-2">
                    <h2 className="text-xl font-bold text-neutral-950 sm:text-2xl dark:text-white">
                      {currentCard.word}
                    </h2>
                    {currentCard.partOfSpeech && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-600 italic ring-1 ring-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:ring-neutral-700">
                        {currentCard.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
                    {currentCard.meaning}
                  </p>
                  {currentCard.note && (
                    <p className="mx-auto mt-3 max-w-lg rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs text-neutral-700 sm:text-sm dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300">
                      {currentCard.note}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Deck Controls */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* ADD / EDIT FORM */}
      {showAddForm && (
        <form
          onSubmit={handleSubmitForm}
          className="mt-6 space-y-3.5 rounded-xl border border-neutral-200 bg-white p-5 font-sans sm:p-6 dark:border-neutral-800 dark:bg-[#141414]"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-neutral-950 dark:text-white">
              {editingCard ? `Edit "${editingCard.word}"` : "Add New Word"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Unknown Word
              </label>
              <input
                type="text"
                required
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder="e.g. precarious"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Part of speech
              </label>
              <input
                type="text"
                value={posInput}
                onChange={(e) => setPosInput(e.target.value)}
                placeholder="adjective"
                className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              Sentence (Card Front)
            </label>
            <textarea
              required
              rows={2}
              value={sentenceInput}
              onChange={(e) => setSentenceInput(e.target.value)}
              placeholder="Paste the sentence containing this word…"
              className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              Meaning (Card Back)
            </label>
            <textarea
              required
              rows={2}
              value={meaningInput}
              onChange={(e) => setMeaningInput(e.target.value)}
              placeholder="Definition or translation…"
              className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              Note (optional)
            </label>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Personal note or translation"
              className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              {editingCard ? "Save Changes" : "Add to Word Bank"}
            </button>
          </div>
        </form>
      )}

      {/* LIST TAB */}
      {tab === "list" && !showAddForm && cards.length > 0 && (
        <section className="mt-6 space-y-4 font-sans">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search words, sentences, or meanings…"
              className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-[#141414] dark:text-white dark:focus:border-neutral-400"
            />
          </div>

          <div className="divide-y divide-neutral-100 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800/80 dark:border-neutral-800 dark:bg-[#141414]">
            {filteredList.map((card) => (
              <div
                key={card.id}
                className="flex items-start justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-base font-semibold text-neutral-950 dark:text-white">
                      {card.word}
                    </span>
                    {card.partOfSpeech && (
                      <span className="text-xs text-neutral-400 italic dark:text-neutral-500">
                        {card.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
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
                  <button
                    type="button"
                    onClick={() => openEditor(card)}
                    className="cursor-pointer rounded-lg p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
                    title="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${card.word}"?`)) {
                        deleteCard(card.id);
                      }
                    }}
                    className="cursor-pointer rounded-lg p-2 text-neutral-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
