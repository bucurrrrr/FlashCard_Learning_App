import { Link as RouterLink, useOutletContext } from 'react-router-dom'
import { Button, Stack } from '@mui/material'
import BarChartIcon from '@mui/icons-material/BarChart'
import SessionSummary from '../components/SessionSummary.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import useDecks from '../hooks/useDecks.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'

export default function SummaryPage() {
  const { deck } = useOutletContext()
  const { sessions } = useDecks()

  useDocumentTitle(`Results for ${deck.title}`)

  const deckSessions = sessions.filter((s) => s.deckId === deck.id)
  const session = deckSessions[deckSessions.length - 1]

  if (!session) {
    return (
      <StatusMessage
        icon={<BarChartIcon />}
        title="No sessions yet"
        message="Finish a study session and your result will show up here."
      >
        <Button component={RouterLink} to={`/decks/${deck.id}/study`} variant="contained" disabled={deck.cards.length === 0}>
          Start studying
        </Button>
      </StatusMessage>
    )
  }

  const needsPracticeCards = deck.cards.filter((card) => card.status === 'needsPractice')

  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 760, mx: 'auto' }}>
      <SessionSummary session={session} needsPracticeCards={needsPracticeCards} />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <Button component={RouterLink} to={`/decks/${deck.id}/study?mode=missed`} variant="contained" disabled={needsPracticeCards.length === 0}>
          Practise missed cards
        </Button>
        <Button component={RouterLink} to={`/decks/${deck.id}/study`} variant="outlined" color="inherit">
          Study again
        </Button>
        <Button component={RouterLink} to={`/decks/${deck.id}`} color="inherit">
          Back to deck
        </Button>
      </Stack>
    </Stack>
  )
}
