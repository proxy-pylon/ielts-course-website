"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { GoogleSignInButton } from "./GoogleSignInButton";
import { cn } from "@/lib/utils";

export function LoginCard({ initialError }: { initialError?: string }) {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    initialError === "auth_callback_failed"
      ? "Sign-in could not be completed. Please try again."
      : null
  );
  const [notice, setNotice] = useState<string | null>(null);

  if (!supabase) {
    return (
      <div className="mx-auto max-w-md px-4 py-14">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
          <h1 className="text-lg font-bold text-slate-900">
            Accounts not configured
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to{" "}
            <code>.env.local</code> to enable sign-in.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to skills</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    if (mode === "signin") {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      setLoading(false);
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push("/");
      router.refresh();
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setLoading(false);
    if (signUpError) {
      setError(signUpError.message);
      return;
    }
    if (data.session) {
      router.push("/");
      router.refresh();
    } else {
      setNotice("Check your inbox to confirm your email address, then sign in.");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to skills</span>
      </Link>

      <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#141414]">
        <h1 className="font-serif text-2xl font-semibold text-neutral-950 dark:text-white">
          {mode === "signin" ? "Sign in" : "Create account"}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Sync your solved questions, accuracy, and review queue across devices.
        </p>

        {/* Google Sign-In (direct GIS popup when NEXT_PUBLIC_GOOGLE_CLIENT_ID is set) */}
        <GoogleSignInButton
          supabase={supabase}
          disabled={loading}
          onBusyChange={setLoading}
          onError={(msg) => {
            setNotice(null);
            setError(msg);
          }}
          onSuccess={() => {
            router.push("/");
            router.refresh();
          }}
        />

        <div className="my-5 flex items-center gap-3 text-xs text-neutral-400 dark:text-neutral-500">
          <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
          <span>or with email</span>
          <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 rounded-lg bg-neutral-100 p-1 font-sans text-xs font-medium dark:bg-neutral-900">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setError(null);
              setNotice(null);
            }}
            className={cn(
              "cursor-pointer rounded-md py-2 transition-colors",
              mode === "signin"
                ? "bg-white text-neutral-950 shadow-2xs dark:bg-neutral-800 dark:text-white"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
            )}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError(null);
              setNotice(null);
            }}
            className={cn(
              "cursor-pointer rounded-md py-2 transition-colors",
              mode === "signup"
                ? "bg-white text-neutral-950 shadow-2xs dark:bg-neutral-800 dark:text-white"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
            )}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3.5 font-sans">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-neutral-600 dark:text-neutral-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 block w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-900 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300 dark:focus:ring-neutral-800"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-neutral-600 dark:text-neutral-400"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-1 block w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors focus:border-neutral-900 focus:ring-2 focus:ring-neutral-200 dark:border-neutral-700 dark:bg-[#0e0e0e] dark:text-white dark:focus:border-neutral-300 dark:focus:ring-neutral-800"
            />
          </div>

          {error && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
            </p>
          )}

          {notice && (
            <p className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <Mail className="h-4 w-4" />
            <span>
              {loading
                ? "Please wait…"
                : mode === "signin"
                ? "Sign in with Email"
                : "Create Account"}
            </span>
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-neutral-500 dark:text-neutral-400">
          By signing in, you agree to our{" "}
          <Link
            href="/privacy"
            className="font-medium text-neutral-800 underline hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
