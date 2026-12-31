import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources — IELTS Daily",
  description:
    "Recommended books for grammar, vocabulary, academic argument, and clear writing.",
};

interface BookResource {
  title: string;
  subtitle?: string;
  author: string;
  category: string;
  summary: string;
  howToUse: string;
  practiceLinks: { label: string; href: string }[];
}

const RESOURCES: BookResource[] = [
  {
    title: "English Grammar in Use",
    author: "Raymond Murphy · Cambridge University Press",
    category: "Grammar",
    summary:
      "The clearest self-study grammar reference ever written for intermediate learners. Every two-page spread explains one grammar point on the left and gives focused practice on the right.",
    howToUse:
      "Skip reading it cover to cover—use the contents page to look up the exact mistakes you make in your writing (tenses, articles, prepositions, clauses) and do one unit a day.",
    practiceLinks: [
      { label: "All Grammar drills", href: "/practice/grammar" },
      { label: "Agreement & Relative Clauses", href: "/practice/grammar/clauses-and-agreement" },
    ],
  },
  {
    title: "English Vocabulary in Use",
    author: "Michael McCarthy & Felicity O'Dell · Cambridge University Press",
    category: "Vocabulary",
    summary:
      "Teaches practical words and natural collocations in context rather than isolated word lists. Available across Elementary, Pre-intermediate, Upper-intermediate, and Advanced levels.",
    howToUse:
      "Focus on how words partner together (verbs + nouns, adjectives + nouns) and add useful sentences from your reading into your Word Bank for regular review.",
    practiceLinks: [
      { label: "Academic Collocations", href: "/practice/vocabulary/academic-collocations" },
      { label: "Word Bank", href: "/word-bank" },
    ],
  },
  {
    title: "They Say / I Say",
    subtitle: "The Moves That Matter in Academic Writing",
    author: "Gerald Graff & Cathy Birkenstein · W. W. Norton",
    category: "Academic Argument",
    summary:
      "A short, practical guide to structuring persuasive essays as a real conversation—summarising other viewpoints fairly, planting a naysayer, and replying with a clear, reasoned stance.",
    howToUse:
      "Read the chapters on introducing opposing views and answering objections, then borrow its simple sentence templates in your own essays so your argument sounds thoughtful rather than one-sided.",
    practiceLinks: [
      { label: "Handling Naysayers", href: "/practice/writing/handling-naysayers" },
      { label: "Overgeneralisation & Hedging", href: "/practice/writing/hedging-and-nuance" },
    ],
  },
  {
    title: "Style: Lessons in Clarity and Grace",
    author: "Joseph M. Williams & Joseph Bizup · Pearson",
    category: "Clarity & Style",
    summary:
      "Teaches how to turn stiff, wordy prose into clear, direct writing. Its lessons on characters and actions, avoiding weak verbs, controlling nominalisation, and linking sentences for flow apply directly to academic essays.",
    howToUse:
      "Pay special attention to the early chapters on actions, nominalisations, and cohesion—they will help you write sentences that feel effortless to read instead of artificially complicated.",
    practiceLinks: [
      { label: "Nominalisation", href: "/practice/writing/nominalisation" },
      { label: "Formal Academic Register", href: "/practice/writing/formal-academic-register" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to skills</span>
      </Link>

      <header className="mt-5">
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
          Resources
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px] dark:text-neutral-400">
          Four books I regularly recommend for building solid grammar, natural
          vocabulary, and clear academic writing.
        </p>
      </header>

      <div className="mt-7 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#141414]">
        {RESOURCES.map((book) => (
          <article key={book.title} className="p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-serif text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                  {book.title}
                </h2>
                {book.subtitle && (
                  <p className="mt-0.5 font-serif text-sm text-neutral-500 italic dark:text-neutral-400">
                    {book.subtitle}
                  </p>
                )}
              </div>
              <span className="font-sans text-[11px] font-medium tracking-wider text-neutral-400 uppercase dark:text-neutral-500">
                {book.category}
              </span>
            </div>

            <p className="mt-1 font-sans text-xs text-neutral-500 dark:text-neutral-400">
              {book.author}
            </p>

            <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              <p>{book.summary}</p>
              <p className="text-neutral-600 dark:text-neutral-400">
                <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                  How to use it:{" "}
                </span>
                {book.howToUse}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 pt-1 font-sans">
              <span className="text-xs text-neutral-400 dark:text-neutral-500">
                Practice here:
              </span>
              {book.practiceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-900 hover:text-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-400 dark:hover:text-white"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3 w-3 text-neutral-400" />
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
