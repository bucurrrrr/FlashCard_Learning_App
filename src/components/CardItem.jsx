import { Box, Card, Chip, IconButton, Stack, Typography } from '@mui/material'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import { STATUS_COLORS, STATUS_LABELS } from '../utils/status.js'

export default function CardItem({ card, onEdit, onDelete }) {
  return (
    <Card component="li" sx={{ listStyle: 'none', p: 2 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{card.front}</Typography>
          <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
            {card.back}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Chip size="small" color={STATUS_COLORS[card.status]} label={STATUS_LABELS[card.status]} />
          <Box>
            <IconButton aria-label={`Edit card ${card.front}`} onClick={() => onEdit(card)}>
              <EditOutlinedIcon />
            </IconButton>
            <IconButton aria-label={`Delete card ${card.front}`} onClick={() => onDelete(card)}>
              <DeleteOutlineIcon />
            </IconButton>
          </Box>
        </Stack>
      </Stack>
    </Card>
  )
}
