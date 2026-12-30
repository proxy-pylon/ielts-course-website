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
  const { miningEnabled, openMinePopover, savedWordsLower } = useVocab();
  const tokens = useMemo(
    () => (miningEnabled ? tokenizeText(text) : []),
    [miningEnabled, text]
  );

  // Calm normal text by default when Mine Words mode is OFF
  if (!miningEnabled) {
    return <>{text}</>;
  }

  const sentenceSource = fullText ?? text;

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token.isWord) {
          return <span key={idx}>{token.text}</span>;
        }
        const cleaned = cleanWord(token.text);
        const isSaved = savedWordsLower.has(cleaned.toLowerCase());

        const trigger = (el: HTMLElement) => {
          const rect = el.getBoundingClientRect();
          const sentence = extractSentenceAtOffset(
            sentenceSource,
            baseOffset + token.startIndex
          );
          openMinePopover({
            word: cleaned,
            sentence: sentence || sentenceSource,
            sourceTitle,
            anchorRect: {
              top: rect.top,
              bottom: rect.bottom,
              left: rect.left,
              width: rect.width,
            },
          });
        };

        return (
          <span
            key={idx}
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              trigger(e.currentTarget);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                trigger(e.currentTarget);
              }
            }}
            className={cn(
              "cursor-pointer rounded-xs transition-colors hover:bg-neutral-200/80 hover:underline hover:decoration-neutral-500 focus:bg-neutral-200 focus:outline-none dark:hover:bg-neutral-700/80 dark:hover:decoration-neutral-400 dark:focus:bg-neutral-700",
              isSaved &&
                "underline decoration-neutral-400 decoration-dashed underline-offset-4 dark:decoration-neutral-500"
            )}
          >
            {token.text}
          </span>
        );
      })}
    </>
  );
}
