import type { VocabCard } from "@/lib/schemas/vocab";

export type VocabRating = "bad" | "okay" | "good";

const STRENGTH_WEIGHTS: Record<number, number> = {
  0: 24,
  1: 10,
  2: 5,
  3: 1.5,
  4: 0.7,
  5: 0.3,
};

export function applyVocabRating(
  card: VocabCard,
  rating: VocabRating,
  nowIso = new Date().toISOString()
): VocabCard {
  const current = card.strength ?? 0;
  let nextStrength: number;

  if (rating === "bad") {
    nextStrength = 0;
  } else if (rating === "okay") {
    nextStrength = current === 0 ? 1 : current >= 4 ? 2 : Math.min(2, current);
  } else {
    nextStrength = current === 0 ? 3 : Math.min(5, current + 1);
  }

  return {
    ...card,
    strength: nextStrength,
    reviewCount: (card.reviewCount ?? 0) + 1,
    lastReviewedAt: nowIso,
  };
}

function reviewedTimestamp(card: VocabCard): number {
  if (!card.lastReviewedAt) return 0;
  const parsed = Date.parse(card.lastReviewedAt);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function sortWeakestFirst(cards: VocabCard[]): VocabCard[] {
  return [...cards].sort((a, b) => {
    const strengthDiff = (a.strength ?? 0) - (b.strength ?? 0);
    if (strengthDiff !== 0) return strengthDiff;
    const reviewedDiff = reviewedTimestamp(a) - reviewedTimestamp(b);
    if (reviewedDiff !== 0) return reviewedDiff;
    return a.createdAt < b.createdAt ? 1 : -1;
  });
}

/**
 * Endless adaptive flashcard selector with no daily cap.
 * Weakest cards (strength 0 = new / rated Bad) come first and reappear far more
 * frequently; strong cards (rated Good) fade toward the back while still
 * surfacing occasionally for retention.
 */
export function pickNextVocabCard(
  cards: VocabCard[],
  recentIds: string[],
  random: () => number = Math.random
): VocabCard | null {
  if (cards.length === 0) return null;
  if (cards.length === 1) return cards[0];

  // Very first card in a session: always start with the strictly weakest card
  if (recentIds.length === 0) {
    return sortWeakestFirst(cards)[0];
  }

  // Keep a small cooldown so a card rated "Bad" returns after ~2 other cards,
  // never immediately back-to-back unless there are very few cards.
  const cooldown = Math.min(2, cards.length - 1);
  const blocked = new Set(recentIds.slice(-cooldown));
  let eligible = cards.filter((c) => !blocked.has(c.id));
  if (eligible.length === 0) {
    const lastId = recentIds[recentIds.length - 1];
    eligible = cards.filter((c) => c.id !== lastId);
  }
  if (eligible.length === 0) {
    eligible = cards;
  }

  // Strongly prioritize eligible weakest (strength 0) cards oldest-reviewed first
  const weakestEligible = eligible.filter((c) => (c.strength ?? 0) === 0);
  if (weakestEligible.length > 0 && random() < 0.85) {
    return sortWeakestFirst(weakestEligible)[0];
  }

  // Weighted random selection heavily favoring weaker + less-recently-reviewed cards
  const orderedByAge = [...eligible].sort(
    (a, b) => reviewedTimestamp(a) - reviewedTimestamp(b)
  );
  const ageRank = new Map<string, number>();
  orderedByAge.forEach((c, idx) => ageRank.set(c.id, idx));

  const weighted = eligible.map((card) => {
    const base = STRENGTH_WEIGHTS[card.strength ?? 0] ?? 1;
    // Older-reviewed cards get up to 1.4x boost
    const rank = ageRank.get(card.id) ?? 0;
    const ageFactor =
      eligible.length > 1
        ? 1 + 0.4 * (1 - rank / (eligible.length - 1))
        : 1;
    return { card, weight: base * ageFactor };
  });

  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  let target = random() * totalWeight;
  for (const item of weighted) {
    target -= item.weight;
    if (target <= 0) return item.card;
  }
  return weighted[weighted.length - 1].card;
}

export function getStrengthLabel(card: VocabCard): "Weak" | "Okay" | "Good" {
  const s = card.strength ?? 0;
  if (s <= 0) return "Weak";
  if (s <= 2) return "Okay";
  return "Good";
}
