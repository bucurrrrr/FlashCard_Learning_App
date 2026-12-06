import { createTheme } from '@mui/material/styles'

// Colours taken from the interface sketches: cream paper, amber and teal.
const theme = createTheme({
  palette: {
    primary: { main: '#ffb93b', contrastText: '#1f1f1f' },
    secondary: { main: '#2f8f8c', contrastText: '#ffffff' },
    background: { default: '#faf6ea', paper: '#fffdf6' },
    text: { primary: '#1f1f1f' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
    h1: { fontFamily: '"Oswald", sans-serif', fontSize: '2.25rem', fontWeight: 500 },
    h2: { fontFamily: '"Oswald", sans-serif', fontSize: '1.75rem', fontWeight: 500 },
    h3: { fontFamily: '"Oswald", sans-serif', fontSize: '1.4rem', fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
})

export default theme
