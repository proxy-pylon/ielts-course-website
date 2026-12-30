"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { checkAnswer, getEvidenceSegments } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { ListeningGapFillQuestion as ListeningGapFillQuestionType } from "@/types";

interface ListeningGapFillQuestionProps {
  question: ListeningGapFillQuestionType;
  value: string;
  isChecked: boolean;
  onChange: (value: string) => void;
}

const SPEED_OPTIONS = [0.85, 1, 1.15] as const;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ListeningGapFillQuestion({
  question,
  value,
  isChecked,
  onChange,
}: ListeningGapFillQuestionProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.playbackRate = speed;
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(false);
  }, [question.id, question.audioUrl, speed]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.playbackRate = speed;
        await audio.play();
        setIsPlaying(true);
        setAudioError(false);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleReplay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTime(0);
    try {
      audio.playbackRate = speed;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(speed);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setSpeed(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  };

  const isCorrect = isChecked ? checkAnswer(question, value) : false;

  const segments = isChecked
    ? getEvidenceSegments(question.transcript, question.evidenceQuote)
    : [{ text: question.transcript, highlighted: false }];

  let offset = 0;
  const segmentsWithOffsets = segments.map((seg) => {
    const start = offset;
    offset += seg.text.length;
    return { ...seg, start };
  });

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <audio
        ref={audioRef}
        src={question.audioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onError={() => {
          setIsPlaying(false);
          setAudioError(true);
        }}
      />

      {/* Compact 1-Row Audio Bar */}
      <div className="rounded-xl border border-neutral-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-[#141414]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void togglePlay()}
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="ml-0.5 h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void handleReplay()}
            aria-label="Replay from start"
            title="Replay from start"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <span className="w-9 shrink-0 text-right text-xs font-medium text-neutral-500 tabular-nums dark:text-neutral-400">
            {formatTime(currentTime)}
          </span>

          <div className="min-w-0 flex-1">
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(parseFloat(e.target.value))}
              aria-label="Audio progress"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-neutral-900 dark:accent-neutral-100"
              style={{
                background: `linear-gradient(to right, var(--slider-fill) ${progressPercent}%, var(--slider-track) ${progressPercent}%)`,
              }}
            />
          </div>

          <span className="w-9 shrink-0 text-xs font-medium text-neutral-400 tabular-nums dark:text-neutral-500">
            {duration > 0 ? formatTime(duration) : "0:00"}
          </span>

          <button
            type="button"
            onClick={cycleSpeed}
            className="shrink-0 cursor-pointer rounded-md border border-neutral-200 px-2 py-1 text-xs font-medium text-neutral-600 tabular-nums transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
            title="Change playback speed"
          >
            {speed}x
          </button>
        </div>

        {audioError && (
          <p className="mt-2.5 text-xs font-medium text-rose-600 dark:text-rose-400">
            Audio file could not be loaded ({question.audioUrl}).
          </p>
        )}
      </div>

      {/* IELTS Form Completion Card */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#141414]">
        <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
          {question.prompt}
        </p>
        <p className="mt-1.5 text-sm leading-snug text-neutral-600 dark:text-neutral-400">
          Write{" "}
          <strong className="font-semibold text-neutral-950 dark:text-white">
            {question.wordLimit}
          </strong>{" "}
          for your answer.
        </p>

        <div className="mt-5 border-t border-neutral-100 pt-5 dark:border-neutral-800/80">
          <p className="text-base font-semibold text-neutral-950 dark:text-white">
            {question.contextTitle}
          </p>

          {question.fieldLabel.trim().endsWith(":") ? (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-neutral-950 dark:text-neutral-100">
              <span className="min-w-32 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {question.fieldLabel}
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-base">
                {question.beforeBlank && <span>{question.beforeBlank}</span>}
                <input
                  type="text"
                  disabled={isChecked}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="Type spelling…"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label={question.fieldLabel}
                  className={cn(
                    "inline-block w-48 rounded-lg border-2 bg-white px-3 py-1.5 text-sm font-semibold tracking-wide outline-none transition-colors sm:w-56 sm:text-base dark:bg-[#0e0e0e]",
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
                  <span className="inline-block rounded-lg border border-emerald-500 bg-emerald-100 px-2.5 py-1 text-sm font-semibold tracking-wide text-emerald-900 sm:text-base dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200">
                    {question.acceptedAnswers[0]}
                  </span>
                )}
                {question.afterBlank && <span>{question.afterBlank}</span>}
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {question.fieldLabel && (
                <p className="text-xs font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
                  {question.fieldLabel}
                </p>
              )}
              <div className="flex items-start gap-2.5 text-base leading-[2.1] text-neutral-950 dark:text-neutral-100">
                <span
                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
                  aria-hidden="true"
                />
                <p className="flex-1">
                  {question.beforeBlank && (
                    <span>{question.beforeBlank} </span>
                  )}
                  <input
                    type="text"
                    disabled={isChecked}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Type answer…"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    aria-label={question.fieldLabel || "Fill in the blank"}
                    className={cn(
                      "mx-1 inline-block w-40 rounded-lg border-2 bg-white px-2.5 py-1 text-sm font-semibold outline-none transition-colors sm:w-44 sm:text-base dark:bg-[#0e0e0e]",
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
                    <span className="ml-1 inline-block rounded-lg border border-emerald-500 bg-emerald-100 px-2.5 py-0.5 text-sm font-semibold text-emerald-900 sm:text-base dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200">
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
            </div>
          )}
        </div>

        {isChecked && (
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-300">
                  Exact spelling match
                </span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                <span className="text-rose-700 dark:text-rose-300">
                  Correct spelling: {question.acceptedAnswers[0]}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Post-Check Audio Transcript */}
      {isChecked && (
        <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#141414]">
          <p className="border-b border-neutral-100 pb-3 text-xs font-medium tracking-wide text-neutral-400 uppercase dark:border-neutral-800/80 dark:text-neutral-500">
            Audio Transcript
          </p>
          <div className="mt-3 whitespace-pre-line text-[15px] leading-[1.8] text-neutral-800 dark:text-neutral-200">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-neutral-950 ring-1 ring-emerald-300/80 dark:bg-emerald-900/60 dark:text-emerald-50 dark:ring-emerald-700/80"
                >
                  <MineableText
                    text={seg.text}
                    fullText={question.transcript}
                    baseOffset={seg.start}
                    sourceTitle={question.contextTitle}
                  />
                </mark>
              ) : (
                <span key={idx}>
                  <MineableText
                    text={seg.text}
                    fullText={question.transcript}
                    baseOffset={seg.start}
                    sourceTitle={question.contextTitle}
                  />
                </span>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
