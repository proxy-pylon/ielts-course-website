import { CheckCircle2, XCircle } from "lucide-react";
import { PassagePane } from "../PassagePane";
import { cn } from "@/lib/utils";
import type { TfngQuestion as TfngQuestionType } from "@/types";

interface TfngQuestionProps {
  question: TfngQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (value: string) => void;
}

const TFNG_OPTIONS = [
  {
    value: "TRUE",
    description: "The statement agrees with the information in the text.",
  },
  {
    value: "FALSE",
    description: "The statement contradicts the information in the text.",
  },
  {
    value: "NOT GIVEN",
    description: "There is no information on this in the text.",
  },
] as const;

const YNNG_OPTIONS = [
  {
    value: "YES",
    description: "The statement agrees with the claims or views of the writer.",
  },
  {
    value: "NO",
    description: "The statement contradicts the claims or views of the writer.",
  },
  {
    value: "NOT GIVEN",
    description: "It is impossible to say what the writer thinks about this.",
  },
] as const;

export function TfngQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: TfngQuestionProps) {
  const options = question.mode === "tfng" ? TFNG_OPTIONS : YNNG_OPTIONS;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <PassagePane question={question} showEvidence={isChecked} />
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 lg:col-span-5 dark:border-neutral-800 dark:bg-[#141414]">
        <div>
          <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
            {question.mode === "tfng"
              ? "Does this statement agree with the passage?"
              : "Does this statement agree with the writer's views?"}
          </p>

          <blockquote className="mt-4 border-l-2 border-neutral-900 pl-4 text-base font-medium leading-relaxed text-neutral-950 dark:border-neutral-200 dark:text-white">
            {question.prompt}
          </blockquote>

          <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Answer choices">
            {options.map((opt) => {
              const isSelected = selected === opt.value;
              const isCorrectOption = opt.value === question.answer;

              let stateStyle =
                "border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/70 dark:border-neutral-800 dark:bg-[#141414] dark:hover:border-neutral-600 dark:hover:bg-neutral-900";
              if (!isChecked && isSelected) {
                stateStyle =
                  "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900 dark:border-neutral-200 dark:bg-neutral-900 dark:ring-neutral-200";
              } else if (isChecked && isCorrectOption) {
                stateStyle =
                  "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40 dark:ring-emerald-600";
              } else if (isChecked && isSelected && !isCorrectOption) {
                stateStyle =
                  "border-rose-400 bg-rose-50/70 ring-1 ring-rose-400 dark:border-rose-600 dark:bg-rose-950/40 dark:ring-rose-600";
              } else if (isChecked) {
                stateStyle =
                  "border-neutral-200 bg-neutral-50/40 opacity-65 dark:border-neutral-800 dark:bg-neutral-900/40";
              }

              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isChecked}
                  onClick={() => onSelect(opt.value)}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-left transition-all",
                    stateStyle,
                    !isChecked && "cursor-pointer"
                  )}
                >
                  <div>
                    <span className="block text-sm font-bold tracking-wide text-neutral-950 dark:text-white">
                      {opt.value}
                    </span>
                    <span className="mt-0.5 block text-xs text-neutral-500 dark:text-neutral-400">
                      {opt.description}
                    </span>
                  </div>
                  {isChecked && isCorrectOption && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {isChecked && isSelected && !isCorrectOption && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
