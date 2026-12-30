import { CheckCircle2, XCircle } from "lucide-react";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { ClozeQuestion as ClozeQuestionType } from "@/types";

interface ClozeQuestionProps {
  question: ClozeQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (value: string) => void;
}

export function ClozeQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: ClozeQuestionProps) {
  const isCorrect = selected === question.answer;
  const blankText = selected || "________";
  const filledWord = isChecked ? question.answer : selected || "___";
  const afterJoin =
    question.afterBlank.startsWith(",") ||
    question.afterBlank.startsWith(".") ||
    question.afterBlank.startsWith(";")
      ? question.afterBlank
      : ` ${question.afterBlank}`;
  const fullSentence = `${
    question.beforeBlank ? `${question.beforeBlank} ` : ""
  }${filledWord === "(no article)" ? "" : filledWord}${
    question.afterBlank ? afterJoin : ""
  }`
    .replace(/\s+/g, " ")
    .trim();

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#141414]">
      <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
        {question.prompt}
      </p>

      {/* Live-filled sentence preview */}
      <div className="mt-4 border-b border-neutral-100 pb-6 dark:border-neutral-800/80">
        <p className="text-base leading-[1.9] text-neutral-950 sm:text-lg dark:text-neutral-100">
          {question.beforeBlank && (
            <span>
              <MineableText
                text={question.beforeBlank}
                fullText={fullSentence}
                baseOffset={0}
                sourceTitle={question.skillTag}
              />{" "}
            </span>
          )}
          <span
            className={cn(
              "inline-block rounded-lg border-b-2 px-2.5 py-0.5 font-sans text-base font-semibold transition-colors sm:text-lg",
              !selected &&
                "border-neutral-400 bg-white text-neutral-400 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-500",
              selected &&
                !isChecked &&
                "border-neutral-900 bg-neutral-100 text-neutral-950 dark:border-neutral-200 dark:bg-neutral-800 dark:text-white",
              isChecked &&
                isCorrect &&
                "border-emerald-600 bg-emerald-100 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200",
              isChecked &&
                !isCorrect &&
                "border-rose-500 bg-rose-100 text-rose-900 line-through decoration-rose-500 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-200"
            )}
          >
            {blankText}
          </span>
          {isChecked && !isCorrect && (
            <span className="ml-1.5 inline-block rounded-lg border-b-2 border-emerald-600 bg-emerald-100 px-2.5 py-0.5 font-sans text-base font-semibold text-emerald-900 sm:text-lg">
              {question.answer}
            </span>
          )}
          {question.afterBlank && (
            <span>
              {question.afterBlank.startsWith(",") ||
              question.afterBlank.startsWith(".") ||
              question.afterBlank.startsWith(";") ? (
                <MineableText
                  text={question.afterBlank}
                  fullText={fullSentence}
                  baseOffset={Math.max(
                    0,
                    fullSentence.indexOf(question.afterBlank)
                  )}
                  sourceTitle={question.skillTag}
                />
              ) : (
                <>
                  {" "}
                  <MineableText
                    text={question.afterBlank}
                    fullText={fullSentence}
                    baseOffset={Math.max(
                      0,
                      fullSentence.indexOf(question.afterBlank)
                    )}
                    sourceTitle={question.skillTag}
                  />
                </>
              )}
            </span>
          )}
        </p>
      </div>

      {/* Option chips */}
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Fill in the blank options"
      >
        {question.options.map((opt) => {
          const isSelected = selected === opt;
          const isCorrectOption = opt === question.answer;

          let stateStyle =
            "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50/70 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-900";
          if (!isChecked && isSelected) {
            stateStyle =
              "border-neutral-900 bg-neutral-50 text-neutral-950 ring-1 ring-neutral-900 dark:border-neutral-200 dark:bg-neutral-900 dark:text-white dark:ring-neutral-200";
          } else if (isChecked && isCorrectOption) {
            stateStyle =
              "border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-600";
          } else if (isChecked && isSelected && !isCorrectOption) {
            stateStyle =
              "border-rose-400 bg-rose-50/70 text-rose-950 ring-1 ring-rose-400 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-200 dark:ring-rose-600";
          } else if (isChecked) {
            stateStyle =
              "border-neutral-200 bg-neutral-50/40 text-neutral-500 opacity-65 dark:border-neutral-800 dark:bg-neutral-900/40 dark:text-neutral-500";
          }

          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isChecked}
              onClick={() => onSelect(opt)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-all sm:text-base",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span>{opt}</span>
              {isChecked && isCorrectOption && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isChecked && isSelected && !isCorrectOption && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
