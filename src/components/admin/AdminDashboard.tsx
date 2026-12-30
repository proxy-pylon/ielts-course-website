"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  FileUp,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { isAdminEmail } from "@/lib/auth/admin";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { QuestionSchema } from "@/lib/schemas/content";
import {
  parseQuestionRows,
  toQuestionRow,
  validateBulkImportJson,
  type QuestionRow,
} from "@/lib/questions-codec";
import { cn } from "@/lib/utils";
import type { PracticeItem } from "@/lib/engine/selector";
import type { Difficulty, Lesson, Question, UnitMetadata, UnitSlug } from "@/types";

interface AdminDashboardProps {
  units: UnitMetadata[];
  lessons: Lesson[];
}

type TabKey = "manage" | "add" | "bulk";

const EXAMPLE_BULK_JSON = `[
  {
    "unitSlug": "vocabulary",
    "lessonSlug": "common-ielts-vocabulary",
    "id": "vocab-custom-01",
    "type": "mcq",
    "difficulty": "foundation",
    "skillTag": "Common IELTS Synonym",
    "context": "Public transport becomes far more attractive when ticket prices remain reasonable.",
    "prompt": "In this sentence, 'reasonable' is closest in meaning to:",
    "choices": [
      { "id": "a", "text": "fair and affordable" },
      { "id": "b", "text": "unexpectedly high" },
      { "id": "c", "text": "difficult to calculate" },
      { "id": "d", "text": "strictly limited" }
    ],
    "answerId": "a",
    "hints": ["Think about what makes public transport attractive to everyday riders."],
    "explanation": "'Reasonable' here means fair and not too expensive."
  }
]`;

function getSupabaseError(err: unknown): string {
  if (err instanceof Error && err.message) return err.message;
  if (
    typeof err === "object" &&
    err !== null &&
    "message" in err &&
    typeof (err as { message?: unknown }).message === "string"
  ) {
    return (err as { message: string }).message;
  }
  return "Supabase request failed.";
}

export function AdminDashboard({ units, lessons }: AdminDashboardProps) {
  const { user, authLoading } = useProgress();
  const supabase = createSupabaseBrowserClient();
  const isAdmin = isAdminEmail(user?.email);

  const [tab, setTab] = useState<TabKey>("manage");
  const [dbItems, setDbItems] = useState<PracticeItem[]>([]);
  const [loadingDb, setLoadingDb] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Manage tab filters
  const [filterUnit, setFilterUnit] = useState<"all" | UnitSlug>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Add single question state
  const [formUnit, setFormUnit] = useState<UnitSlug>(units[0]?.slug ?? "reading");
  const formUnitLessons = useMemo(
    () => lessons.filter((l) => l.unitSlug === formUnit),
    [lessons, formUnit]
  );
  const [formLesson, setFormLesson] = useState<string>(
    lessons.find((l) => l.unitSlug === (units[0]?.slug ?? "reading"))?.slug ?? ""
  );
  const [formType, setFormType] = useState<Question["type"]>("mcq");
  const [formDifficulty, setFormDifficulty] = useState<Difficulty>("foundation");
  const [formSkillTag, setFormSkillTag] = useState("");
  const [formPrompt, setFormPrompt] = useState("");
  const [formHint, setFormHint] = useState("");
  const [formExplanation, setFormExplanation] = useState("");

  // TFNG fields
  const [tfngMode, setTfngMode] = useState<"tfng" | "ynng">("tfng");
  const [passageTitle, setPassageTitle] = useState("");
  const [passage, setPassage] = useState("");
  const [evidenceQuote, setEvidenceQuote] = useState("");
  const [tfngAnswer, setTfngAnswer] = useState<string>("TRUE");

  // MCQ fields
  const [mcqContext, setMcqContext] = useState("");
  const [choiceA, setChoiceA] = useState("");
  const [choiceB, setChoiceB] = useState("");
  const [choiceC, setChoiceC] = useState("");
  const [choiceD, setChoiceD] = useState("");
  const [mcqAnswerId, setMcqAnswerId] = useState("a");

  // Cloze fields
  const [beforeBlank, setBeforeBlank] = useState("");
  const [afterBlank, setAfterBlank] = useState("");
  const [clozeOptionsText, setClozeOptionsText] = useState("");
  const [clozeAnswer, setClozeAnswer] = useState("");

  // Punctuation fields
  const [beforeSlot, setBeforeSlot] = useState("");
  const [afterSlot, setAfterSlot] = useState("");
  const [puncAnswer, setPuncAnswer] = useState(";");

  // Sentence completion fields
  const [scWordLimit, setScWordLimit] = useState(
    "NO MORE THAN ONE WORD AND/OR A NUMBER"
  );
  const [scAcceptedText, setScAcceptedText] = useState("");

  // Matching headings fields
  const [mhParagraphLabel, setMhParagraphLabel] = useState("Paragraph A");
  const [mhHeading1, setMhHeading1] = useState("");
  const [mhHeading2, setMhHeading2] = useState("");
  const [mhHeading3, setMhHeading3] = useState("");
  const [mhHeading4, setMhHeading4] = useState("");
  const [mhHeading5, setMhHeading5] = useState("");
  const [mhAnswerId, setMhAnswerId] = useState("i");

  // Bulk JSON state
  const [bulkUnit, setBulkUnit] = useState<UnitSlug>("vocabulary");
  const [bulkLesson, setBulkLesson] = useState("common-ielts-vocabulary");
  const [bulkJson, setBulkJson] = useState("");

  const builtInItems: PracticeItem[] = useMemo(
    () =>
      lessons.flatMap((lesson) =>
        lesson.questions.map((question) => ({
          unitSlug: lesson.unitSlug,
          lessonSlug: lesson.slug,
          question,
        }))
      ),
    [lessons]
  );

  // Sync default lesson whenever selected unit changes
  useEffect(() => {
    if (!formUnitLessons.some((l) => l.slug === formLesson)) {
      setFormLesson(formUnitLessons[0]?.slug ?? "");
    }
  }, [formUnitLessons, formLesson]);

  const bulkUnitLessons = useMemo(
    () => lessons.filter((l) => l.unitSlug === bulkUnit),
    [lessons, bulkUnit]
  );
  useEffect(() => {
    if (!bulkUnitLessons.some((l) => l.slug === bulkLesson)) {
      setBulkLesson(bulkUnitLessons[0]?.slug ?? "");
    }
  }, [bulkUnitLessons, bulkLesson]);

  const fetchDbQuestions = useCallback(async () => {
    if (!supabase || !isAdmin) return;
    setLoadingDb(true);
    setErrorMessage(null);
    const { data, error } = await supabase
      .from("questions")
      .select("id, unit_slug, lesson_slug, type, difficulty, payload, created_at")
      .order("created_at", { ascending: false });

    setLoadingDb(false);
    if (error) {
      setErrorMessage(
        `${error.message}. If you haven't created the questions table yet, run the updated supabase/schema.sql in Supabase SQL Editor.`
      );
      return;
    }
    setDbItems(parseQuestionRows((data ?? []) as QuestionRow[]));
  }, [supabase, isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void fetchDbQuestions();
    }
  }, [isAdmin, fetchDbQuestions]);

  const handleSeedBuiltIn = async () => {
    if (!supabase) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const rows = builtInItems.map(toQuestionRow);
      const { error } = await supabase
        .from("questions")
        .upsert(rows, { onConflict: "id" });
      if (error) throw error;
      setStatusMessage(
        `Synced ${rows.length} built-in questions to Supabase.`
      );
      await fetchDbQuestions();
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    if (!supabase) return;
    if (!window.confirm(`Delete question "${id}" from Supabase?`)) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const { error } = await supabase.from("questions").delete().eq("id", id);
      if (error) throw error;
      setDbItems((prev) => prev.filter((item) => item.question.id !== id));
      setStatusMessage(`Deleted question "${id}".`);
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleCreateSingle = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setErrorMessage(null);
    setStatusMessage(null);

    const id = `${formUnit.slice(0, 4)}-${Date.now().toString(36)}`;
    const base = {
      id,
      prompt: formPrompt.trim(),
      difficulty: formDifficulty,
      skillTag: formSkillTag.trim() || "General",
      hints: [formHint.trim()],
      explanation: formExplanation.trim(),
    };

    let candidate: unknown;
    if (formType === "tfng") {
      candidate = {
        ...base,
        type: "tfng",
        mode: tfngMode,
        passageTitle: passageTitle.trim(),
        passage: passage.trim(),
        evidenceQuote: evidenceQuote.trim() || undefined,
        answer: tfngAnswer,
      };
    } else if (formType === "mcq") {
      const choices = [
        { id: "a", text: choiceA.trim() },
        { id: "b", text: choiceB.trim() },
        { id: "c", text: choiceC.trim() },
        { id: "d", text: choiceD.trim() },
      ].filter((c) => c.text.length > 0);
      candidate = {
        ...base,
        type: "mcq",
        context: mcqContext.trim() || undefined,
        choices,
        answerId: mcqAnswerId,
      };
    } else if (formType === "cloze") {
      const options = clozeOptionsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      candidate = {
        ...base,
        type: "cloze",
        beforeBlank: beforeBlank.trim(),
        afterBlank: afterBlank.trim(),
        options,
        answer: clozeAnswer.trim(),
      };
    } else if (formType === "punctuation") {
      candidate = {
        ...base,
        type: "punctuation",
        beforeSlot: beforeSlot.trim(),
        afterSlot: afterSlot.trim(),
        options: [
          { value: ",", label: "Comma (,)" },
          { value: ";", label: "Semicolon (;)" },
          { value: ":", label: "Colon (:)" },
          { value: "", label: "No punctuation" },
        ],
        answer: puncAnswer,
      };
    } else if (formType === "sentence-completion") {
      const acceptedAnswers = scAcceptedText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      candidate = {
        ...base,
        type: "sentence-completion",
        passageTitle: passageTitle.trim(),
        passage: passage.trim(),
        wordLimit:
          scWordLimit.trim() || "NO MORE THAN ONE WORD AND/OR A NUMBER",
        beforeBlank: beforeBlank.trim(),
        afterBlank: afterBlank.trim(),
        acceptedAnswers,
        evidenceQuote: evidenceQuote.trim() || undefined,
      };
    } else {
      const headings = [
        { id: "i", text: mhHeading1.trim() },
        { id: "ii", text: mhHeading2.trim() },
        { id: "iii", text: mhHeading3.trim() },
        { id: "iv", text: mhHeading4.trim() },
        { id: "v", text: mhHeading5.trim() },
      ].filter((h) => h.text.length > 0);
      candidate = {
        ...base,
        type: "matching-headings",
        passageTitle: passageTitle.trim(),
        paragraphLabel: mhParagraphLabel.trim() || "Paragraph A",
        paragraph: passage.trim(),
        headings,
        answerId: mhAnswerId,
        evidenceQuote: evidenceQuote.trim() || undefined,
      };
    }

    const parsed = QuestionSchema.safeParse(candidate);
    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues
          .map((i) => `${i.path.join(".") || "form"}: ${i.message}`)
          .join(" · ")
      );
      return;
    }

    setBusy(true);
    try {
      const row = toQuestionRow({
        unitSlug: formUnit,
        lessonSlug: formLesson,
        question: parsed.data,
      });
      const { error } = await supabase
        .from("questions")
        .upsert(row, { onConflict: "id" });
      if (error) throw error;

      setStatusMessage(`Added question "${id}" to Supabase (live now!).`);
      setFormPrompt("");
      setFormHint("");
      setFormExplanation("");
      setPassageTitle("");
      setPassage("");
      setEvidenceQuote("");
      setMcqContext("");
      setChoiceA("");
      setChoiceB("");
      setChoiceC("");
      setChoiceD("");
      setBeforeBlank("");
      setAfterBlank("");
      setClozeOptionsText("");
      setClozeAnswer("");
      setBeforeSlot("");
      setAfterSlot("");
      setScAcceptedText("");
      setMhHeading1("");
      setMhHeading2("");
      setMhHeading3("");
      setMhHeading4("");
      setMhHeading5("");
      await fetchDbQuestions();
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const bulkValidation = useMemo(() => {
    if (!bulkJson.trim()) return null;
    return validateBulkImportJson(bulkJson, bulkUnit, bulkLesson);
  }, [bulkJson, bulkUnit, bulkLesson]);

  const handleBulkImport = async () => {
    if (!supabase || !bulkValidation || bulkValidation.valid.length === 0) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const rows = bulkValidation.valid.map(toQuestionRow);
      const { error } = await supabase
        .from("questions")
        .upsert(rows, { onConflict: "id" });
      if (error) throw error;
      setStatusMessage(
        `Imported ${rows.length} ${rows.length === 1 ? "question" : "questions"} into Supabase.`
      );
      setBulkJson("");
      await fetchDbQuestions();
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const filteredDbItems = useMemo(() => {
    return dbItems.filter((item) => {
      if (filterUnit !== "all" && item.unitSlug !== filterUnit) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.question.id} ${item.lessonSlug} ${item.question.skillTag} ${item.question.prompt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dbItems, filterUnit, searchQuery]);

  if (authLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center text-sm text-slate-500">
        Checking admin access…
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-lg font-bold text-slate-900">
            Admin access required
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Sign in with the administrator account to manage the question bank.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Sign in
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Header */}
      <header className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Question Bank Admin
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Supabase live questions: <strong>{dbItems.length}</strong> ·
            Built-in fallback: <strong>{builtInItems.length}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={busy || loadingDb}
            onClick={() => void fetchDbQuestions()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loadingDb && "animate-spin")} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void handleSeedBuiltIn()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
          >
            <Database className="h-3.5 w-3.5" />
            <span>Sync {builtInItems.length} Built-in Questions to Supabase</span>
          </button>
        </div>
      </header>

      {/* Alerts */}
      {statusMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {errorMessage}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex items-center gap-2 border-b border-slate-200">
        {(
          [
            { id: "manage", label: `Manage (${dbItems.length})`, icon: Database },
            { id: "add", label: "Add Question", icon: Plus },
            { id: "bulk", label: "Bulk JSON Import", icon: Upload },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setErrorMessage(null);
                setStatusMessage(null);
              }}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors",
                tab === t.id
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MANAGE */}
      {tab === "manage" && (
        <section className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-52">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID, skill tag, or prompt…"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-600"
              />
            </div>

            <select
              value={filterUnit}
              onChange={(e) => setFilterUnit(e.target.value as "all" | UnitSlug)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-600"
            >
              <option value="all">All Categories</option>
              {units.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.title}
                </option>
              ))}
            </select>
          </div>

          {dbItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No questions in Supabase yet.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Click <strong>Sync {builtInItems.length} Built-in Questions to Supabase</strong> above to populate your live table in one click.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              {filteredDbItems.map((item) => (
                <div
                  key={item.question.id}
                  className="flex items-start justify-between gap-4 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-slate-500">
                        {item.question.id}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                        {item.unitSlug}
                      </span>
                      <span className="text-slate-400">{item.lessonSlug}</span>
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-700 uppercase">
                        {item.question.type}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-800">
                      {item.question.prompt}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleDeleteQuestion(item.question.id)}
                    className="shrink-0 cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Delete question"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: ADD SINGLE QUESTION */}
      {tab === "add" && (
        <form
          onSubmit={handleCreateSingle}
          className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                value={formUnit}
                onChange={(e) => setFormUnit(e.target.value as UnitSlug)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {units.map((u) => (
                  <option key={u.slug} value={u.slug}>
                    {u.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Sub-skill
              </label>
              <select
                value={formLesson}
                onChange={(e) => setFormLesson(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                {formUnitLessons.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Question Type
              </label>
              <select
                value={formType}
                onChange={(e) => setFormType(e.target.value as Question["type"])}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="tfng">TFNG / YNNG</option>
                <option value="sentence-completion">Sentence Completion</option>
                <option value="matching-headings">Matching Headings</option>
                <option value="mcq">Multiple Choice (MCQ)</option>
                <option value="cloze">Fill-in-the-Blank (Cloze)</option>
                <option value="punctuation">Punctuation Slot</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Difficulty
              </label>
              <select
                value={formDifficulty}
                onChange={(e) =>
                  setFormDifficulty(e.target.value as Difficulty)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="foundation">Band 6.5</option>
                <option value="band-7">Band 7.5</option>
                <option value="band-8-plus">Band 8.5+</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Skill Tag
              </label>
              <input
                type="text"
                required
                value={formSkillTag}
                onChange={(e) => setFormSkillTag(e.target.value)}
                placeholder="e.g. Synonym Paraphrase, Comma Splice"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Prompt / Statement
              </label>
              <input
                type="text"
                required
                value={formPrompt}
                onChange={(e) => setFormPrompt(e.target.value)}
                placeholder="Question or TFNG statement"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Type-specific fields */}
          {formType === "tfng" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Mode
                  </label>
                  <select
                    value={tfngMode}
                    onChange={(e) => {
                      const nextMode = e.target.value as "tfng" | "ynng";
                      setTfngMode(nextMode);
                      setTfngAnswer(nextMode === "tfng" ? "TRUE" : "YES");
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="tfng">TRUE / FALSE / NOT GIVEN</option>
                    <option value="ynng">YES / NO / NOT GIVEN</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Correct Answer
                  </label>
                  <select
                    value={tfngAnswer}
                    onChange={(e) => setTfngAnswer(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {(tfngMode === "tfng"
                      ? ["TRUE", "FALSE", "NOT GIVEN"]
                      : ["YES", "NO", "NOT GIVEN"]
                    ).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Passage Title
                  </label>
                  <input
                    type="text"
                    required
                    value={passageTitle}
                    onChange={(e) => setPassageTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Short Passage
                </label>
                <textarea
                  required
                  rows={4}
                  value={passage}
                  onChange={(e) => setPassage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Evidence Quote (optional, must match passage text verbatim)
                </label>
                <input
                  type="text"
                  value={evidenceQuote}
                  onChange={(e) => setEvidenceQuote(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {formType === "mcq" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Context Sentence (optional)
                </label>
                <textarea
                  rows={2}
                  value={mcqContext}
                  onChange={(e) => setMcqContext(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Choice A"
                  value={choiceA}
                  onChange={(e) => setChoiceA(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Choice B"
                  value={choiceB}
                  onChange={(e) => setChoiceB(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Choice C"
                  value={choiceC}
                  onChange={(e) => setChoiceC(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Choice D (optional)"
                  value={choiceD}
                  onChange={(e) => setChoiceD(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Correct Choice
                </label>
                <select
                  value={mcqAnswerId}
                  onChange={(e) => setMcqAnswerId(e.target.value)}
                  className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="a">A</option>
                  <option value="b">B</option>
                  <option value="c">C</option>
                  <option value="d">D</option>
                </select>
              </div>
            </div>
          )}

          {formType === "cloze" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Text before blank (optional)"
                  value={beforeBlank}
                  onChange={(e) => setBeforeBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Text after blank"
                  value={afterBlank}
                  onChange={(e) => setAfterBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Comma-separated options (e.g. Despite, Although, Whereas, However)"
                  value={clozeOptionsText}
                  onChange={(e) => setClozeOptionsText(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Exact correct option"
                  value={clozeAnswer}
                  onChange={(e) => setClozeAnswer(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {formType === "punctuation" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Text before punctuation slot"
                  value={beforeSlot}
                  onChange={(e) => setBeforeSlot(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Text after punctuation slot"
                  value={afterSlot}
                  onChange={(e) => setAfterSlot(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Correct Punctuation
                </label>
                <select
                  value={puncAnswer}
                  onChange={(e) => setPuncAnswer(e.target.value)}
                  className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value=",">Comma (,)</option>
                  <option value=";">Semicolon (;)</option>
                  <option value=":">Colon (:)</option>
                  <option value="">No punctuation</option>
                </select>
              </div>
            </div>
          )}

          {formType === "sentence-completion" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Passage Title"
                  value={passageTitle}
                  onChange={(e) => setPassageTitle(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Word limit (e.g. NO MORE THAN ONE WORD AND/OR A NUMBER)"
                  value={scWordLimit}
                  onChange={(e) => setScWordLimit(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Short Reading Passage"
                value={passage}
                onChange={(e) => setPassage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Sentence before blank"
                  value={beforeBlank}
                  onChange={(e) => setBeforeBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Sentence after blank"
                  value={afterBlank}
                  onChange={(e) => setAfterBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Accepted answers (comma-separated, e.g. water)"
                  value={scAcceptedText}
                  onChange={(e) => setScAcceptedText(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Evidence quote (optional, exact substring)"
                  value={evidenceQuote}
                  onChange={(e) => setEvidenceQuote(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {formType === "matching-headings" && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Passage Title"
                  value={passageTitle}
                  onChange={(e) => setPassageTitle(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Paragraph Label (e.g. Paragraph A)"
                  value={mhParagraphLabel}
                  onChange={(e) => setMhParagraphLabel(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Paragraph text"
                value={passage}
                onChange={(e) => setPassage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Heading i"
                  value={mhHeading1}
                  onChange={(e) => setMhHeading1(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Heading ii"
                  value={mhHeading2}
                  onChange={(e) => setMhHeading2(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Heading iii"
                  value={mhHeading3}
                  onChange={(e) => setMhHeading3(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Heading iv"
                  value={mhHeading4}
                  onChange={(e) => setMhHeading4(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Heading v (optional)"
                  value={mhHeading5}
                  onChange={(e) => setMhHeading5(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <select
                  value={mhAnswerId}
                  onChange={(e) => setMhAnswerId(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="i">Correct: i</option>
                  <option value="ii">Correct: ii</option>
                  <option value="iii">Correct: iii</option>
                  <option value="iv">Correct: iv</option>
                  <option value="v">Correct: v</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Evidence quote (optional, exact substring)"
                value={evidenceQuote}
                onChange={(e) => setEvidenceQuote(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Hint
              </label>
              <input
                type="text"
                required
                value={formHint}
                onChange={(e) => setFormHint(e.target.value)}
                placeholder="Helpful clue without revealing the answer"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Explanation
              </label>
              <input
                type="text"
                required
                value={formExplanation}
                onChange={(e) => setFormExplanation(e.target.value)}
                placeholder="Why the answer is correct"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            <span>Save Question to Supabase</span>
          </button>
        </form>
      )}

      {/* TAB 3: BULK JSON IMPORT */}
      {tab === "bulk" && (
        <section className="mt-5 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Default Category (if omitted in JSON)
                </label>
                <select
                  value={bulkUnit}
                  onChange={(e) => setBulkUnit(e.target.value as UnitSlug)}
                  className="mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {units.map((u) => (
                    <option key={u.slug} value={u.slug}>
                      {u.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Default Sub-skill
                </label>
                <select
                  value={bulkLesson}
                  onChange={(e) => setBulkLesson(e.target.value)}
                  className="mt-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
                >
                  {bulkUnitLessons.map((l) => (
                    <option key={l.slug} value={l.slug}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBulkJson(EXAMPLE_BULK_JSON)}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Load Example
              </button>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                <FileUp className="h-3.5 w-3.5" />
                <span>Upload .json</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    void file.text().then((text) => setBulkJson(text));
                  }}
                />
              </label>
            </div>
          </div>

          <textarea
            rows={12}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            placeholder="Paste a JSON array of questions here..."
            className="w-full rounded-xl border border-slate-300 p-3 font-mono text-xs leading-relaxed text-slate-800 outline-none focus:border-blue-600"
          />

          {bulkValidation && (
            <div className="space-y-2 text-xs">
              <p className="font-semibold text-slate-700">
                Validation preview:{" "}
                <span className="text-emerald-700">
                  {bulkValidation.valid.length} valid
                </span>
                {bulkValidation.errors.length > 0 && (
                  <>
                    {" · "}
                    <span className="text-rose-700">
                      {bulkValidation.errors.length} invalid
                    </span>
                  </>
                )}
              </p>
              {bulkValidation.errors.length > 0 && (
                <ul className="max-h-36 space-y-1 overflow-y-auto rounded-xl border border-rose-200 bg-rose-50 p-3 text-rose-800">
                  {bulkValidation.errors.map((err, i) => (
                    <li key={i}>
                      <strong>Item #{err.index + 1}:</strong> {err.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={
              busy || !bulkValidation || bulkValidation.valid.length === 0
            }
            onClick={() => void handleBulkImport()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Upload className="h-4 w-4" />
            <span>
              Import {bulkValidation?.valid.length ?? 0} Valid{" "}
              {(bulkValidation?.valid.length ?? 0) === 1
                ? "Question"
                : "Questions"}
            </span>
          </button>
        </section>
      )}
    </div>
  );
}
