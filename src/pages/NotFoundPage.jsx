import { Link as RouterLink } from 'react-router-dom'
import { Button, Stack, Typography } from '@mui/material'

export default function NotFoundPage() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h1">Page not found</Typography>
      <Typography>The page you are looking for does not exist.</Typography>
      <Button component={RouterLink} to="/" variant="contained">
        Back to my decks
      </Button>
    </Stack>
  )
}
