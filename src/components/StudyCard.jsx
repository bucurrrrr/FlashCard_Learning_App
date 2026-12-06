import { Box, Button, Card, Divider, Typography } from '@mui/material'
import VisibilityIcon from '@mui/icons-material/Visibility'

export default function StudyCard({ card, revealed, onReveal }) {
  return (
    <Card sx={{ borderColor: '#2a8a87', minHeight: 280, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ height: 20, bgcolor: '#7fdfdc', borderBottom: '2px solid #2b2b2b' }} />
      <Box sx={{ p: { xs: 3, md: 5 }, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Typography variant="h2" component="p" sx={{ overflowWrap: 'anywhere' }}>
          {card.front}
        </Typography>

        {revealed ? null : (
          <Box sx={{ mt: 'auto' }}>
            <Button variant="contained" size="large" startIcon={<VisibilityIcon />} onClick={onReveal} autoFocus>
              Reveal answer
            </Button>
          </Box>
        )}

        {/* The answer is announced to screen readers when it appears */}
        <Box aria-live="polite">
          {revealed && (
            <>
              <Divider sx={{ mb: 3 }} />
              <Typography variant="overline" color="text.secondary">
                Answer
              </Typography>
              <Typography variant="h3" component="p" sx={{ overflowWrap: 'anywhere' }}>
                {card.back}
              </Typography>
            </>
          )}
        </Box>
      </Box>
    </Card>
  )
}
