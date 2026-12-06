import { Box, Card, Chip, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'

function Count({ label, value, color }) {
  return (
    <Box sx={{ textAlign: 'center', minWidth: 90 }}>
      <Typography variant="h2" component="p">
        {value}
      </Typography>
      <Chip size="small" color={color} label={label} />
    </Box>
  )
}

export default function SessionSummary({ session, needsPracticeCards }) {
  const date = new Date(session.finishedAt).toLocaleString()
  return (
    <Stack spacing={3} sx={{ width: '100%' }}>
      <Card sx={{ p: { xs: 3, md: 4 }, textAlign: 'center' }}>
        <Typography color="text.secondary">Finished {date}</Typography>
        <Typography variant="overline">Your score</Typography>
        <Typography variant="h1" component="p" sx={{ fontSize: '4rem' }}>
          {session.scorePercent}%
        </Typography>
        <Stack direction="row" spacing={3} justifyContent="center" sx={{ mt: 2 }}>
          <Count label="Needs practice" value={session.counts.needsPractice} color="warning" />
          <Count label="Good" value={session.counts.good} color="secondary" />
          <Count label="Easy" value={session.counts.easy} color="success" />
        </Stack>
      </Card>

      <section aria-labelledby="practice-heading">
        <Typography id="practice-heading" variant="h3" component="h2" gutterBottom>
          Cards to practise
        </Typography>
        {needsPracticeCards.length === 0 ? (
          <Typography color="text.secondary">No cards need practice. Great job!</Typography>
        ) : (
          <Card>
            <List disablePadding>
              {needsPracticeCards.map((card) => (
                <ListItem key={card.id} divider>
                  <ListItemText primary={card.front} secondary={card.back} />
                </ListItem>
              ))}
            </List>
          </Card>
        )}
      </section>
    </Stack>
  )
}
