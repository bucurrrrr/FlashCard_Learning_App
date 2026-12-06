// State of one study session: the queue of cards, where we are, and the ratings so far.
export function createStudyState(cards) {
  return {
    // a copy of the cards, so editing the deck during a session does not change it
    queue: cards.map(({ id, front, back }) => ({ id, front, back })),
    index: 0,
    revealed: false,
    ratings: [],
  }
}

export function studyReducer(state, action) {
  switch (action.type) {
    case 'REVEAL':
      return { ...state, revealed: true }
    case 'RATE':
      return {
        ...state,
        ratings: [...state.ratings, { cardId: state.queue[state.index].id, status: action.status }],
        index: state.index + 1,
        revealed: false,
      }
    default:
      return state
  }
}
