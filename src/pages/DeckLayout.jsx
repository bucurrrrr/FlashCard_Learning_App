import { Outlet, useParams } from 'react-router-dom'
import { Typography } from '@mui/material'

export default function DeckLayout() {
  const { deckId } = useParams()
  return (
    <>
      <Typography variant="h1">Deck {deckId}</Typography>
      <Outlet />
    </>
  )
}
