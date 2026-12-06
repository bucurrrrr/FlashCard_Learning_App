import { Box, Stack, Typography } from '@mui/material'

// Used for empty states ("No decks yet", "No results"): an icon, a message and optional actions.
export default function StatusMessage({ icon, title, message, children }) {
  return (
    <Stack spacing={2} alignItems="center" textAlign="center" sx={{ py: 8, px: 2 }}>
      {icon && (
        <Box
          aria-hidden="true"
          sx={{
            width: 88,
            height: 88,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            border: '2px solid #2b2b2b',
            display: 'grid',
            placeItems: 'center',
            '& svg': { fontSize: 44 },
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="h2" component="h2">
        {title}
      </Typography>
      {message && (
        <Typography color="text.secondary" sx={{ maxWidth: 460 }}>
          {message}
        </Typography>
      )}
      {children && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          {children}
        </Stack>
      )}
    </Stack>
  )
}
