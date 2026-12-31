import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | IELTS Daily",
  description:
    "Recommended books for official practice tests, grammar, vocabulary, and clear academic writing.",
};

interface BookResource {
  title: string;
  subtitle?: string;
  author: string;
  summary: string;
  practiceLinks: { label: string; href: string }[];
}

const RESOURCES: BookResource[] = [
  {
    title: "Cambridge IELTS Academic 1-21",
    subtitle: "Authentic Practice Tests",
    author: "Cambridge University Press & Assessment",
    summary:
      "The official series of past IELTS Academic exam papers, with four complete tests per book, listening audio, answer keys, and sample writing responses. Start with the newer editions first, as they best reflect the current exam format.",
    practiceLinks: [
      { label: "Listening drills", href: "/practice/listening" },
      { label: "Reading drills", href: "/practice/reading" },
    ],
  },
  {
    title: "English Grammar in Use",
    author: "Raymond Murphy · Cambridge University Press",
    summary:
      "A clear self-study grammar reference for intermediate learners. Every two-page spread explains one grammar point on the left and gives focused practice on the right.",
    practiceLinks: [
      { label: "All Grammar drills", href: "/practice/grammar" },
      {
        label: "Agreement & Relative Clauses",
        href: "/practice/grammar/clauses-and-agreement",
      },
    ],
  },
  {
    title: "English Vocabulary in Use",
    author: "Michael McCarthy & Felicity O'Dell · Cambridge University Press",
    summary:
      "Teaches practical words and natural collocations in context rather than isolated word lists. Available across Elementary, Pre-intermediate, Upper-intermediate, and Advanced levels.",
    practiceLinks: [
      {
        label: "Academic Collocations",
        href: "/practice/vocabulary/academic-collocations",
      },
      { label: "Word Bank", href: "/word-bank" },
    ],
  },
  {
    title: "They Say / I Say",
    subtitle: "The Moves That Matter in Academic Writing",
    author: "Gerald Graff & Cathy Birkenstein · W. W. Norton",
    summary:
      "A short, practical guide to structuring persuasive essays as a real conversation. It shows how to summarise other viewpoints fairly, introduce a naysayer, and reply with a clear, reasoned stance.",
    practiceLinks: [
      {
        label: "Handling Naysayers",
        href: "/practice/writing/handling-naysayers",
      },
      {
        label: "Overgeneralisation & Hedging",
        href: "/practice/writing/hedging-and-nuance",
      },
    ],
  },
  {
    title: "Style: Lessons in Clarity and Grace",
    author: "Joseph M. Williams & Joseph Bizup · Pearson",
    summary:
      "Teaches how to turn stiff, wordy prose into clear, direct writing. Its lessons on characters and actions, avoiding weak verbs, controlling nominalisation, and linking sentences for flow apply directly to academic essays.",
    practiceLinks: [
      { label: "Nominalisation", href: "/practice/writing/nominalisation" },
      {
        label: "Formal Academic Register",
        href: "/practice/writing/formal-academic-register",
      },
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
          Books I regularly recommend for official practice tests, solid
          grammar, natural vocabulary, and clear academic writing.
        </p>
      </header>

      <div className="mt-7 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-[#141414]">
        {RESOURCES.map((book) => (
          <article key={book.title} className="p-6 sm:p-7">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              {book.title}
            </h2>
            {book.subtitle && (
              <p className="mt-0.5 font-serif text-sm text-neutral-500 italic dark:text-neutral-400">
                {book.subtitle}
              </p>
            )}

            <p className="mt-1 font-sans text-xs text-neutral-500 dark:text-neutral-400">
              {book.author}
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {book.summary}
            </p>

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
