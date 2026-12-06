import { Link as RouterLink, Outlet, useParams } from 'react-router-dom'
import { Button, Stack, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import useDecks from '../hooks/useDecks.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function DeckLayout() {
  const { deckId } = useParams()
  const { decks } = useDecks()
  const deck = decks.find((d) => d.id === deckId)

  useDocumentTitle(deck ? deck.title : 'Page not found')

  if (!deck) return <NotFoundPage />

  return (
    <Stack spacing={3} alignItems="flex-start">
      <Button component={RouterLink} to="/" color="inherit" startIcon={<ArrowBackIcon />}>
        All decks
      </Button>
      <div>
        <Typography variant="h1">{deck.title}</Typography>
        {deck.description && <Typography color="text.secondary">{deck.description}</Typography>}
      </div>
      <Outlet context={{ deck }} />
    </Stack>
  )
}
