import { useEffect, useReducer } from 'react'
import { DecksContext } from './DecksContext.js'
import { decksReducer, initialState } from '../reducers/decksReducer.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

const STORAGE_KEY = 'flashcards.data'

function isValidData(data) {
  return Boolean(data) && Array.isArray(data.decks) && Array.isArray(data.sessions)
}

export default function DecksProvider({ children }) {
  const [saved, save, { error, saveError, reset }] = useLocalStorage(
    STORAGE_KEY,
    initialState,
    isValidData,
  )
  const [state, dispatch] = useReducer(decksReducer, saved)

  // Save every change, except while corrupted data is waiting to be reset.
  useEffect(() => {
    if (!error) save(state)
  }, [state, error, save])

  const value = {
    decks: state.decks,
    sessions: state.sessions,
    dispatch,
    storageError: error,
    saveError,
    resetStorage: reset,
  }

  return <DecksContext.Provider value={value}>{children}</DecksContext.Provider>
}
