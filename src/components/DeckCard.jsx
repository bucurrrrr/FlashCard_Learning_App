import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Card, CardActions, CardContent, Chip, IconButton, Stack, Typography } from '@mui/material'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'

// Each deck gets a coloured top band, like the tabs of paper index cards.
const BANDS = ['#ffb93b', '#7fdfdc', '#f4a6a0', '#c3b6f2']

export default function DeckCard({ deck, colorIndex, lastScore, onEdit, onDelete }) {
  const needsPractice = deck.cards.filter((card) => card.status === 'needsPractice').length
  const titleId = `deck-title-${deck.id}`

  return (
    <Card component="article" aria-labelledby={titleId} sx={{ display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ height: 20, bgcolor: BANDS[colorIndex % BANDS.length], borderBottom: '2px solid #2b2b2b' }} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography id={titleId} variant="h3" component="h2" gutterBottom>
          {deck.title}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{
            mb: 2,
            minHeight: '3em',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {deck.description || 'No description'}
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Chip size="small" label={`${deck.cards.length} ${deck.cards.length === 1 ? 'card' : 'cards'}`} />
          {needsPractice > 0 && (
            <Chip size="small" color="primary" label={`${needsPractice} need practice`} />
          )}
          {lastScore !== null && <Chip size="small" variant="outlined" label={`Last score: ${lastScore}%`} />}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
        <Stack direction="row" spacing={1}>
          <Button
            component={RouterLink}
            to={`/decks/${deck.id}/study`}
            variant="contained"
            size="small"
            startIcon={<PlayArrowIcon />}
            disabled={deck.cards.length === 0}
          >
            Study
          </Button>
          <Button component={RouterLink} to={`/decks/${deck.id}`} variant="outlined" color="inherit" size="small">
            Open
          </Button>
        </Stack>
        <Box>
          <IconButton aria-label={`Edit deck ${deck.title}`} onClick={() => onEdit(deck)}>
            <EditOutlinedIcon />
          </IconButton>
          <IconButton aria-label={`Delete deck ${deck.title}`} onClick={() => onDelete(deck)}>
            <DeleteOutlineIcon />
          </IconButton>
        </Box>
      </CardActions>
    </Card>
  )
}
