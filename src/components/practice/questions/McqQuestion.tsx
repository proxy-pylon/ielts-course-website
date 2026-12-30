import { CheckCircle2, XCircle } from "lucide-react";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { McqQuestion as McqQuestionType } from "@/types";

interface McqQuestionProps {
  question: McqQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (choiceId: string) => void;
}

const LETTERS = ["A", "B", "C", "D", "E"];

export function McqQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: McqQuestionProps) {
  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#141414]">
      {question.context && (
        <div className="mb-5 border-b border-neutral-100 pb-5 dark:border-neutral-800/80">
          <p className="text-base leading-[1.75] text-neutral-800 sm:text-[17px] dark:text-neutral-200">
            <MineableText
              text={question.context}
              sourceTitle={question.skillTag}
            />
          </p>
        </div>
      )}

      <h3 className="text-base font-semibold leading-snug text-neutral-950 sm:text-lg dark:text-white">
        {question.prompt}
      </h3>

      <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer choices">
        {question.choices.map((choice, idx) => {
          const isSelected = selected === choice.id;
          const isCorrectChoice = choice.id === question.answerId;

          let stateStyle =
            "border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/70 dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-neutral-600 dark:hover:bg-neutral-900";
          if (!isChecked && isSelected) {
            stateStyle =
              "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900 dark:border-neutral-200 dark:bg-neutral-900 dark:ring-neutral-200";
          } else if (isChecked && isCorrectChoice) {
            stateStyle =
              "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40 dark:ring-emerald-600";
          } else if (isChecked && isSelected && !isCorrectChoice) {
            stateStyle =
              "border-rose-400 bg-rose-50/70 ring-1 ring-rose-400 dark:border-rose-600 dark:bg-rose-950/40 dark:ring-rose-600";
          } else if (isChecked) {
            stateStyle =
              "border-neutral-200 bg-neutral-50/40 opacity-65 dark:border-neutral-800 dark:bg-neutral-900/40";
          }

          return (
            <button
              key={choice.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isChecked}
              onClick={() => onSelect(choice.id)}
              className={cn(
                "flex w-full items-start gap-3.5 rounded-lg border p-4 text-left transition-all",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  !isChecked && isSelected
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                    : isChecked && isCorrectChoice
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : isChecked && isSelected && !isCorrectChoice
                    ? "border-rose-600 bg-rose-600 text-white"
                    : "border-neutral-300 bg-white text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
                )}
              >
                {LETTERS[idx] ?? idx + 1}
              </span>
              <span className="flex-1 text-sm leading-relaxed text-neutral-800 sm:text-base dark:text-neutral-200">
                {choice.text}
              </span>
              {isChecked && isCorrectChoice && (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isChecked && isSelected && !isCorrectChoice && (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
