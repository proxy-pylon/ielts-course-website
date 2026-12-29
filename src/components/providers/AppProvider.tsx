"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { progressRepository } from "@/lib/storage/local-storage-repo";
import {
  createEmptyProgressState,
  makeLessonKey,
} from "@/lib/storage/progress-repository";
import {
  migrateGuestToRemote,
  resetRemoteProgress,
  saveRemoteAttempt,
} from "@/lib/storage/supabase-repo";
import {
  calculateRollingSkillLevel,
  getTodayIsoDate,
  updateStreak,
} from "@/lib/engine/mastery";
import type { QuestionAttempt, UserProgressState } from "@/types";

export type SyncStatus = "local" | "syncing" | "synced" | "error";

interface AppContextValue {
  user: User | null;
  authLoading: boolean;
  isConfigured: boolean;
  progress: UserProgressState;
  isLoaded: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  recordAttempt: (attempt: QuestionAttempt) => UserProgressState;
  resetProgress: () => void;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) return err.message;
  if (
    typeof err === "object" &&
    err !== null &&
    "message" in err &&
    typeof (err as { message?: unknown }).message === "string"
  ) {
    return (err as { message: string }).message;
  }
  return fallback;
}

function applyAttemptLocally(
  prev: UserProgressState,
  attempt: QuestionAttempt
): UserProgressState {
  const today = getTodayIsoDate();
  const streak = updateStreak(prev.streakDays, prev.lastActiveDate, today);
  const mergedAttempts = [...prev.attempts, attempt].slice(-1000);
  const key = makeLessonKey(attempt.unitSlug, attempt.lessonSlug);
  const existingLesson = prev.lessons[key];
  const skillAttempts = mergedAttempts.filter(
    (a) =>
      a.unitSlug === attempt.unitSlug && a.lessonSlug === attempt.lessonSlug
  );
  const totalAnswered = (existingLesson?.totalAnswered ?? 0) + 1;
  const totalCorrect =
    (existingLesson?.totalCorrect ?? 0) + (attempt.isCorrect ? 1 : 0);
  const accuracy = Math.round((totalCorrect / totalAnswered) * 100);

  return {
    ...prev,
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    attempts: mergedAttempts,
    lessons: {
      ...prev.lessons,
      [key]: {
        lessonSlug: attempt.lessonSlug,
        unitSlug: attempt.unitSlug,
        mastery: calculateRollingSkillLevel(skillAttempts),
        bestScore: Math.max(existingLesson?.bestScore ?? 0, accuracy),
        attemptsCount: totalAnswered,
        totalAnswered,
        totalCorrect,
        lastPracticedAt: attempt.answeredAt,
      },
    },
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const supabase = createSupabaseBrowserClient();
  const isConfigured = supabase !== null;

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(isConfigured);
  const [progress, setProgress] = useState<UserProgressState>(() =>
    createEmptyProgressState()
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");
  const [syncError, setSyncError] = useState<string | null>(null);

  const userRef = useRef<User | null>(null);
  userRef.current = user;
  const progressRef = useRef<UserProgressState>(progress);
  progressRef.current = progress;

  const loadForUser = useCallback(
    async (signedInUser: User | null) => {
      if (!signedInUser || !supabase) {
        setProgress(progressRepository.load());
        setIsLoaded(true);
        setSyncStatus("local");
        setSyncError(null);
        return;
      }

      setSyncStatus("syncing");
      setSyncError(null);
      try {
        const guestState = progressRepository.load();
        const synced = await migrateGuestToRemote(
          supabase,
          signedInUser.id,
          guestState
        );
        if (guestState.attempts.length > 0) {
          progressRepository.reset();
        }
        setProgress(synced);
        setIsLoaded(true);
        setSyncStatus("synced");
      } catch (err) {
        const message = getErrorMessage(err, "Could not sync with Supabase");
        setSyncStatus("error");
        setSyncError(message);
        setProgress(progressRepository.load());
        setIsLoaded(true);
      }
    },
    [supabase]
  );

  // Initialize auth + subscribe to auth state changes
  useEffect(() => {
    if (!supabase) {
      setProgress(progressRepository.load());
      setIsLoaded(true);
      setAuthLoading(false);
      return;
    }

    let active = true;

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!active) return;
        const currentUser = data.user ?? null;
        setUser(currentUser);
        setAuthLoading(false);
        void loadForUser(currentUser);
      })
      .catch(() => {
        if (!active) return;
        setUser(null);
        setAuthLoading(false);
        void loadForUser(null);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      const nextUser = session?.user ?? null;
      const prevUserId = userRef.current?.id ?? null;
      setUser(nextUser);
      setAuthLoading(false);
      if ((nextUser?.id ?? null) !== prevUserId) {
        void loadForUser(nextUser);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase, loadForUser]);

  // Keep guest state synced across browser tabs
  useEffect(() => {
    return progressRepository.subscribe(() => {
      if (!userRef.current) {
        setProgress(progressRepository.load());
      }
    });
  }, []);

  const recordAttempt = useCallback(
    (attempt: QuestionAttempt): UserProgressState => {
      const currentUser = userRef.current;

      if (!currentUser || !supabase) {
        const updated = progressRepository.recordAttempt(attempt);
        setProgress(updated);
        return updated;
      }

      const optimisticNext = applyAttemptLocally(progressRef.current, attempt);
      progressRef.current = optimisticNext;
      setProgress(optimisticNext);

      setSyncStatus("syncing");
      void saveRemoteAttempt(
        supabase,
        currentUser.id,
        attempt,
        optimisticNext.streakDays,
        optimisticNext.lastActiveDate ?? getTodayIsoDate()
      )
        .then(() => {
          setSyncStatus("synced");
          setSyncError(null);
        })
        .catch((err) => {
          setSyncStatus("error");
          setSyncError(getErrorMessage(err, "Failed to save attempt"));
        });

      return optimisticNext;
    },
    [supabase]
  );

  const resetProgress = useCallback(() => {
    const currentUser = userRef.current;

    if (!currentUser || !supabase) {
      const cleared = progressRepository.reset();
      setProgress(cleared);
      return;
    }

    const empty = createEmptyProgressState(currentUser.id);
    setProgress(empty);
    setSyncStatus("syncing");
    void resetRemoteProgress(supabase, currentUser.id)
      .then(() => {
        setSyncStatus("synced");
        setSyncError(null);
      })
      .catch((err) => {
        setSyncStatus("error");
        setSyncError(getErrorMessage(err, "Failed to reset cloud stats"));
      });
  }, [supabase]);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setUser(null);
    setProgress(progressRepository.load());
    setSyncStatus("local");
    setSyncError(null);
  }, [supabase]);

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        isConfigured,
        progress,
        isLoaded,
        syncStatus,
        syncError,
        recordAttempt,
        resetProgress,
        signOut,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}
