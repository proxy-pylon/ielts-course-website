import { z } from "zod";

export const VocabCardSchema = z.object({
  id: z.string().min(1),
  word: z.string().min(1),
  sentence: z.string().min(1),
  meaning: z.string().min(1),
  partOfSpeech: z.string().optional(),
  note: z.string().optional(),
  sourceTitle: z.string().optional(),
  createdAt: z.string().min(1),
});

export type VocabCard = z.infer<typeof VocabCardSchema>;
