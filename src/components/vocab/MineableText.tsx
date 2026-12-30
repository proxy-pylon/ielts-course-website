"use client";

import { useMemo } from "react";
import { useVocab } from "@/components/providers/VocabProvider";
import {
  cleanWord,
  extractSentenceAtOffset,
  tokenizeText,
} from "@/lib/vocab/mining";
import { cn } from "@/lib/utils";

interface MineableTextProps {
  text: string;
  /** Complete text containing `text`, used when `text` is a slice around an evidence highlight or blank. */
  fullText?: string;
  /** Character offset of `text` inside `fullText`. */
  baseOffset?: number;
  sourceTitle?: string;
}

export function MineableText({
  text,
  fullText,
  baseOffset = 0,
  sourceTitle,
}: MineableTextProps) {
  const { openMineModal, savedWordsLower } = useVocab();
  const tokens = useMemo(() => tokenizeText(text), [text]);
  const sentenceSource = fullText ?? text;

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token.isWord) {
          return <span key={idx}>{token.text}</span>;
        }
        const cleaned = cleanWord(token.text);
        const isSaved = savedWordsLower.has(cleaned.toLowerCase());

        return (
          <span
            key={idx}
            role="button"
            tabIndex={0}
            title={
              isSaved
                ? `"${cleaned}" is in your Word Bank (click to view/edit)`
                : `Click to add "${cleaned}" to your Word Bank`
            }
            onClick={() => {
              const sentence = extractSentenceAtOffset(
                sentenceSource,
                baseOffset + token.startIndex
              );
              openMineModal({
                word: cleaned,
                sentence: sentence || sentenceSource,
                sourceTitle,
              });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const sentence = extractSentenceAtOffset(
                  sentenceSource,
                  baseOffset + token.startIndex
                );
                openMineModal({
                  word: cleaned,
                  sentence: sentence || sentenceSource,
                  sourceTitle,
                });
              }
            }}
            className={cn(
              "cursor-pointer rounded-xs transition-colors hover:bg-amber-200/70 hover:text-slate-950 focus:bg-amber-200/80 focus:outline-none",
              isSaved && "underline decoration-amber-500 decoration-dashed underline-offset-4"
            )}
          >
            {token.text}
          </span>
        );
      })}
    </>
  );
}
