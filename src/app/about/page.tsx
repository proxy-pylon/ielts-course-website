import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "About — IELTS Daily",
  description:
    "About IELTS Daily, created by Adilet Akimshe for IELTS students.",
};

export default function AboutPage() {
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
          About
        </h1>

        <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-neutral-800 sm:text-base dark:text-neutral-300">
          <p>Hi!,</p>

          <p>
            My name is Adilet Akimshe, and I want to thank you for using my
            website. I hope it&apos;s useful for you and I wish you get the
            score for which you are working so hard!
          </p>

          <p>
            This platform is just a mini-tool that I use with my IELTS students
            to practice some simple concepts. Reviewing grammar and vocab on the
            lessons wastes valuable time, so I thought &ldquo;maybe I can
            redirect them to some platform for the simple drills and focus on
            harder concepts on my lessons&rdquo;. And voila, here&apos;s how
            this site was born!
          </p>

          <p>
            I use AI systems to generate questions, but I always review them
            first before publishing. Nonetheless if you spot a mistake or have a
            suggestion for improvement, please let me know. In any case, I would
            be very happy to chat with you about anything! Feel free to contact
            me at{" "}
            <a
              href="https://t.me/akadilet"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950 dark:text-white dark:decoration-neutral-600 dark:hover:decoration-white"
            >
              t.me/akadilet
            </a>
            .
          </p>

          <p className="pt-2">
            With love,
            <br />
            <span className="font-semibold text-neutral-950 dark:text-white">
              Adilet
            </span>
          </p>
        </div>

        <p className="mt-8 border-t border-neutral-100 pt-4 text-xs leading-relaxed text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
          IELTS is a registered trademark of University of Cambridge, the
          British Council, and IDP Education Australia. This website is an
          independent practice tool and is not affiliated with or endorsed by
          those organisations.
        </p>
      </article>
    </div>
  );
}
