import { createDeck } from './factories.js'

function isValidCard(card) {
  return (
    card &&
    typeof card.front === 'string' &&
    typeof card.back === 'string' &&
    card.front.trim() !== '' &&
    card.back.trim() !== ''
  )
}

function isValidDeck(deck) {
  return (
    deck &&
    typeof deck.title === 'string' &&
    deck.title.trim() !== '' &&
    Array.isArray(deck.cards) &&
    deck.cards.every(isValidCard)
  )
}

export function prepareImport(rawDecks, existingDecks) {
  if (!Array.isArray(rawDecks) || !rawDecks.every(isValidDeck)) {
    throw new Error('The import file is not valid.')
  }
  const existingTitles = new Set(existingDecks.map((d) => d.title.trim().toLowerCase()))
  const toAdd = []
  const skipped = []
  for (const raw of rawDecks) {
    if (existingTitles.has(raw.title.trim().toLowerCase())) {
      skipped.push(raw.title)
    } else {
      toAdd.push(createDeck(raw))
    }
  }
  return { toAdd, skipped }
}
