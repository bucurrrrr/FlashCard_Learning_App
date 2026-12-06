// Small helpers that build new decks and cards, so the reducer can stay pure.

export function createId() {
  return crypto.randomUUID()
}

export function createCard({ front, back }) {
  return {
    id: createId(),
    front: front.trim(),
    back: back.trim(),
    status: 'new',
    lastReviewedAt: null,
  }
}

export function createDeck({ title, description = '', cards = [] }) {
  return {
    id: createId(),
    title: title.trim(),
    description: description.trim(),
    createdAt: new Date().toISOString(),
    cards: cards.map(createCard),
  }
}
