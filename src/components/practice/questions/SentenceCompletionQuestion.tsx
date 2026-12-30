import { BookOpen, CheckCircle2, XCircle } from "lucide-react";
import { checkAnswer, getEvidenceSegments } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { SentenceCompletionQuestion as SentenceCompletionQuestionType } from "@/types";

interface SentenceCompletionQuestionProps {
  question: SentenceCompletionQuestionType;
  value: string;
  isChecked: boolean;
  onChange: (value: string) => void;
}

export function SentenceCompletionQuestion({
  question,
  value,
  isChecked,
  onChange,
}: SentenceCompletionQuestionProps) {
  const segments = isChecked
    ? getEvidenceSegments(question.passage, question.evidenceQuote)
    : [{ text: question.passage, highlighted: false }];

  let offset = 0;
  const segmentsWithOffsets = segments.map((seg) => {
    const start = offset;
    offset += seg.text.length;
    return { ...seg, start };
  });

  const isCorrect = isChecked ? checkAnswer(question, value) : false;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Short Reading Passage */}
      <div className="lg:col-span-7">
        <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-700 uppercase">
              <BookOpen className="h-4 w-4" />
              <span>Reading Passage</span>
            </div>
          </div>

          <h3 className="mt-4 font-serif text-lg font-semibold text-slate-900 sm:text-xl">
            {question.passageTitle}
          </h3>

          <p className="mt-3 font-serif text-[16px] leading-[1.85] text-slate-800 sm:text-[17px]">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-slate-900 ring-1 ring-emerald-300/80"
                >
                  <MineableText
                    text={seg.text}
                    fullText={question.passage}
                    baseOffset={seg.start}
                    sourceTitle={question.passageTitle}
                  />
                </mark>
              ) : (
                <span key={idx}>
                  <MineableText
                    text={seg.text}
                    fullText={question.passage}
                    baseOffset={seg.start}
                    sourceTitle={question.passageTitle}
                  />
                </span>
              )
            )}
          </p>

          <p className="mt-3 text-[11px] text-slate-400">
            Click any word to save it to your Word Bank.
          </p>
        </div>
      </div>

      {/* Right: Fill-in-the-blank sentence */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Complete the sentence below.
          </p>
          <p className="mt-1.5 text-sm leading-snug text-slate-700">
            Choose{" "}
            <strong className="font-bold text-slate-900">
              {question.wordLimit}
            </strong>{" "}
            from the passage for your answer.
          </p>

          <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 sm:p-5">
            <p className="font-serif text-base leading-[2.1] text-slate-900 sm:text-lg">
              {question.beforeBlank && <span>{question.beforeBlank} </span>}
              <input
                type="text"
                disabled={isChecked}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Type answer…"
                autoComplete="off"
                spellCheck={false}
                aria-label="Fill in the blank"
                className={cn(
                  "mx-1 inline-block w-40 rounded-lg border-2 bg-white px-2.5 py-1 font-sans text-sm font-semibold outline-none transition-colors sm:w-44 sm:text-base",
                  !isChecked &&
                    "border-blue-300 text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100",
                  isChecked &&
                    isCorrect &&
                    "border-emerald-500 bg-emerald-50 text-emerald-900",
                  isChecked &&
                    !isCorrect &&
                    "border-rose-400 bg-rose-50 text-rose-900 line-through"
                )}
              />
              {isChecked && !isCorrect && (
                <span className="ml-1 inline-block rounded-lg border border-emerald-500 bg-emerald-100 px-2.5 py-0.5 font-sans text-sm font-semibold text-emerald-900 sm:text-base">
                  {question.acceptedAnswers[0]}
                </span>
              )}
              {question.afterBlank && (
                <span>
                  {question.afterBlank.startsWith(",") ||
                  question.afterBlank.startsWith(".") ||
                  question.afterBlank.startsWith(";")
                    ? question.afterBlank
                    : ` ${question.afterBlank}`}
                </span>
              )}
            </p>
          </div>

          {isChecked && (
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span className="text-emerald-700">Exact match</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-rose-600" />
                  <span className="text-rose-700">
                    Accepted answer:{" "}
                    {question.acceptedAnswers.join(" / ")}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
