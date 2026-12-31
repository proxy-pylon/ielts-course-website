"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  FileUp,
  Pencil,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { isAdminEmail } from "@/lib/auth/admin";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { QuestionSchema } from "@/lib/schemas/content";
import {
  parseManagedQuestionRows,
  toQuestionRow,
  validateBulkImportJson,
  type ManagedQuestionItem,
  type QuestionRow,
  type QuestionStatus,
} from "@/lib/questions-codec";
import { DraftReviewQueue } from "./DraftReviewQueue";
import { QuestionEditorModal } from "./QuestionEditorModal";
import { StudentsAnalyticsTab } from "./StudentsAnalyticsTab";
import { cn } from "@/lib/utils";
import type { PracticeItem } from "@/lib/engine/selector";
import type { Difficulty, Lesson, Question, UnitMetadata, UnitSlug } from "@/types";

interface AdminDashboardProps {
  units: UnitMetadata[];
  lessons: Lesson[];
}

type TabKey = "review" | "manage" | "students" | "add" | "bulk";

const EXAMPLE_BULK_JSON = `[
  {
    "unitSlug": "vocabulary",
    "lessonSlug": "common-ielts-vocabulary",
    "id": "vocab-ai-01",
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

  const [tab, setTab] = useState<TabKey>("review");
  const [dbItems, setDbItems] = useState<ManagedQuestionItem[]>([]);
  const [editingItem, setEditingItem] = useState<ManagedQuestionItem | null>(
    null
  );
  const [loadingDb, setLoadingDb] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Manage tab filters
  const [filterUnit, setFilterUnit] = useState<"all" | UnitSlug>("all");
  const [filterStatus, setFilterStatus] = useState<"all" | QuestionStatus>("all");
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
  const [formStatus, setFormStatus] = useState<QuestionStatus>("published");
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

  // Listening gap-fill fields
  const [audioUrl, setAudioUrl] = useState("/audio/listening/");
  const [listeningFieldLabel, setListeningFieldLabel] = useState("Surname:");

  // Matching headings fields
  const [mhParagraphLabel, setMhParagraphLabel] = useState("Paragraph A");
  const [mhHeading1, setMhHeading1] = useState("");
  const [mhHeading2, setMhHeading2] = useState("");
  const [mhHeading3, setMhHeading3] = useState("");
  const [mhHeading4, setMhHeading4] = useState("");
  const [mhHeading5, setMhHeading5] = useState("");
  const [mhAnswerId, setMhAnswerId] = useState("i");

  // Bulk JSON state (defaults to Draft so AI-generated batches go through Review Queue!)
  const [bulkUnit, setBulkUnit] = useState<UnitSlug>("vocabulary");
  const [bulkLesson, setBulkLesson] = useState("common-ielts-vocabulary");
  const [bulkStatus, setBulkStatus] = useState<QuestionStatus>("draft");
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
      .select(
        "id, unit_slug, lesson_slug, type, difficulty, status, payload, created_at"
      )
      .order("created_at", { ascending: false });

    setLoadingDb(false);
    if (error) {
      setErrorMessage(
        `${error.message}. Run the updated supabase/schema.sql in Supabase SQL Editor if you haven't added the status column yet.`
      );
      return;
    }
    setDbItems(parseManagedQuestionRows((data ?? []) as QuestionRow[]));
  }, [supabase, isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void fetchDbQuestions();
    }
  }, [isAdmin, fetchDbQuestions]);

  const draftItems = useMemo(
    () => dbItems.filter((item) => item.status === "draft"),
    [dbItems]
  );
  const publishedCount = dbItems.length - draftItems.length;

  const handleSeedBuiltIn = async () => {
    if (!supabase) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const rows = builtInItems.map((item) => toQuestionRow(item, "published"));
      const { error } = await supabase
        .from("questions")
        .upsert(rows, { onConflict: "id" });
      if (error) throw error;
      setStatusMessage(
        `Synced ${rows.length} built-in questions to Supabase (published).`
      );
      await fetchDbQuestions();
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEdited = async (
    updated: ManagedQuestionItem,
    nextStatus: QuestionStatus
  ) => {
    if (!supabase) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const row = toQuestionRow(updated, nextStatus);
      const { error } = await supabase
        .from("questions")
        .upsert(row, { onConflict: "id" });
      if (error) throw error;
      setDbItems((prev) =>
        prev.map((item) =>
          item.question.id === updated.question.id
            ? { ...updated, status: nextStatus }
            : item
        )
      );
      setEditingItem(null);
      setStatusMessage(
        nextStatus === "published"
          ? `Saved & published "${updated.question.id}".`
          : `Saved draft "${updated.question.id}".`
      );
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleApproveDraft = async (item: ManagedQuestionItem) => {
    if (!supabase) return;
    setBusy(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const { error } = await supabase
        .from("questions")
        .update({ status: "published", updated_at: new Date().toISOString() })
        .eq("id", item.question.id);
      if (error) throw error;
      setDbItems((prev) =>
        prev.map((x) =>
          x.question.id === item.question.id ? { ...x, status: "published" } : x
        )
      );
      setStatusMessage(`Approved & published "${item.question.id}".`);
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleToggleStatus = async (item: ManagedQuestionItem) => {
    if (!supabase) return;
    const nextStatus: QuestionStatus =
      item.status === "published" ? "draft" : "published";
    setBusy(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase
        .from("questions")
        .update({ status: nextStatus, updated_at: new Date().toISOString() })
        .eq("id", item.question.id);
      if (error) throw error;
      setDbItems((prev) =>
        prev.map((x) =>
          x.question.id === item.question.id ? { ...x, status: nextStatus } : x
        )
      );
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteQuestion = async (id: string, skipConfirm = false) => {
    if (!supabase) return;
    if (
      !skipConfirm &&
      !window.confirm(`Delete question "${id}" from Supabase?`)
    ) {
      return;
    }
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
    } else if (formType === "listening-gapfill") {
      const acceptedAnswers = scAcceptedText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      candidate = {
        ...base,
        type: "listening-gapfill",
        audioUrl: audioUrl.trim(),
        contextTitle: passageTitle.trim(),
        wordLimit: scWordLimit.trim() || "ONE WORD AND/OR A NUMBER",
        fieldLabel: listeningFieldLabel.trim() || "Answer:",
        beforeBlank: beforeBlank.trim(),
        afterBlank: afterBlank.trim(),
        acceptedAnswers,
        transcript: passage.trim(),
        evidenceQuote: evidenceQuote.trim() || undefined,
      };
    } else if (formType === "reading-mcq") {
      const choices = [
        { id: "a", text: choiceA.trim() },
        { id: "b", text: choiceB.trim() },
        { id: "c", text: choiceC.trim() },
        { id: "d", text: choiceD.trim() },
      ].filter((c) => c.text.length > 0);
      candidate = {
        ...base,
        type: "reading-mcq",
        passageTitle: passageTitle.trim(),
        passage: passage.trim(),
        evidenceQuote: evidenceQuote.trim() || undefined,
        choices,
        answerId: mcqAnswerId,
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
      const row = toQuestionRow(
        {
          unitSlug: formUnit,
          lessonSlug: formLesson,
          question: parsed.data,
        },
        formStatus
      );
      const { error } = await supabase
        .from("questions")
        .upsert(row, { onConflict: "id" });
      if (error) throw error;

      setStatusMessage(
        formStatus === "draft"
          ? `Added "${id}" to Review Queue (draft).`
          : `Added & published "${id}".`
      );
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
      const rows = bulkValidation.valid.map((item) =>
        toQuestionRow(item, bulkStatus)
      );
      const { error } = await supabase
        .from("questions")
        .upsert(rows, { onConflict: "id" });
      if (error) throw error;
      setStatusMessage(
        bulkStatus === "draft"
          ? `Imported ${rows.length} ${rows.length === 1 ? "question" : "questions"} into the Review Queue (drafts).`
          : `Imported & published ${rows.length} ${rows.length === 1 ? "question" : "questions"}.`
      );
      setBulkJson("");
      await fetchDbQuestions();
      if (bulkStatus === "draft") {
        setTab("review");
      }
    } catch (err) {
      setErrorMessage(getSupabaseError(err));
    } finally {
      setBusy(false);
    }
  };

  const filteredDbItems = useMemo(() => {
    return dbItems.filter((item) => {
      if (filterUnit !== "all" && item.unitSlug !== filterUnit) return false;
      if (filterStatus !== "all" && item.status !== filterStatus) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.question.id} ${item.lessonSlug} ${item.question.skillTag} ${item.question.prompt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dbItems, filterUnit, filterStatus, searchQuery]);

  if (authLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Checking admin access…
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-xl border border-neutral-200 bg-white p-7 text-center dark:border-neutral-800 dark:bg-[#141414]">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-serif text-lg font-semibold text-neutral-950 dark:text-white">
            Admin access required
          </h1>
          <p className="mt-1.5 font-sans text-sm text-neutral-500 dark:text-neutral-400">
            Sign in with the administrator account to manage the question bank.
          </p>
          <div className="mt-5 flex justify-center gap-2.5">
            <Link
              href="/login"
              className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Sign in
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Editorial Header */}
      <header className="flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-neutral-800">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            Admin
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-neutral-500 tabular-nums sm:text-sm dark:text-neutral-400">
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {publishedCount}
              </strong>{" "}
              published
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">·</span>
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {draftItems.length}
              </strong>{" "}
              drafts
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">·</span>
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {builtInItems.length}
              </strong>{" "}
              built-in
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy || loadingDb}
            onClick={() => void fetchDbQuestions()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 disabled:opacity-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
          >
            <RefreshCw
              className={cn("h-3.5 w-3.5", loadingDb && "animate-spin")}
            />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void handleSeedBuiltIn()}
            className="cursor-pointer rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Sync {builtInItems.length} Built-in
          </button>
        </div>
      </header>

      {/* Alerts */}
      {statusMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-3 font-sans text-sm text-neutral-800 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50/70 px-4 py-3 font-sans text-sm text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200">
          {errorMessage}
        </div>
      )}

      {/* Clean Typographic Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1 border-b border-neutral-200 dark:border-neutral-800">
        {(
          [
            { id: "review", label: "Review Queue", badge: draftItems.length },
            { id: "manage", label: "Manage", badge: dbItems.length },
            { id: "students", label: "Students" },
            { id: "add", label: "Add Question" },
            { id: "bulk", label: "Bulk JSON" },
          ] as const
        ).map((t) => {
          const badgeCount = "badge" in t ? t.badge : 0;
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
                "inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
                tab === t.id
                  ? "border-neutral-900 text-neutral-950 dark:border-neutral-100 dark:text-white"
                  : "border-transparent text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
              )}
            >
              <span>{t.label}</span>
              {badgeCount > 0 && (
                <span className="font-sans text-xs text-neutral-400 tabular-nums dark:text-neutral-500">
                  {badgeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: AI DRAFT REVIEW QUEUE */}
      {tab === "review" && (
        <DraftReviewQueue
          drafts={draftItems}
          busy={busy}
          onApprove={handleApproveDraft}
          onReject={(item) => handleDeleteQuestion(item.question.id, true)}
          onEdit={(item) => setEditingItem(item)}
          onGoToBulkImport={() => setTab("bulk")}
        />
      )}

      {/* TAB 2: MANAGE QUESTIONS */}
      {tab === "manage" && (
        <section className="mt-6 space-y-4 font-sans">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-52 flex-1">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID, skill tag, or prompt…"
                className="w-full rounded-lg border border-neutral-200 bg-white py-2 pr-3 pl-9 text-sm text-neutral-950 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-[#141414] dark:text-white dark:focus:border-neutral-400"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(e.target.value as "all" | QuestionStatus)
              }
              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:focus:border-neutral-400"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>

            <select
              value={filterUnit}
              onChange={(e) =>
                setFilterUnit(e.target.value as "all" | UnitSlug)
              }
              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:focus:border-neutral-400"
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
            <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-8 text-center dark:border-neutral-800 dark:bg-[#141414]">
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                No questions in Supabase yet.
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                Click <strong>Sync {builtInItems.length} Built-in</strong> above
                to populate your live table in one click.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-100 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:divide-neutral-800/80 dark:border-neutral-800 dark:bg-[#141414]">
              {filteredDbItems.map((item) => (
                <div
                  key={item.question.id}
                  className="flex items-start justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-neutral-50/80 dark:hover:bg-neutral-900/60"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-400 dark:text-neutral-500">
                      <span className="font-mono font-medium text-neutral-700 dark:text-neutral-300">
                        {item.question.id}
                      </span>
                      {item.status === "draft" && (
                        <>
                          <span>·</span>
                          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                            Draft
                          </span>
                        </>
                      )}
                      <span>·</span>
                      <span>
                        {item.unitSlug} / {item.lessonSlug}
                      </span>
                      <span>·</span>
                      <span>{item.question.type}</span>
                    </div>
                    <p className="mt-1 text-sm text-neutral-800 dark:text-neutral-200">
                      {item.question.prompt}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleToggleStatus(item)}
                      className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                      title={
                        item.status === "published"
                          ? "Move back to draft"
                          : "Publish live"
                      }
                    >
                      {item.status === "published" ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setEditingItem(item)}
                      className="cursor-pointer rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
                      title="Edit question"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleDeleteQuestion(item.question.id)}
                      className="cursor-pointer rounded-lg p-1.5 text-neutral-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                      title="Delete question"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: STUDENTS & ANALYTICS */}
      {tab === "students" && (
        <StudentsAnalyticsTab
          supabase={supabase}
          onEditQuestionById={(questionId) => {
            const found = dbItems.find((i) => i.question.id === questionId);
            if (found) {
              setEditingItem(found);
            } else {
              setErrorMessage(
                `Question "${questionId}" is not in Supabase yet—click "Sync Built-in" first to edit it.`
              );
            }
          }}
        />
      )}

      {/* TAB 4: ADD SINGLE QUESTION */}
      {tab === "add" && (
        <form
          onSubmit={handleCreateSingle}
          className="mt-6 space-y-4 rounded-xl border border-neutral-200 bg-white p-6 font-sans dark:border-neutral-800 dark:bg-[#141414] [&_input]:rounded-lg [&_input]:border-neutral-300 [&_input]:bg-white [&_input]:text-neutral-950 dark:[&_input]:border-neutral-700 dark:[&_input]:bg-[#0e0e0e] dark:[&_input]:text-white [&_label]:text-neutral-600 dark:[&_label]:text-neutral-400 [&_select]:rounded-lg [&_select]:border-neutral-300 [&_select]:bg-white [&_select]:text-neutral-950 dark:[&_select]:border-neutral-700 dark:[&_select]:bg-[#0e0e0e] dark:[&_select]:text-white [&_textarea]:rounded-lg [&_textarea]:border-neutral-300 [&_textarea]:bg-white [&_textarea]:text-neutral-950 dark:[&_textarea]:border-neutral-700 dark:[&_textarea]:bg-[#0e0e0e] dark:[&_textarea]:text-white"
        >
          <div className="grid gap-4 sm:grid-cols-5">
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
                onChange={(e) =>
                  setFormType(e.target.value as Question["type"])
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="listening-gapfill">
                  Listening Spelling / Gap-Fill
                </option>
                <option value="tfng">TFNG / YNNG</option>
                <option value="sentence-completion">Sentence Completion</option>
                <option value="matching-headings">Matching Headings</option>
                <option value="reading-mcq">Reading Multiple Choice</option>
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
                <option value="foundation">Foundation</option>
                <option value="band-7">Intermediate</option>
                <option value="band-8-plus">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Save As
              </label>
              <select
                value={formStatus}
                onChange={(e) =>
                  setFormStatus(e.target.value as QuestionStatus)
                }
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Review Queue)</option>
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

          {formType === "listening-gapfill" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Audio URL (e.g. /audio/listening/lsp-16.mp3)"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Form Title (e.g. Hotel Booking Form)"
                  value={passageTitle}
                  onChange={(e) => setPassageTitle(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Field Label (e.g. Surname:)"
                  value={listeningFieldLabel}
                  onChange={(e) => setListeningFieldLabel(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Word Limit (e.g. ONE WORD AND/OR A NUMBER)"
                  value={scWordLimit}
                  onChange={(e) => setScWordLimit(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Before blank (optional)"
                  value={beforeBlank}
                  onChange={(e) => setBeforeBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="After blank (optional)"
                  value={afterBlank}
                  onChange={(e) => setAfterBlank(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Accepted answers (comma-separated)"
                  value={scAcceptedText}
                  onChange={(e) => setScAcceptedText(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Audio Transcript (revealed after checking)"
                value={passage}
                onChange={(e) => setPassage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Evidence quote (optional, verbatim substring from transcript)"
                value={evidenceQuote}
                onChange={(e) => setEvidenceQuote(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          )}

          {formType === "tfng" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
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

              <textarea
                required
                rows={4}
                placeholder="Short Passage"
                value={passage}
                onChange={(e) => setPassage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />

              <input
                type="text"
                placeholder="Evidence Quote (optional, must match passage text verbatim)"
                value={evidenceQuote}
                onChange={(e) => setEvidenceQuote(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          )}

          {formType === "reading-mcq" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
              <input
                type="text"
                required
                placeholder="Passage Title"
                value={passageTitle}
                onChange={(e) => setPassageTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Short Reading Passage"
                value={passage}
                onChange={(e) => setPassage(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Evidence Quote (optional, must match passage text verbatim)"
                value={evidenceQuote}
                onChange={(e) => setEvidenceQuote(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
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
                  required
                  placeholder="Choice D"
                  value={choiceD}
                  onChange={(e) => setChoiceD(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <select
                value={mcqAnswerId}
                onChange={(e) => setMcqAnswerId(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="a">Correct: A</option>
                <option value="b">Correct: B</option>
                <option value="c">Correct: C</option>
                <option value="d">Correct: D</option>
              </select>
            </div>
          )}

          {formType === "mcq" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
              <textarea
                rows={2}
                placeholder="Context Sentence (optional)"
                value={mcqContext}
                onChange={(e) => setMcqContext(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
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
              <select
                value={mcqAnswerId}
                onChange={(e) => setMcqAnswerId(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="a">Correct: A</option>
                <option value="b">Correct: B</option>
                <option value="c">Correct: C</option>
                <option value="d">Correct: D</option>
              </select>
            </div>
          )}

          {formType === "cloze" && (
            <div className="grid gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50 sm:grid-cols-2">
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
              <input
                type="text"
                required
                placeholder="Comma-separated options"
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
          )}

          {formType === "punctuation" && (
            <div className="grid gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50 sm:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Text before slot"
                value={beforeSlot}
                onChange={(e) => setBeforeSlot(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Text after slot"
                value={afterSlot}
                onChange={(e) => setAfterSlot(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              />
              <select
                value={puncAnswer}
                onChange={(e) => setPuncAnswer(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;)</option>
                <option value=":">Colon (:)</option>
                <option value="">No punctuation</option>
              </select>
            </div>
          )}

          {formType === "sentence-completion" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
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
                  placeholder="Accepted answers (comma-separated)"
                  value={scAcceptedText}
                  onChange={(e) => setScAcceptedText(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Evidence quote (optional, verbatim)"
                  value={evidenceQuote}
                  onChange={(e) => setEvidenceQuote(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {formType === "matching-headings" && (
            <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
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
                placeholder="Evidence quote (optional, verbatim)"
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
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Save Question
          </button>
        </form>
      )}

      {/* TAB 5: BULK JSON IMPORT (AI BATCH STAGING) */}
      {tab === "bulk" && (
        <section className="mt-6 space-y-4 rounded-xl border border-neutral-200 bg-white p-6 font-sans dark:border-neutral-800 dark:bg-[#141414]">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  Default Category
                </label>
                <select
                  value={bulkUnit}
                  onChange={(e) => setBulkUnit(e.target.value as UnitSlug)}
                  className="mt-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white"
                >
                  {units.map((u) => (
                    <option key={u.slug} value={u.slug}>
                      {u.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  Default Sub-skill
                </label>
                <select
                  value={bulkLesson}
                  onChange={(e) => setBulkLesson(e.target.value)}
                  className="mt-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-950 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white"
                >
                  {bulkUnitLessons.map((l) => (
                    <option key={l.slug} value={l.slug}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  Destination
                </label>
                <select
                  value={bulkStatus}
                  onChange={(e) =>
                    setBulkStatus(e.target.value as QuestionStatus)
                  }
                  className="mt-1 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-950 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white"
                >
                  <option value="draft">Draft → Review Queue</option>
                  <option value="published">Publish Immediately</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBulkJson(EXAMPLE_BULK_JSON)}
                className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
              >
                Load Example
              </button>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white">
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
            placeholder="Paste an AI-generated JSON array of questions here..."
            className="w-full rounded-lg border border-neutral-300 bg-white p-3 font-mono text-xs leading-relaxed text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-neutral-100 dark:focus:border-neutral-400"
          />

          {bulkValidation && (
            <div className="space-y-2 text-xs">
              <p className="font-medium text-neutral-600 dark:text-neutral-400">
                Validation:{" "}
                <span className="font-semibold text-neutral-950 dark:text-white">
                  {bulkValidation.valid.length} valid
                </span>
                {bulkValidation.errors.length > 0 && (
                  <>
                    {" · "}
                    <span className="font-semibold text-rose-600 dark:text-rose-400">
                      {bulkValidation.errors.length} invalid
                    </span>
                  </>
                )}
              </p>
              {bulkValidation.errors.length > 0 && (
                <ul className="max-h-36 space-y-1 overflow-y-auto rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-rose-800 dark:border-rose-800/70 dark:bg-rose-950/40 dark:text-rose-200">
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
            className="cursor-pointer rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            {bulkStatus === "draft"
              ? `Send ${bulkValidation?.valid.length ?? 0} to Review Queue`
              : `Import & Publish ${bulkValidation?.valid.length ?? 0}`}
          </button>
        </section>
      )}

      {/* Inline Question Editor Modal */}
      {editingItem && (
        <QuestionEditorModal
          item={editingItem}
          units={units}
          lessons={lessons}
          busy={busy}
          onClose={() => setEditingItem(null)}
          onSave={handleSaveEdited}
        />
      )}
    </div>
  );
}
