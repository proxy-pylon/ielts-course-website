import { CheckCircle2, XCircle } from "lucide-react";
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
        <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#141414]">
          <h3 className="text-lg font-semibold text-neutral-950 sm:text-xl dark:text-white">
            {question.passageTitle}
          </h3>

          <p className="mt-3.5 text-[15.5px] leading-[1.8] text-neutral-800 sm:text-[16px] dark:text-neutral-200">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-neutral-950 ring-1 ring-emerald-300/80 dark:bg-emerald-900/60 dark:text-emerald-50 dark:ring-emerald-700/80"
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
        </div>
      </div>

      {/* Right: Fill-in-the-blank sentence */}
      <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 lg:col-span-5 dark:border-neutral-800 dark:bg-[#141414]">
        <div>
          <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
            Complete the sentence below.
          </p>
          <p className="mt-1.5 text-sm leading-snug text-neutral-600 dark:text-neutral-400">
            Choose{" "}
            <strong className="font-semibold text-neutral-950 dark:text-white">
              {question.wordLimit}
            </strong>{" "}
            from the passage for your answer.
          </p>

          <div className="mt-5 border-t border-neutral-100 pt-5 dark:border-neutral-800/80">
            <p className="text-base leading-[2.1] text-neutral-950 dark:text-neutral-100">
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
                  "mx-1 inline-block w-40 rounded-lg border-2 bg-white px-2.5 py-1 font-sans text-sm font-semibold outline-none transition-colors sm:w-44 sm:text-base dark:bg-[#0e0e0e]",
                  !isChecked &&
                    "border-neutral-300 text-neutral-950 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-700 dark:text-white dark:focus:border-neutral-200 dark:focus:ring-neutral-800",
                  isChecked &&
                    isCorrect &&
                    "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200",
                  isChecked &&
                    !isCorrect &&
                    "border-rose-400 bg-rose-50 text-rose-900 line-through dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-200"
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
