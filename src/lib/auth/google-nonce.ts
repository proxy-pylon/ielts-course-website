/**
 * Generates a raw nonce (sent to Supabase signInWithIdToken) and its SHA-256
 * hex digest (passed to Google Identity Services initialize).
 * Supabase hashes the raw nonce and checks that it matches Google's ID token.
 */
export async function generateGoogleNoncePair(): Promise<{
  rawNonce: string;
  hashedNonce: string;
}> {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const rawNonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(
    ""
  );

  const encoded = new TextEncoder().encode(rawNonce);
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
  const hashedNonce = Array.from(new Uint8Array(hashBuffer), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("");

  return { rawNonce, hashedNonce };
}
