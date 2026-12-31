"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import type { SupabaseClient } from "@supabase/supabase-js";
import { generateGoogleNoncePair } from "@/lib/auth/google-nonce";
import type { GoogleCredentialResponse } from "@/types/google-gsi";

interface GoogleSignInButtonProps {
  supabase: SupabaseClient;
  disabled?: boolean;
  onSuccess: () => void;
  onError: (message: string) => void;
  onBusyChange?: (busy: boolean) => void;
}

export function GoogleSignInButton({
  supabase,
  disabled = false,
  onSuccess,
  onError,
  onBusyChange,
}: GoogleSignInButtonProps) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const buttonContainerRef = useRef<HTMLDivElement | null>(null);
  const [scriptReady, setScriptReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.google?.accounts?.id)
  );
  const [gisFailed, setGisFailed] = useState(false);

  const callbacksRef = useRef({ onSuccess, onError, onBusyChange });
  callbacksRef.current = { onSuccess, onError, onBusyChange };

  useEffect(() => {
    if (!clientId || !scriptReady || gisFailed) return;
    const container = buttonContainerRef.current;
    const gsi = window.google?.accounts?.id;
    if (!container || !gsi) return;

    let cancelled = false;

    void generateGoogleNoncePair()
      .then(({ rawNonce, hashedNonce }) => {
        if (cancelled || !buttonContainerRef.current) return;

        gsi.initialize({
          client_id: clientId,
          nonce: hashedNonce,
          ux_mode: "popup",
          callback: async (response: GoogleCredentialResponse) => {
            if (!response.credential) {
              callbacksRef.current.onError(
                "Google did not return a sign-in credential. Please try again."
              );
              return;
            }
            callbacksRef.current.onBusyChange?.(true);
            const { error } = await supabase.auth.signInWithIdToken({
              provider: "google",
              token: response.credential,
              nonce: rawNonce,
            });
            callbacksRef.current.onBusyChange?.(false);
            if (error) {
              callbacksRef.current.onError(error.message);
              return;
            }
            callbacksRef.current.onSuccess();
          },
        });

        buttonContainerRef.current.innerHTML = "";
        const width = Math.min(
          Math.max(buttonContainerRef.current.offsetWidth || 320, 240),
          400
        );
        gsi.renderButton(buttonContainerRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          logo_alignment: "center",
          width,
        });
      })
      .catch(() => {
        if (!cancelled) setGisFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [clientId, scriptReady, gisFailed, supabase]);

  const handleFallbackOAuth = async () => {
    onBusyChange?.(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      onError(error.message);
      onBusyChange?.(false);
    }
  };

  if (clientId && !gisFailed) {
    return (
      <div className="mt-5">
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
          onLoad={() => setScriptReady(true)}
          onError={() => setGisFailed(true)}
        />
        <div
          ref={buttonContainerRef}
          className={
            disabled
              ? "pointer-events-none flex min-h-11 w-full items-center justify-center opacity-60"
              : "flex min-h-11 w-full items-center justify-center"
          }
        >
          {!scriptReady && (
            <div className="h-10 w-full animate-pulse border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900" />
          )}
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleFallbackOAuth}
      className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2.5 border border-neutral-300 bg-white px-4 py-2.5 font-sans text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-60 dark:border-neutral-700 dark:bg-[#0d0d0d] dark:text-neutral-200 dark:hover:border-neutral-300 dark:hover:text-white"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.3A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.3V6.6H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4-3.1z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
        />
      </svg>
      <span>Continue with Google</span>
    </button>
  );
}
