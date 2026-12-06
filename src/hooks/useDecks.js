import { useContext } from 'react'
import { DecksContext } from '../context/DecksContext.js'

export default function useDecks() {
  const context = useContext(DecksContext)
  if (!context) throw new Error('useDecks must be used inside DecksProvider')
  return context
}
