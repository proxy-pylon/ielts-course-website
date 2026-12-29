import type { Question } from "@/types";

export function checkAnswer(question: Question, userAnswer: string): boolean {
  switch (question.type) {
    case "tfng":
      return userAnswer.trim().toUpperCase() === question.answer;
    case "mcq":
      return userAnswer === question.answerId;
    case "cloze":
      return userAnswer.trim() === question.answer.trim();
    case "punctuation":
      return userAnswer === question.answer;
  }
}

export function getCorrectAnswerDisplay(question: Question): string {
  switch (question.type) {
    case "tfng":
      return question.answer;
    case "mcq": {
      const choice = question.choices.find((c) => c.id === question.answerId);
      return choice ? choice.text : question.answerId;
    }
    case "cloze":
      return question.answer;
    case "punctuation": {
      const opt = question.options.find((o) => o.value === question.answer);
      return opt ? opt.label : question.answer;
    }
  }
}

export interface PassageSegment {
  text: string;
  highlighted: boolean;
}

export function getEvidenceSegments(
  passage: string,
  evidenceQuote?: string
): PassageSegment[] {
  if (!evidenceQuote) {
    return [{ text: passage, highlighted: false }];
  }
  const index = passage.indexOf(evidenceQuote);
  if (index === -1) {
    return [{ text: passage, highlighted: false }];
  }
  const segments: PassageSegment[] = [];
  if (index > 0) {
    segments.push({ text: passage.slice(0, index), highlighted: false });
  }
  segments.push({
    text: passage.slice(index, index + evidenceQuote.length),
    highlighted: true,
  });
  const end = index + evidenceQuote.length;
  if (end < passage.length) {
    segments.push({ text: passage.slice(end), highlighted: false });
  }
  return segments;
}

export function formatPunctuatedSentence(
  beforeSlot: string,
  punctuationValue: string,
  afterSlot: string
): string {
  if (!punctuationValue) {
    return `${beforeSlot} ${afterSlot}`;
  }
  if (punctuationValue === "—") {
    return `${beforeSlot} — ${afterSlot}`;
  }
  return `${beforeSlot}${punctuationValue} ${afterSlot}`;
}
