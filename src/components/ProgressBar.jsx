import { Box, LinearProgress, Typography } from '@mui/material'

export default function ProgressBar({ position, total }) {
  const done = position - 1
  return (
    <Box>
      <Typography sx={{ mb: 0.5 }}>
        Card {position} of {total}
      </Typography>
      <LinearProgress
        variant="determinate"
        value={(done / total) * 100}
        aria-label={`Progress: ${done} of ${total} cards done`}
        sx={{ height: 10, borderRadius: 5, border: '1px solid #2b2b2b', bgcolor: 'background.paper' }}
      />
    </Box>
  )
}
