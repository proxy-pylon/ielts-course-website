import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — IELTS Daily",
  description: "How IELTS Daily stores and handles your account and study progress.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.11em] text-neutral-500 uppercase transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to skills</span>
      </Link>

      <article className="mt-6 border-t-2 border-neutral-950 pt-6 dark:border-neutral-200">
        <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-1.5 font-sans text-[11px] font-medium tracking-[0.08em] text-neutral-500 uppercase dark:text-neutral-400">
          Last updated: December 29, 2026
        </p>

        <div className="mt-7 space-y-6 text-[15px] leading-[1.75] text-neutral-800 dark:text-neutral-300 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-neutral-950 dark:[&_h2]:text-white">
          <section>
            <h2 className="text-base font-bold text-slate-900">
              1. Practicing Without an Account (Guest Mode)
            </h2>
            <p className="mt-1.5">
              You can use IELTS Daily without signing in. In guest mode, your
              answers, rolling accuracy, streaks, and missed questions are stored
              only in your browser&apos;s <code>localStorage</code> and are not
              sent to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              2. Information We Store When You Sign In
            </h2>
            <p className="mt-1.5">
              If you choose to create an account or sign in with Google or email,
              we store the following data in our database (powered by Supabase):
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Account details:</strong> your email address, sign-in
                provider (email or Google), account creation time, last sign-in
                time, and—if you use Google sign-in—your Google display name and
                profile picture URL.
              </li>
              <li>
                <strong>Practice progress &amp; Word Bank:</strong> each
                question you answer (question ID, skill category, whether your
                answer was correct, whether you used a hint, and timestamp),
                your daily practice streak, and any vocabulary flashcards you
                save to your Word Bank (word, sentence, meaning, and notes).
              </li>
            </ul>
            <p className="mt-2">
              We never have access to your password. Authentication is handled
              directly by Supabase Auth and Google OAuth.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              3. How We Use Your Data
            </h2>
            <p className="mt-1.5">
              Your data is used solely to sync your practice history across
              devices, compute your accuracy and streaks, power your missed
              questions review queue, and improve the practice questions. We do
              not sell your personal information or share it with advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              4. Data Access &amp; Security
            </h2>
            <p className="mt-1.5">
              Database tables are protected with Row-Level Security so signed-in
              users can only read and modify their own practice records. The site
              administrator has access to stored account emails and practice
              progress through the Supabase dashboard for platform maintenance
              and student support.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-slate-900">
              5. Deleting Your Progress or Account
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                <strong>Reset practice data:</strong> You can delete all of your
                saved question attempts and streaks at any time by clicking{" "}
                <strong>Reset stats</strong> at the bottom of the home page.
              </li>
              <li>
                <strong>Delete your account:</strong> To permanently remove your
                account and email address from authentication records, contact
                the site administrator—deleting an account automatically cascades
                and removes all associated practice records.
              </li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
