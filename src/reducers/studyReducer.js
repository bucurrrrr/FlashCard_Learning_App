export function createStudyState(cards) {
  return {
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
