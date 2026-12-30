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
    <div className="mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
      {question.context && (
        <div className="mb-5 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 sm:p-5">
          <p className="font-serif text-base leading-relaxed text-neutral-800 sm:text-lg">
            <MineableText
              text={question.context}
              sourceTitle={question.skillTag}
            />
          </p>
        </div>
      )}

      <h3 className="text-base font-semibold leading-snug text-neutral-950 sm:text-lg">
        {question.prompt}
      </h3>

      <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer choices">
        {question.choices.map((choice, idx) => {
          const isSelected = selected === choice.id;
          const isCorrectChoice = choice.id === question.answerId;

          let stateStyle =
            "border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/70";
          if (!isChecked && isSelected) {
            stateStyle = "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900";
          } else if (isChecked && isCorrectChoice) {
            stateStyle =
              "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500";
          } else if (isChecked && isSelected && !isCorrectChoice) {
            stateStyle = "border-rose-400 bg-rose-50/70 ring-1 ring-rose-400";
          } else if (isChecked) {
            stateStyle = "border-neutral-200 bg-neutral-50/40 opacity-65";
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
                "flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  !isChecked && isSelected
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : isChecked && isCorrectChoice
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : isChecked && isSelected && !isCorrectChoice
                    ? "border-rose-600 bg-rose-600 text-white"
                    : "border-neutral-300 bg-white text-neutral-600"
                )}
              >
                {LETTERS[idx] ?? idx + 1}
              </span>
              <span className="flex-1 text-sm leading-relaxed text-neutral-800 sm:text-base">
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
