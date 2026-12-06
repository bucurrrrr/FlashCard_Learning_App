import { useReducer } from 'react'
import { createStudyState, studyReducer } from '../reducers/studyReducer.js'

export default function useStudySession(cards) {
  const [state, dispatch] = useReducer(studyReducer, cards, createStudyState)

  const total = state.queue.length
  const current = state.queue[state.index] ?? null

  function reveal() {
    dispatch({ type: 'REVEAL' })
  }

  // Returns the full list of ratings including this one, so the caller can finish the session.
  function rate(status) {
    dispatch({ type: 'RATE', status })
    return [...state.ratings, { cardId: current.id, status }]
  }

  return {
    current,
    position: Math.min(state.index + 1, total),
    total,
    revealed: state.revealed,
    isLast: state.index === total - 1,
    reveal,
    rate,
  }
}
