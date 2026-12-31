"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, Code2, SlidersHorizontal, X } from "lucide-react";
import { QuestionSchema } from "@/lib/schemas/content";
import type {
  ManagedQuestionItem,
  QuestionStatus,
} from "@/lib/questions-codec";
import type { Difficulty, Lesson, Question, UnitMetadata, UnitSlug } from "@/types";
import { cn } from "@/lib/utils";

interface QuestionEditorModalProps {
  item: ManagedQuestionItem;
  units: UnitMetadata[];
  lessons: Lesson[];
  busy: boolean;
  onClose: () => void;
  onSave: (
    updated: ManagedQuestionItem,
    nextStatus: QuestionStatus
  ) => Promise<void>;
}

export function QuestionEditorModal({
  item,
  units,
  lessons,
  busy,
  onClose,
  onSave,
}: QuestionEditorModalProps) {
  const [editorMode, setEditorMode] = useState<"form" | "json">("form");
  const [unitSlug, setUnitSlug] = useState<UnitSlug>(item.unitSlug);
  const [lessonSlug, setLessonSlug] = useState(item.lessonSlug);
  const [status, setStatus] = useState<QuestionStatus>(item.status);
  const [difficulty, setDifficulty] = useState<Difficulty>(
    item.question.difficulty
  );
  const [skillTag, setSkillTag] = useState(item.question.skillTag);
  const [prompt, setPrompt] = useState(item.question.prompt);
  const [hintsText, setHintsText] = useState(item.question.hints.join("\n"));
  const [explanation, setExplanation] = useState(item.question.explanation);

  // Type-specific editable fields
  const [passageTitle, setPassageTitle] = useState(
    "passageTitle" in item.question ? item.question.passageTitle : ""
  );
  const [passageBody, setPassageBody] = useState(
    item.question.type === "matching-headings"
      ? item.question.paragraph
      : "passage" in item.question
      ? item.question.passage
      : ""
  );
  const [evidenceQuote, setEvidenceQuote] = useState(
    "evidenceQuote" in item.question ? item.question.evidenceQuote ?? "" : ""
  );
  const [tfngAnswer, setTfngAnswer] = useState<string>(
    item.question.type === "tfng" ? item.question.answer : "TRUE"
  );
  const [mcqContext, setMcqContext] = useState(
    item.question.type === "mcq" ? item.question.context ?? "" : ""
  );
  const [mcqChoices, setMcqChoices] = useState(
    item.question.type === "mcq" || item.question.type === "reading-mcq"
      ? item.question.choices
      : []
  );
  const [mcqAnswerId, setMcqAnswerId] = useState(
    item.question.type === "mcq" || item.question.type === "reading-mcq"
      ? item.question.answerId
      : "a"
  );
  const [beforeBlank, setBeforeBlank] = useState(
    item.question.type === "cloze" ||
      item.question.type === "sentence-completion" ||
      item.question.type === "listening-gapfill"
      ? item.question.beforeBlank
      : ""
  );
  const [afterBlank, setAfterBlank] = useState(
    item.question.type === "cloze" ||
      item.question.type === "sentence-completion" ||
      item.question.type === "listening-gapfill"
      ? item.question.afterBlank
      : ""
  );
  const [clozeOptionsText, setClozeOptionsText] = useState(
    item.question.type === "cloze" ? item.question.options.join(", ") : ""
  );
  const [clozeAnswer, setClozeAnswer] = useState(
    item.question.type === "cloze" ? item.question.answer : ""
  );
  const [wordLimit, setWordLimit] = useState(
    item.question.type === "sentence-completion" ||
      item.question.type === "listening-gapfill"
      ? item.question.wordLimit
      : ""
  );
  const [acceptedText, setAcceptedText] = useState(
    item.question.type === "sentence-completion" ||
      item.question.type === "listening-gapfill"
      ? item.question.acceptedAnswers.join(", ")
      : ""
  );
  const [audioUrl, setAudioUrl] = useState(
    item.question.type === "listening-gapfill" ? item.question.audioUrl : ""
  );
  const [contextTitle, setContextTitle] = useState(
    item.question.type === "listening-gapfill" ? item.question.contextTitle : ""
  );
  const [fieldLabel, setFieldLabel] = useState(
    item.question.type === "listening-gapfill" ? item.question.fieldLabel : ""
  );
  const [transcript, setTranscript] = useState(
    item.question.type === "listening-gapfill" ? item.question.transcript : ""
  );
  const [paragraphLabel, setParagraphLabel] = useState(
    item.question.type === "matching-headings"
      ? item.question.paragraphLabel
      : ""
  );
  const [headings, setHeadings] = useState(
    item.question.type === "matching-headings" ? item.question.headings : []
  );
  const [headingAnswerId, setHeadingAnswerId] = useState(
    item.question.type === "matching-headings" ? item.question.answerId : "i"
  );
  const [beforeSlot, setBeforeSlot] = useState(
    item.question.type === "punctuation" ? item.question.beforeSlot : ""
  );
  const [afterSlot, setAfterSlot] = useState(
    item.question.type === "punctuation" ? item.question.afterSlot : ""
  );
  const [puncAnswer, setPuncAnswer] = useState(
    item.question.type === "punctuation" ? item.question.answer : ""
  );

  // Raw JSON mode state
  const [rawJson, setRawJson] = useState(() =>
    JSON.stringify(item.question, null, 2)
  );
  const [error, setError] = useState<string | null>(null);

  const unitLessons = useMemo(
    () => lessons.filter((l) => l.unitSlug === unitSlug),
    [lessons, unitSlug]
  );

  useEffect(() => {
    if (!unitLessons.some((l) => l.slug === lessonSlug)) {
      setLessonSlug(unitLessons[0]?.slug ?? "");
    }
  }, [unitLessons, lessonSlug]);

  const buildCandidateFromForm = (): unknown => {
    const hints = hintsText
      .split("\n")
      .map((h) => h.trim())
      .filter(Boolean);
    const base = {
      id: item.question.id,
      prompt: prompt.trim(),
      difficulty,
      skillTag: skillTag.trim(),
      hints,
      explanation: explanation.trim(),
    };

    switch (item.question.type) {
      case "tfng":
        return {
          ...base,
          type: "tfng",
          mode: item.question.mode,
          passageTitle: passageTitle.trim(),
          passage: passageBody.trim(),
          evidenceQuote: evidenceQuote.trim() || undefined,
          answer: tfngAnswer,
        };
      case "mcq":
        return {
          ...base,
          type: "mcq",
          context: mcqContext.trim() || undefined,
          choices: mcqChoices
            .map((c) => ({ id: c.id, text: c.text.trim() }))
            .filter((c) => c.text.length > 0),
          answerId: mcqAnswerId,
        };
      case "cloze":
        return {
          ...base,
          type: "cloze",
          beforeBlank: beforeBlank.trim(),
          afterBlank: afterBlank.trim(),
          options: clozeOptionsText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          answer: clozeAnswer.trim(),
        };
      case "punctuation":
        return {
          ...base,
          type: "punctuation",
          beforeSlot: beforeSlot.trim(),
          afterSlot: afterSlot.trim(),
          options: item.question.options,
          answer: puncAnswer,
        };
      case "sentence-completion":
        return {
          ...base,
          type: "sentence-completion",
          passageTitle: passageTitle.trim(),
          passage: passageBody.trim(),
          wordLimit: wordLimit.trim(),
          beforeBlank: beforeBlank.trim(),
          afterBlank: afterBlank.trim(),
          acceptedAnswers: acceptedText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          evidenceQuote: evidenceQuote.trim() || undefined,
        };
      case "matching-headings":
        return {
          ...base,
          type: "matching-headings",
          passageTitle: passageTitle.trim(),
          paragraphLabel: paragraphLabel.trim(),
          paragraph: passageBody.trim(),
          headings: headings
            .map((h) => ({ id: h.id, text: h.text.trim() }))
            .filter((h) => h.text.length > 0),
          answerId: headingAnswerId,
          evidenceQuote: evidenceQuote.trim() || undefined,
        };
      case "reading-mcq":
        return {
          ...base,
          type: "reading-mcq",
          passageTitle: passageTitle.trim(),
          passage: passageBody.trim(),
          evidenceQuote: evidenceQuote.trim() || undefined,
          choices: mcqChoices
            .map((c) => ({ id: c.id, text: c.text.trim() }))
            .filter((c) => c.text.length > 0),
          answerId: mcqAnswerId,
        };
      case "listening-gapfill":
        return {
          ...base,
          type: "listening-gapfill",
          audioUrl: audioUrl.trim(),
          contextTitle: contextTitle.trim(),
          wordLimit: wordLimit.trim(),
          fieldLabel: fieldLabel.trim(),
          beforeBlank: beforeBlank.trim(),
          afterBlank: afterBlank.trim(),
          acceptedAnswers: acceptedText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          transcript: transcript.trim(),
          evidenceQuote: evidenceQuote.trim() || undefined,
        };
    }
  };

  const handleSave = async (
    e: FormEvent,
    overrideStatus?: QuestionStatus
  ) => {
    e.preventDefault();
    setError(null);

    let candidate: unknown;
    if (editorMode === "json") {
      try {
        candidate = JSON.parse(rawJson);
      } catch (err) {
        setError(
          `Invalid JSON: ${err instanceof Error ? err.message : "syntax error"}`
        );
        return;
      }
    } else {
      candidate = buildCandidateFromForm();
    }

    const parsed = QuestionSchema.safeParse(candidate);
    if (!parsed.success) {
      setError(
        parsed.error.issues
          .map((i) => `${i.path.join(".") || "question"}: ${i.message}`)
          .join(" · ")
      );
      return;
    }

    const finalStatus = overrideStatus ?? status;
    await onSave(
      {
        unitSlug,
        lessonSlug,
        question: parsed.data as Question,
        status: finalStatus,
        createdAt: item.createdAt,
      },
      finalStatus
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white font-sans shadow-2xl dark:border-neutral-800 dark:bg-[#141414]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4 dark:border-neutral-800/80">
          <div>
            <h2 className="font-serif text-lg font-semibold text-neutral-950 dark:text-white">
              Edit Question{" "}
              <span className="font-mono text-xs font-normal text-neutral-400">
                {item.question.id}
              </span>
            </h2>
            <p className="text-[11px] font-medium text-neutral-400 uppercase dark:text-neutral-500">
              {item.question.type}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 text-xs font-medium dark:bg-neutral-900">
              <button
                type="button"
                onClick={() => setEditorMode("form")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1",
                  editorMode === "form"
                    ? "bg-white text-neutral-950 shadow-2xs dark:bg-neutral-800 dark:text-white"
                    : "text-neutral-500 dark:text-neutral-400"
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Form</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const candidate = buildCandidateFromForm();
                  setRawJson(JSON.stringify(candidate, null, 2));
                  setEditorMode("json");
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1",
                  editorMode === "json"
                    ? "bg-white text-neutral-950 shadow-2xs dark:bg-neutral-800 dark:text-white"
                    : "text-neutral-500 dark:text-neutral-400"
                )}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>JSON</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <form
          onSubmit={(e) => void handleSave(e)}
          className="flex-1 space-y-4 overflow-y-auto p-5 [&_input]:border-neutral-300 [&_input]:bg-white [&_input]:text-neutral-950 dark:[&_input]:border-neutral-700 dark:[&_input]:bg-[#0e0e0e] dark:[&_input]:text-white [&_label]:text-neutral-600 dark:[&_label]:text-neutral-400 [&_select]:border-neutral-300 [&_select]:bg-white [&_select]:text-neutral-950 dark:[&_select]:border-neutral-700 dark:[&_select]:bg-[#0e0e0e] dark:[&_select]:text-white [&_textarea]:border-neutral-300 [&_textarea]:bg-white [&_textarea]:text-neutral-950 dark:[&_textarea]:border-neutral-700 dark:[&_textarea]:bg-[#0e0e0e] dark:[&_textarea]:text-white"
        >
          {/* Placement & Status */}
          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                value={unitSlug}
                onChange={(e) => setUnitSlug(e.target.value as UnitSlug)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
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
                value={lessonSlug}
                onChange={(e) => setLessonSlug(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                {unitLessons.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option value="foundation">Foundation</option>
                <option value="band-7">Intermediate</option>
                <option value="band-8-plus">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as QuestionStatus)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          {editorMode === "json" ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Question Payload JSON (validated by Zod)
              </label>
              <textarea
                rows={16}
                value={rawJson}
                onChange={(e) => setRawJson(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 p-3 font-mono text-xs leading-relaxed text-slate-800"
              />
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Skill Tag
                  </label>
                  <input
                    type="text"
                    required
                    value={skillTag}
                    onChange={(e) => setSkillTag(e.target.value)}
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
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {(item.question.type === "tfng" ||
                item.question.type === "sentence-completion" ||
                item.question.type === "matching-headings" ||
                item.question.type === "reading-mcq") && (
                <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                  <div className="grid gap-3 sm:grid-cols-2">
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
                    {item.question.type === "tfng" && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Correct Answer
                        </label>
                        <select
                          value={tfngAnswer}
                          onChange={(e) => setTfngAnswer(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        >
                          {(item.question.mode === "tfng"
                            ? ["TRUE", "FALSE", "NOT GIVEN"]
                            : ["YES", "NO", "NOT GIVEN"]
                          ).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    {item.question.type === "sentence-completion" && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Word Limit
                        </label>
                        <input
                          type="text"
                          required
                          value={wordLimit}
                          onChange={(e) => setWordLimit(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                    {item.question.type === "matching-headings" && (
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Paragraph Label
                        </label>
                        <input
                          type="text"
                          required
                          value={paragraphLabel}
                          onChange={(e) => setParagraphLabel(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Passage / Paragraph
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={passageBody}
                      onChange={(e) => setPassageBody(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Evidence Quote (verbatim substring)
                    </label>
                    <input
                      type="text"
                      value={evidenceQuote}
                      onChange={(e) => setEvidenceQuote(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  {item.question.type === "sentence-completion" && (
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        placeholder="Before blank"
                        value={beforeBlank}
                        onChange={(e) => setBeforeBlank(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="After blank"
                        value={afterBlank}
                        onChange={(e) => setAfterBlank(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Accepted answers (comma-separated)"
                        value={acceptedText}
                        onChange={(e) => setAcceptedText(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  )}

                  {item.question.type === "matching-headings" && (
                    <div className="space-y-2">
                      {headings.map((h, i) => (
                        <div key={h.id} className="flex items-center gap-2">
                          <span className="w-6 text-center font-serif text-xs font-bold text-slate-600">
                            {h.id}
                          </span>
                          <input
                            type="text"
                            value={h.text}
                            onChange={(e) => {
                              const next = [...headings];
                              next[i] = { ...h, text: e.target.value };
                              setHeadings(next);
                            }}
                            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Correct Heading
                        </label>
                        <select
                          value={headingAnswerId}
                          onChange={(e) => setHeadingAnswerId(e.target.value)}
                          className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        >
                          {headings.map((h) => (
                            <option key={h.id} value={h.id}>
                              {h.id}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {item.question.type === "reading-mcq" && (
                    <div className="space-y-2">
                      {mcqChoices.map((c, i) => (
                        <div key={c.id} className="flex items-center gap-2">
                          <span className="w-6 text-center text-xs font-bold uppercase text-slate-600">
                            {c.id}
                          </span>
                          <input
                            type="text"
                            value={c.text}
                            onChange={(e) => {
                              const next = [...mcqChoices];
                              next[i] = { ...c, text: e.target.value };
                              setMcqChoices(next);
                            }}
                            className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                          />
                        </div>
                      ))}
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Correct Choice
                        </label>
                        <select
                          value={mcqAnswerId}
                          onChange={(e) => setMcqAnswerId(e.target.value)}
                          className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        >
                          {mcqChoices.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.id.toUpperCase()}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {item.question.type === "listening-gapfill" && (
                <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Audio URL (e.g. /audio/listening/lsp-01.mp3)"
                      value={audioUrl}
                      onChange={(e) => setAudioUrl(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Form Title"
                      value={contextTitle}
                      onChange={(e) => setContextTitle(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Field Label (e.g. Surname:)"
                      value={fieldLabel}
                      onChange={(e) => setFieldLabel(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Word Limit"
                      value={wordLimit}
                      onChange={(e) => setWordLimit(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Before blank"
                      value={beforeBlank}
                      onChange={(e) => setBeforeBlank(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="After blank"
                      value={afterBlank}
                      onChange={(e) => setAfterBlank(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Accepted answers (comma-separated)"
                      value={acceptedText}
                      onChange={(e) => setAcceptedText(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="Audio transcript"
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Evidence quote (verbatim substring from transcript)"
                    value={evidenceQuote}
                    onChange={(e) => setEvidenceQuote(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {item.question.type === "mcq" && (
                <div className="space-y-2.5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
                  <textarea
                    rows={2}
                    placeholder="Context sentence (optional)"
                    value={mcqContext}
                    onChange={(e) => setMcqContext(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  {mcqChoices.map((c, i) => (
                    <div key={c.id} className="flex items-center gap-2">
                      <span className="w-6 text-center text-xs font-bold uppercase text-slate-600">
                        {c.id}
                      </span>
                      <input
                        type="text"
                        value={c.text}
                        onChange={(e) => {
                          const next = [...mcqChoices];
                          next[i] = { ...c, text: e.target.value };
                          setMcqChoices(next);
                        }}
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Correct Choice
                    </label>
                    <select
                      value={mcqAnswerId}
                      onChange={(e) => setMcqAnswerId(e.target.value)}
                      className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm"
                    >
                      {mcqChoices.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {item.question.type === "cloze" && (
                <div className="grid gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Before blank"
                    value={beforeBlank}
                    onChange={(e) => setBeforeBlank(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="After blank"
                    value={afterBlank}
                    onChange={(e) => setAfterBlank(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Options (comma-separated)"
                    value={clozeOptionsText}
                    onChange={(e) => setClozeOptionsText(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Exact answer"
                    value={clozeAnswer}
                    onChange={(e) => setClozeAnswer(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              )}

              {item.question.type === "punctuation" && (
                <div className="grid gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-900/50 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={beforeSlot}
                    onChange={(e) => setBeforeSlot(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={afterSlot}
                    onChange={(e) => setAfterSlot(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <select
                    value={puncAnswer}
                    onChange={(e) => setPuncAnswer(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    {item.question.options.map((opt) => (
                      <option key={opt.label} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Hints (one per line)
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={hintsText}
                    onChange={(e) => setHintsText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Explanation
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </>
          )}

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-100 pt-3 dark:border-neutral-800/80">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              Cancel
            </button>

            {item.status === "draft" && (
              <button
                type="button"
                disabled={busy}
                onClick={(e) => void handleSave(e, "published")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-900 bg-white px-4 py-2 text-sm font-medium text-neutral-950 hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-200 dark:bg-[#141414] dark:text-white dark:hover:bg-neutral-800"
              >
                <Check className="h-4 w-4" />
                <span>Save &amp; Publish</span>
              </button>
            )}

            <button
              type="submit"
              disabled={busy}
              className="cursor-pointer rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
