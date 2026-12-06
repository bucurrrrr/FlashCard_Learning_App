import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import DecksPage from './pages/DecksPage.jsx'
import DeckLayout from './pages/DeckLayout.jsx'
import DeckCardsPage from './pages/DeckCardsPage.jsx'
import StudyPage from './pages/StudyPage.jsx'
import SummaryPage from './pages/SummaryPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DecksPage />} />
        <Route path="decks/:deckId" element={<DeckLayout />}>
          <Route index element={<DeckCardsPage />} />
          <Route path="study" element={<StudyPage />} />
          <Route path="summary" element={<SummaryPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
