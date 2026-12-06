import { useEffect } from 'react'
import { Button, Stack, Typography } from '@mui/material'

const OPTIONS = [
  { status: 'needsPractice', label: 'Needs practice', color: 'warning', key: '1' },
  { status: 'good', label: 'Good', color: 'secondary', key: '2' },
  { status: 'easy', label: 'Easy', color: 'success', key: '3' },
]

export default function RatingButtons({ onRate }) {
  // Keyboard shortcuts: 1, 2 and 3
  useEffect(() => {
    function handleKey(event) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      const option = OPTIONS.find((o) => o.key === event.key)
      if (option) onRate(option.status)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onRate])

  return (
    <div role="group" aria-label="How well did you know it?">
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        How well did you know it?
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        {OPTIONS.map((option, i) => (
          <Button
            key={option.status}
            variant="contained"
            color={option.color}
            size="large"
            fullWidth
            onClick={() => onRate(option.status)}
            autoFocus={i === 0}
            aria-keyshortcuts={option.key}
          >
            {option.label} ({option.key})
          </Button>
        ))}
      </Stack>
    </div>
  )
}
