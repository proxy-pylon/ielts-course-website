import { z } from "zod";

export const UnitSlugSchema = z.enum([
  "listening",
  "reading",
  "writing",
  "speaking",
  "grammar",
  "vocabulary",
]);

const LEGACY_UNIT_SLUG_MAP: Record<string, z.infer<typeof UnitSlugSchema>> = {
  "reading-tfng": "reading",
  "linking-words": "writing",
  punctuation: "grammar",
};

export function normalizeUnitSlug(
  raw: string
): z.infer<typeof UnitSlugSchema> | null {
  const mapped = LEGACY_UNIT_SLUG_MAP[raw] ?? raw;
  const parsed = UnitSlugSchema.safeParse(mapped);
  return parsed.success ? parsed.data : null;
}

export const NormalizedUnitSlugSchema = z.preprocess(
  (val) => (typeof val === "string" ? LEGACY_UNIT_SLUG_MAP[val] ?? val : val),
  UnitSlugSchema
);

export const DifficultySchema = z.enum(["foundation", "band-7", "band-8-plus"]);

const BaseQuestionSchema = z.object({
  id: z.string().min(1),
  prompt: z.string().min(1),
  difficulty: DifficultySchema,
  skillTag: z.string().min(1),
  hints: z.array(z.string().min(1)).min(1),
  explanation: z.string().min(1),
});

export const TfngAnswerSchema = z.enum([
  "TRUE",
  "FALSE",
  "NOT GIVEN",
  "YES",
  "NO",
]);

export const TfngQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("tfng"),
  mode: z.enum(["tfng", "ynng"]),
  passageTitle: z.string().min(1),
  passage: z.string().min(20),
  evidenceQuote: z.string().optional(),
  answer: TfngAnswerSchema,
}).superRefine((val, ctx) => {
  const validAnswers =
    val.mode === "tfng"
      ? ["TRUE", "FALSE", "NOT GIVEN"]
      : ["YES", "NO", "NOT GIVEN"];
  if (!validAnswers.includes(val.answer)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Answer "${val.answer}" is invalid for mode "${val.mode}"`,
      path: ["answer"],
    });
  }
  if (val.evidenceQuote && !val.passage.includes(val.evidenceQuote)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `evidenceQuote must appear verbatim inside passage for question "${val.id}"`,
      path: ["evidenceQuote"],
    });
  }
});

export const McqQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("mcq"),
  context: z.string().optional(),
  choices: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
      })
    )
    .min(3)
    .max(5),
  answerId: z.string().min(1),
}).superRefine((val, ctx) => {
  if (!val.choices.some((c) => c.id === val.answerId)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `answerId "${val.answerId}" must match one of the choices`,
      path: ["answerId"],
    });
  }
});

export const ClozeQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("cloze"),
  beforeBlank: z.string(),
  afterBlank: z.string(),
  options: z.array(z.string().min(1)).min(3).max(5),
  answer: z.string().min(1),
}).superRefine((val, ctx) => {
  if (!val.options.includes(val.answer)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `answer "${val.answer}" must be listed in options`,
      path: ["answer"],
    });
  }
});

export const PunctuationQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("punctuation"),
  beforeSlot: z.string().min(1),
  afterSlot: z.string().min(1),
  options: z
    .array(
      z.object({
        value: z.string(),
        label: z.string().min(1),
      })
    )
    .min(3)
    .max(5),
  answer: z.string(),
}).superRefine((val, ctx) => {
  if (!val.options.some((o) => o.value === val.answer)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `answer "${val.answer}" must match one of the option values`,
      path: ["answer"],
    });
  }
});

export const SentenceCompletionQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("sentence-completion"),
  passageTitle: z.string().min(1),
  passage: z.string().min(20),
  wordLimit: z.string().min(1),
  beforeBlank: z.string(),
  afterBlank: z.string(),
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  evidenceQuote: z.string().optional(),
}).superRefine((val, ctx) => {
  if (val.evidenceQuote && !val.passage.includes(val.evidenceQuote)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `evidenceQuote must appear verbatim inside passage for question "${val.id}"`,
      path: ["evidenceQuote"],
    });
  }
});

export const MatchingHeadingsQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("matching-headings"),
  passageTitle: z.string().min(1),
  paragraphLabel: z.string().min(1),
  paragraph: z.string().min(20),
  headings: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
      })
    )
    .min(4)
    .max(6),
  answerId: z.string().min(1),
  evidenceQuote: z.string().optional(),
}).superRefine((val, ctx) => {
  if (!val.headings.some((h) => h.id === val.answerId)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `answerId "${val.answerId}" must match one of the headings`,
      path: ["answerId"],
    });
  }
  if (val.evidenceQuote && !val.paragraph.includes(val.evidenceQuote)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `evidenceQuote must appear verbatim inside paragraph for question "${val.id}"`,
      path: ["evidenceQuote"],
    });
  }
});

export const ReadingMcqQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("reading-mcq"),
  passageTitle: z.string().min(1),
  passage: z.string().min(20),
  evidenceQuote: z.string().optional(),
  choices: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
      })
    )
    .length(4),
  answerId: z.string().min(1),
}).superRefine((val, ctx) => {
  if (!val.choices.some((c) => c.id === val.answerId)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `answerId "${val.answerId}" must match one of the choices`,
      path: ["answerId"],
    });
  }
  if (val.evidenceQuote && !val.passage.includes(val.evidenceQuote)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `evidenceQuote must appear verbatim inside passage for question "${val.id}"`,
      path: ["evidenceQuote"],
    });
  }
});

export const ListeningGapFillQuestionSchema = BaseQuestionSchema.extend({
  type: z.literal("listening-gapfill"),
  audioUrl: z.string().min(1),
  contextTitle: z.string().min(1),
  wordLimit: z.string().min(1),
  fieldLabel: z.string().min(1),
  beforeBlank: z.string(),
  afterBlank: z.string(),
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  transcript: z.string().min(10),
  evidenceQuote: z.string().optional(),
}).superRefine((val, ctx) => {
  if (val.evidenceQuote && !val.transcript.includes(val.evidenceQuote)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `evidenceQuote must appear verbatim inside transcript for question "${val.id}"`,
      path: ["evidenceQuote"],
    });
  }
});

export const QuestionSchema = z.union([
  TfngQuestionSchema,
  McqQuestionSchema,
  ClozeQuestionSchema,
  PunctuationQuestionSchema,
  SentenceCompletionQuestionSchema,
  MatchingHeadingsQuestionSchema,
  ReadingMcqQuestionSchema,
  ListeningGapFillQuestionSchema,
]);

export const LessonSchema = z.object({
  slug: z.string().min(1),
  unitSlug: UnitSlugSchema,
  title: z.string().min(1),
  studyTip: z.object({
    title: z.string().min(1),
    bullets: z.array(z.string().min(1)).min(2),
  }),
  questions: z.array(QuestionSchema).min(3),
});

export const UnitMetadataSchema = z.object({
  slug: UnitSlugSchema,
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  accent: z.enum(["blue", "emerald", "amber", "violet", "rose", "sky"]),
  icon: z.enum([
    "headphones",
    "book-open",
    "pen-tool",
    "mic",
    "sparkles",
    "library",
  ]),
  comingSoon: z.boolean().optional(),
});
