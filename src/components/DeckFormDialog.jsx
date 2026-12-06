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

export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 200

// Create or edit a deck. Pass `deck` to edit, leave it out to create.
export default function DeckFormDialog({ deck, onSubmit, onClose }) {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'))
  const [title, setTitle] = useState(deck?.title ?? '')
  const [description, setDescription] = useState(deck?.description ?? '')
  const [submitted, setSubmitted] = useState(false)

  let titleError = ''
  if (title.trim() === '') titleError = 'Please give the deck a title.'
  else if (title.trim().length > TITLE_MAX) titleError = `The title can have at most ${TITLE_MAX} characters.`
  const descriptionError =
    description.trim().length > DESCRIPTION_MAX
      ? `The description can have at most ${DESCRIPTION_MAX} characters.`
      : ''

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    if (titleError || descriptionError) return
    onSubmit({ title: title.trim(), description: description.trim() })
  }

  const heading = deck ? 'Edit deck' : 'New deck'

  return (
    <Dialog open onClose={onClose} fullScreen={fullScreen} fullWidth maxWidth="sm" aria-labelledby="deck-form-title">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="deck-form-title">{heading}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <TextField
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={submitted && Boolean(titleError)}
              helperText={submitted && titleError ? titleError : `${title.trim().length}/${TITLE_MAX}`}
              required
              autoFocus
              fullWidth
            />
            <TextField
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              error={submitted && Boolean(descriptionError)}
              helperText={
                submitted && descriptionError ? descriptionError : `${description.trim().length}/${DESCRIPTION_MAX}`
              }
              multiline
              minRows={2}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {deck ? 'Save changes' : 'Create deck'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
