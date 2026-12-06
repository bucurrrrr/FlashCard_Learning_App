import { Stack } from '@mui/material'
import CardItem from './CardItem.jsx'

export default function CardList({ cards, onEdit, onDelete }) {
  return (
    <Stack component="ul" spacing={2} aria-label="Cards" sx={{ p: 0, m: 0, width: '100%' }}>
      {cards.map((card) => (
        <CardItem key={card.id} card={card} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </Stack>
  )
}
