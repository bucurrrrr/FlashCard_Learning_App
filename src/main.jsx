import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import '@fontsource/oswald/500.css'
import App from './App.jsx'
import DecksProvider from './context/DecksProvider.jsx'
import theme from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <DecksProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </DecksProvider>
    </ThemeProvider>
  </StrictMode>,
)
