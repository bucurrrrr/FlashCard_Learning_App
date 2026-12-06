export const MAX_SESSIONS_PER_DECK = 10

export const initialState = { decks: [], sessions: [] }

function updateDeck(state, deckId, change) {
  return {
    ...state,
    decks: state.decks.map((deck) => (deck.id === deckId ? change(deck) : deck)),
  }
}

export function decksReducer(state, action) {
  switch (action.type) {
    case 'IMPORT_DECKS':
      return { ...state, decks: [...state.decks, ...action.decks] }

    case 'ADD_DECK':
      return { ...state, decks: [...state.decks, action.deck] }

    case 'UPDATE_DECK':
      return updateDeck(state, action.deckId, (deck) => ({
        ...deck,
        title: action.title,
        description: action.description,
      }))

    case 'DELETE_DECK':
      return {
        decks: state.decks.filter((deck) => deck.id !== action.deckId),
        sessions: state.sessions.filter((s) => s.deckId !== action.deckId),
      }

    case 'ADD_CARD':
      return updateDeck(state, action.deckId, (deck) => ({
        ...deck,
        cards: [...deck.cards, action.card],
      }))

    case 'UPDATE_CARD':
      return updateDeck(state, action.deckId, (deck) => ({
        ...deck,
        cards: deck.cards.map((card) =>
          card.id === action.cardId ? { ...card, front: action.front, back: action.back } : card,
        ),
      }))

    case 'DELETE_CARD':
      return updateDeck(state, action.deckId, (deck) => ({
        ...deck,
        cards: deck.cards.filter((card) => card.id !== action.cardId),
      }))

    case 'RATE_CARD':
      return updateDeck(state, action.deckId, (deck) => ({
        ...deck,
        cards: deck.cards.map((card) =>
          card.id === action.cardId
            ? { ...card, status: action.status, lastReviewedAt: action.reviewedAt }
            : card,
        ),
      }))

    case 'SAVE_SESSION': {
      const others = state.sessions.filter((s) => s.deckId !== action.session.deckId)
      const sameDeck = state.sessions.filter((s) => s.deckId === action.session.deckId)
      const recent = [...sameDeck, action.session].slice(-MAX_SESSIONS_PER_DECK)
      return { ...state, sessions: [...others, ...recent] }
    }

    default:
      return state
  }
}
