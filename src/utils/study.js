import { createId } from './factories.js'

const PRIORITY = { needsPractice: 0, new: 1, good: 2, easy: 3 }

// Cards that need practice come first, then new cards, then the rest.
// Array.sort is stable, so cards with the same status keep their deck order.
export function buildQueue(cards, onlyNeedsPractice = false) {
  const chosen = onlyNeedsPractice ? cards.filter((card) => card.status === 'needsPractice') : cards
  return [...chosen].sort((a, b) => PRIORITY[a.status] - PRIORITY[b.status])
}

export function countRatings(ratings) {
  const counts = { needsPractice: 0, good: 0, easy: 0 }
  for (const { status } of ratings) counts[status] += 1
  return counts
}

export function buildSession(deckId, ratings) {
  const counts = countRatings(ratings)
  const total = ratings.length
  return {
    id: createId(),
    deckId,
    finishedAt: new Date().toISOString(),
    total,
    counts,
    scorePercent: total === 0 ? 0 : Math.round(((counts.good + counts.easy) / total) * 100),
  }
}
