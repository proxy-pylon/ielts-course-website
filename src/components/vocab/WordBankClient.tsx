"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Layers,
  List,
  Pencil,
  Plus,
  RotateCw,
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
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Word Bank
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {cards.length} {cards.length === 1 ? "saved card" : "saved cards"} ·
            Click any word in a Reading, Writing, Grammar, or Vocabulary
            sentence to mine it.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Word</span>
        </button>
      </header>

      {/* Tabs */}
      {cards.length > 0 && (
        <div className="mt-5 flex items-center gap-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setTab("flashcards")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors",
              tab === "flashcards"
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-slate-500 hover:text-slate-900"
            )}
          >
            <Layers className="h-4 w-4" />
            <span>Flashcards ({cards.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setTab("list")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors",
              tab === "list"
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-slate-500 hover:text-slate-900"
            )}
          >
            <List className="h-4 w-4" />
            <span>My Words</span>
          </button>
        </div>
      )}

      {/* Empty State */}
      {cards.length === 0 && !showAddForm && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <Bookmark className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            Your Word Bank is empty
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
            Turn on <strong>Mine words</strong> while practicing and click any
            unknown word to save a flashcard here.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/practice/reading"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
            >
              <BookOpen className="h-4 w-4" />
              <span>Practice Reading</span>
            </Link>
            <button
              type="button"
              onClick={openNewForm}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Plus className="h-4 w-4" />
              <span>Add Custom Card</span>
            </button>
          </div>
        </div>
      )}

      {/* FLASHCARDS TAB */}
      {tab === "flashcards" && currentCard && (
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Card {safeIdx + 1} of {deckCards.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Shuffle</span>
              </button>
              <button
                type="button"
                onClick={() => openEditor(currentCard)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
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
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                title="Delete card"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Anki-style Reveal Card (sentence locked in place, zero layout jump) */}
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
            className="cursor-pointer overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-colors hover:border-blue-200"
          >
            {/* Locked Top Half: Context Sentence */}
            <div className="p-6 sm:p-9">
              {currentCard.sourceTitle && (
                <p className="mb-4 text-xs font-medium text-slate-400">
                  {currentCard.sourceTitle}
                </p>
              )}

              <p className="text-center font-serif text-lg leading-[1.85] text-slate-900 sm:text-xl">
                {highlightWordInSentence(
                  currentCard.sentence,
                  currentCard.word
                ).map((seg, i) =>
                  seg.highlighted ? (
                    <mark
                      key={i}
                      className="rounded-md bg-amber-200/85 px-1.5 py-0.5 font-semibold text-slate-950"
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
            <div className="flex min-h-44 flex-col items-center justify-center border-t border-slate-100 bg-slate-50/50 px-6 py-6 text-center sm:px-9">
              {!flipped ? (
                <p className="text-sm font-medium text-slate-400">
                  Click card to show answer
                </p>
              ) : (
                <div className="w-full">
                  <div className="inline-flex flex-wrap items-baseline justify-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                      {currentCard.word}
                    </h2>
                    {currentCard.partOfSpeech && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600 italic ring-1 ring-slate-200">
                        {currentCard.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-800 sm:text-base">
                    {currentCard.meaning}
                  </p>
                  {currentCard.note && (
                    <p className="mx-auto mt-3 max-w-lg rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-2 text-xs text-amber-950 sm:text-sm">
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
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
            >
              <RotateCw className="h-4 w-4" />
              <span>{flipped ? "Hide Answer" : "Show Answer"}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
          className="mt-6 space-y-3.5 rounded-2xl border border-blue-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              {editingCard ? `Edit "${editingCard.word}"` : "Add New Word"}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700">
                Unknown Word
              </label>
              <input
                type="text"
                required
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                placeholder="e.g. precarious"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Part of speech
              </label>
              <input
                type="text"
                value={posInput}
                onChange={(e) => setPosInput(e.target.value)}
                placeholder="adjective"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Sentence (Card Front)
            </label>
            <textarea
              required
              rows={2}
              value={sentenceInput}
              onChange={(e) => setSentenceInput(e.target.value)}
              placeholder="Paste the sentence containing this word…"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Meaning (Card Back)
            </label>
            <textarea
              required
              rows={2}
              value={meaningInput}
              onChange={(e) => setMeaningInput(e.target.value)}
              placeholder="Definition or translation…"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Note (optional)
            </label>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Personal note or translation"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setEditingCard(null);
              }}
              className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
            >
              {editingCard ? "Save Changes" : "Add to Word Bank"}
            </button>
          </div>
        </form>
      )}

      {/* LIST TAB */}
      {tab === "list" && cards.length > 0 && (
        <section className="mt-6 space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search words, sentences, or meanings…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-600"
            />
          </div>

          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            {filteredList.map((card) => (
              <div
                key={card.id}
                className="flex items-start justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-base font-bold text-slate-900">
                      {card.word}
                    </span>
                    {card.partOfSpeech && (
                      <span className="text-xs text-slate-400 italic">
                        {card.partOfSpeech}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-700">{card.meaning}</p>
                  <p className="mt-1.5 font-serif text-xs leading-relaxed text-slate-500">
                    {highlightWordInSentence(card.sentence, card.word).map(
                      (seg, i) =>
                        seg.highlighted ? (
                          <strong key={i} className="font-semibold text-slate-800">
                            {seg.text}
                          </strong>
                        ) : (
                          <span key={i}>{seg.text}</span>
                        )
                    )}
                  </p>
                  {card.note && (
                    <p className="mt-1 text-xs text-amber-800">{card.note}</p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditor(card)}
                    className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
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
                    className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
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
