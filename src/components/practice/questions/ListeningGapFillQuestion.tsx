"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Volume2,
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

  // Reset playback cleanly whenever question changes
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

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Hidden native audio element */}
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

      {/* Audio Player Card */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            <Headphones className="h-4 w-4" />
            <span>Listening Audio</span>
          </div>
          <button
            type="button"
            onClick={cycleSpeed}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 tabular-nums hover:border-neutral-400 hover:text-neutral-950"
            title="Change playback speed"
          >
            {speed}x
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => void togglePlay()}
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white transition-colors hover:bg-neutral-800"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" />
            ) : (
              <Play className="ml-0.5 h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void handleReplay()}
            aria-label="Replay from start"
            title="Replay from start"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="relative flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={(e) => handleSeek(parseFloat(e.target.value))}
                aria-label="Audio progress"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-neutral-200 accent-neutral-900"
                style={{
                  background: `linear-gradient(to right, #171717 ${progressPercent}%, #e5e5e5 ${progressPercent}%)`,
                }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-neutral-500 tabular-nums">
              <span>{formatTime(currentTime)}</span>
              <span>{duration > 0 ? formatTime(duration) : "0:00"}</span>
            </div>
          </div>
        </div>

        {audioError && (
          <p className="mt-3 text-xs font-medium text-rose-600">
            Audio file could not be loaded ({question.audioUrl}).
          </p>
        )}
      </div>

      {/* IELTS Form Completion Card */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
        <p className="text-xs font-semibold tracking-wide text-neutral-500 uppercase">
          {question.prompt}
        </p>
        <p className="mt-1.5 text-sm leading-snug text-neutral-600">
          Write{" "}
          <strong className="font-semibold text-neutral-950">
            {question.wordLimit}
          </strong>{" "}
          for your answer.
        </p>

        <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/70">
          <div className="border-b border-neutral-200/80 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950">
            {question.contextTitle}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-5 text-base text-neutral-950 sm:px-5">
            <span className="min-w-32 text-sm font-medium text-neutral-600">
              {question.fieldLabel}
            </span>
            <div className="flex flex-wrap items-center gap-1.5 font-serif text-base sm:text-lg">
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
                  "inline-block w-48 rounded-lg border-2 bg-white px-3 py-1.5 font-sans text-sm font-semibold tracking-wide outline-none transition-colors sm:w-56 sm:text-base",
                  !isChecked &&
                    "border-neutral-300 text-neutral-950 focus:border-neutral-900 focus:ring-2 focus:ring-neutral-200",
                  isChecked &&
                    isCorrect &&
                    "border-emerald-500 bg-emerald-50 text-emerald-900",
                  isChecked &&
                    !isCorrect &&
                    "border-rose-400 bg-rose-50 text-rose-900 line-through"
                )}
              />
              {isChecked && !isCorrect && (
                <span className="inline-block rounded-lg border border-emerald-500 bg-emerald-100 px-2.5 py-1 font-sans text-sm font-semibold tracking-wide text-emerald-900 sm:text-base">
                  {question.acceptedAnswers[0]}
                </span>
              )}
              {question.afterBlank && <span>{question.afterBlank}</span>}
            </div>
          </div>
        </div>

        {isChecked && (
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700">Exact spelling match</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-600" />
                <span className="text-rose-700">
                  Correct spelling: {question.acceptedAnswers[0]}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Post-Check Audio Transcript */}
      {isChecked && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            <Volume2 className="h-4 w-4 text-neutral-500" />
            <span>Audio Transcript</span>
          </div>
          <div className="mt-3 whitespace-pre-line font-serif text-[15px] leading-[1.85] text-neutral-800 sm:text-[16px]">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-slate-900 ring-1 ring-emerald-300/80"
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
