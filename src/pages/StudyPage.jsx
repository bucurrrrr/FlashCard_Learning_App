import { Link as RouterLink, useNavigate, useOutletContext, useSearchParams } from 'react-router-dom'
import { Button, Stack, Typography } from '@mui/material'
import CelebrationIcon from '@mui/icons-material/Celebration'
import StyleIcon from '@mui/icons-material/Style'
import ProgressBar from '../components/ProgressBar.jsx'
import RatingButtons from '../components/RatingButtons.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import StudyCard from '../components/StudyCard.jsx'
import useDecks from '../hooks/useDecks.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import useStudySession from '../hooks/useStudySession.js'
import { buildQueue, buildSession } from '../utils/study.js'

// Hides an element visually but keeps it available to screen readers.
const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
}

function StudySession({ deck, queue }) {
  const { dispatch } = useDecks()
  const navigate = useNavigate()
  const session = useStudySession(queue)

  function handleRate(status) {
    const ratings = session.rate(status)
    dispatch({
      type: 'RATE_CARD',
      deckId: deck.id,
      cardId: session.current.id,
      status,
      reviewedAt: new Date().toISOString(),
    })
    if (session.isLast) {
      dispatch({ type: 'SAVE_SESSION', session: buildSession(deck.id, ratings) })
      navigate(`/decks/${deck.id}/summary`)
    }
  }

  // After the last rating the session is over and we are on our way to the summary.
  if (!session.current) return null

  return (
    <Stack spacing={3} sx={{ width: '100%', maxWidth: 760, mx: 'auto' }}>
      {/* Heading for screen readers; sighted users already see the deck title above */}
      <Typography variant="h2" component="h2" sx={visuallyHidden}>
        Study session
      </Typography>
      <ProgressBar position={session.position} total={session.total} />
      <StudyCard key={session.current.id} card={session.current} revealed={session.revealed} onReveal={session.reveal} />
      {session.revealed && <RatingButtons onRate={handleRate} />}
    </Stack>
  )
}

export default function StudyPage() {
  const { deck } = useOutletContext()
  const [searchParams] = useSearchParams()
  const onlyMissed = searchParams.get('mode') === 'missed'
  const queue = buildQueue(deck.cards, onlyMissed)

  useDocumentTitle(`Study ${deck.title}`)

  if (queue.length === 0) {
    return (
      <StatusMessage
        icon={onlyMissed ? <CelebrationIcon /> : <StyleIcon />}
        title={onlyMissed ? 'Nothing needs practice' : 'This deck has no cards'}
        message={onlyMissed ? 'You have no cards marked "Needs practice". Nice work!' : 'Add some cards before you study.'}
      >
        <Button component={RouterLink} to={`/decks/${deck.id}`} variant="contained">
          Back to the deck
        </Button>
      </StatusMessage>
    )
  }

  // The key restarts the session when switching between "all cards" and "missed cards".
  return <StudySession key={onlyMissed ? 'missed' : 'all'} deck={deck} queue={queue} />
}
