import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'

export const SIDE_MAX = 300

function sideError(value, name) {
  if (value.trim() === '') return `Please fill in the ${name} of the card.`
  if (value.trim().length > SIDE_MAX) return `The ${name} can have at most ${SIDE_MAX} characters.`
  return ''
}

// Create or edit a card. Pass `card` to edit, leave it out to create.
export default function CardFormDialog({ card, onSubmit, onClose }) {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'))
  const [front, setFront] = useState(card?.front ?? '')
  const [back, setBack] = useState(card?.back ?? '')
  const [submitted, setSubmitted] = useState(false)

  const frontError = sideError(front, 'front')
  const backError = sideError(back, 'back')

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    if (frontError || backError) return
    onSubmit({ front: front.trim(), back: back.trim() })
  }

  return (
    <Dialog open onClose={onClose} fullScreen={fullScreen} fullWidth maxWidth="sm" aria-labelledby="card-form-title">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="card-form-title">{card ? 'Edit card' : 'New card'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <TextField
              label="Front (question)"
              value={front}
              onChange={(e) => setFront(e.target.value)}
              error={submitted && Boolean(frontError)}
              helperText={submitted && frontError ? frontError : `${front.trim().length}/${SIDE_MAX}`}
              required
              autoFocus
              multiline
              minRows={2}
              fullWidth
            />
            <TextField
              label="Back (answer)"
              value={back}
              onChange={(e) => setBack(e.target.value)}
              error={submitted && Boolean(backError)}
              helperText={submitted && backError ? backError : `${back.trim().length}/${SIDE_MAX}`}
              required
              multiline
              minRows={2}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {card ? 'Save changes' : 'Add card'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
