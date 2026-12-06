import { useState } from 'react'
import { Link as RouterLink, useOutletContext } from 'react-router-dom'
import { Alert, Box, Button, Snackbar, Stack } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import StyleIcon from '@mui/icons-material/Style'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import CardFormDialog from '../components/CardFormDialog.jsx'
import CardList from '../components/CardList.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import SearchField from '../components/SearchField.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import useDecks from '../hooks/useDecks.js'
import { createCard } from '../utils/factories.js'

export default function DeckCardsPage() {
  const { deck } = useOutletContext()
  const { dispatch } = useDecks()
  const [query, setQuery] = useState('')
  const [formCard, setFormCard] = useState(null) // null = closed, 'new' = create, card = edit
  const [cardToDelete, setCardToDelete] = useState(null)
  const [notice, setNotice] = useState(null)

  const search = query.trim().toLowerCase()
  const visibleCards = deck.cards.filter(
    (card) => card.front.toLowerCase().includes(search) || card.back.toLowerCase().includes(search),
  )

  function handleSubmitCard({ front, back }) {
    if (formCard === 'new') {
      dispatch({ type: 'ADD_CARD', deckId: deck.id, card: createCard({ front, back }) })
      setNotice('Card added.')
    } else {
      dispatch({ type: 'UPDATE_CARD', deckId: deck.id, cardId: formCard.id, front, back })
      setNotice('Card updated.')
    }
    setFormCard(null)
  }

  function handleConfirmDelete() {
    dispatch({ type: 'DELETE_CARD', deckId: deck.id, cardId: cardToDelete.id })
    setCardToDelete(null)
    setNotice('Card deleted.')
  }

  const addButton = (
    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormCard('new')}>
      Add card
    </Button>
  )

  return (
    <Box sx={{ width: '100%' }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems={{ md: 'center' }}>
        <Box sx={{ flexGrow: 1, maxWidth: { md: 480 } }}>
          <SearchField label="Search cards" value={query} onChange={setQuery} />
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button
            component={RouterLink}
            to="study"
            variant="outlined"
            color="inherit"
            startIcon={<PlayArrowIcon />}
            disabled={deck.cards.length === 0}
          >
            Study
          </Button>
          {addButton}
        </Stack>
      </Stack>

      {deck.cards.length === 0 ? (
        <StatusMessage
          icon={<StyleIcon />}
          title="No cards yet"
          message="Add your first card to start building this deck."
        >
          {addButton}
        </StatusMessage>
      ) : visibleCards.length === 0 ? (
        <StatusMessage
          icon={<SearchOffIcon />}
          title="No cards found"
          message={`No card contains "${query.trim()}".`}
        />
      ) : (
        <CardList cards={visibleCards} onEdit={setFormCard} onDelete={setCardToDelete} />
      )}

      {formCard && (
        <CardFormDialog
          key={formCard === 'new' ? 'new' : formCard.id}
          card={formCard === 'new' ? undefined : formCard}
          onSubmit={handleSubmitCard}
          onClose={() => setFormCard(null)}
        />
      )}
      {cardToDelete && (
        <ConfirmDialog
          title="Delete this card?"
          message={`The card "${cardToDelete.front}" will be deleted. This cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setCardToDelete(null)}
        />
      )}

      <Snackbar open={Boolean(notice)} autoHideDuration={4000} onClose={() => setNotice(null)}>
        {notice ? (
          <Alert severity="success" variant="filled" onClose={() => setNotice(null)}>
            {notice}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  )
}
