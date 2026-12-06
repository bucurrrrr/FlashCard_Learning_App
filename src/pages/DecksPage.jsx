import { useState } from 'react'
import { Alert, Box, Button, Snackbar, Stack, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import FileDownloadIcon from '@mui/icons-material/FileDownload'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import DeckCard from '../components/DeckCard.jsx'
import DeckFormDialog from '../components/DeckFormDialog.jsx'
import SearchField from '../components/SearchField.jsx'
import StatusMessage from '../components/StatusMessage.jsx'
import starterDecks from '../data/starterDecks.json'
import useDecks from '../hooks/useDecks.js'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { createDeck } from '../utils/factories.js'
import { prepareImport } from '../utils/importDecks.js'

function lastScoreOf(sessions, deckId) {
  const forDeck = sessions.filter((s) => s.deckId === deckId)
  return forDeck.length > 0 ? forDeck[forDeck.length - 1].scorePercent : null
}

export default function DecksPage() {
  useDocumentTitle('My decks')
  const { decks, sessions, dispatch, storageError, saveError, resetStorage } = useDecks()
  const [query, setQuery] = useState('')
  const [formDeck, setFormDeck] = useState(null) // null = closed, 'new' = create, deck = edit
  const [deckToDelete, setDeckToDelete] = useState(null)
  const [notice, setNotice] = useState(null) // { severity, text }

  const search = query.trim().toLowerCase()
  const visibleDecks = decks.filter((deck) => deck.title.toLowerCase().includes(search))

  function handleImport() {
    try {
      const { toAdd, skipped } = prepareImport(starterDecks, decks)
      if (toAdd.length > 0) dispatch({ type: 'IMPORT_DECKS', decks: toAdd })
      if (toAdd.length === 0) {
        setNotice({ severity: 'info', text: 'The starter decks are already in your list.' })
      } else if (skipped.length > 0) {
        setNotice({
          severity: 'success',
          text: `Added ${toAdd.length} deck(s). Skipped ${skipped.join(', ')} (already there).`,
        })
      } else {
        setNotice({ severity: 'success', text: `Added ${toAdd.length} starter deck(s).` })
      }
    } catch {
      setNotice({ severity: 'error', text: 'Could not import the starter decks.' })
    }
  }

  function handleSubmitDeck({ title, description }) {
    if (formDeck === 'new') {
      dispatch({ type: 'ADD_DECK', deck: createDeck({ title, description }) })
      setNotice({ severity: 'success', text: `Created "${title}".` })
    } else {
      dispatch({ type: 'UPDATE_DECK', deckId: formDeck.id, title, description })
      setNotice({ severity: 'success', text: 'Deck updated.' })
    }
    setFormDeck(null)
  }

  function handleConfirmDelete() {
    dispatch({ type: 'DELETE_DECK', deckId: deckToDelete.id })
    setNotice({ severity: 'success', text: `Deleted "${deckToDelete.title}".` })
    setDeckToDelete(null)
  }

  const importButton = (
    <Button variant="outlined" color="inherit" startIcon={<FileDownloadIcon />} onClick={handleImport}>
      Import Decks
    </Button>
  )
  const newButton = (
    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormDeck('new')}>
      New Deck
    </Button>
  )

  return (
    <>
      <Typography variant="h1" gutterBottom>
        My decks
      </Typography>

      {storageError && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={resetStorage}>
              Reset saved data
            </Button>
          }
        >
          Your saved decks could not be read, so they are not shown. Resetting deletes them and starts fresh.
        </Alert>
      )}
      {saveError && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Your latest changes could not be saved in this browser (the storage may be full or disabled).
        </Alert>
      )}

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 4 }} alignItems={{ md: 'center' }}>
        <Box sx={{ flexGrow: 1, maxWidth: { md: 480 } }}>
          <SearchField label="Search decks" value={query} onChange={setQuery} />
        </Box>
        <Stack direction="row" spacing={1.5}>
          {importButton}
          {newButton}
        </Stack>
      </Stack>

      {decks.length === 0 ? (
        <StatusMessage
          icon={<LibraryBooksIcon />}
          title="No decks yet!"
          message="Import the starter decks or create your first one now."
        >
          {importButton}
          {newButton}
        </StatusMessage>
      ) : visibleDecks.length === 0 ? (
        <StatusMessage
          icon={<SearchOffIcon />}
          title="No decks found"
          message={`No deck title matches "${query.trim()}".`}
        />
      ) : (
        <Box
          component="section"
          aria-label="Decks"
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          }}
        >
          {visibleDecks.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              colorIndex={decks.indexOf(deck)}
              lastScore={lastScoreOf(sessions, deck.id)}
              onEdit={setFormDeck}
              onDelete={setDeckToDelete}
            />
          ))}
        </Box>
      )}

      {formDeck && (
        <DeckFormDialog
          key={formDeck === 'new' ? 'new' : formDeck.id}
          deck={formDeck === 'new' ? undefined : formDeck}
          onSubmit={handleSubmitDeck}
          onClose={() => setFormDeck(null)}
        />
      )}
      {deckToDelete && (
        <ConfirmDialog
          title="Delete this deck?"
          message={`"${deckToDelete.title}" and its ${deckToDelete.cards.length} card(s) will be deleted. This cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeckToDelete(null)}
        />
      )}

      <Snackbar open={Boolean(notice)} autoHideDuration={5000} onClose={() => setNotice(null)}>
        {notice ? (
          <Alert severity={notice.severity} variant="filled" onClose={() => setNotice(null)}>
            {notice.text}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
