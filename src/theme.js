import { createTheme } from '@mui/material/styles'

// Graph paper: a fine grid every 24px and a slightly stronger one every 120px.
const gridLine = 'rgba(74, 144, 196, 0.16)'
const gridLineStrong = 'rgba(74, 144, 196, 0.28)'

const theme = createTheme({
  palette: {
    primary: { main: '#ffb93b', contrastText: '#1f1f1f' },
    secondary: { main: '#2a8a87', contrastText: '#ffffff' },
    background: { default: '#faf6ea', paper: '#fffdf6' },
    text: { primary: '#1f1f1f', secondary: '#55524a' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif',
    h1: { fontFamily: '"Oswald", sans-serif', fontSize: '2.25rem', fontWeight: 500 },
    h2: { fontFamily: '"Oswald", sans-serif', fontSize: '1.75rem', fontWeight: 500 },
    h3: { fontFamily: '"Oswald", sans-serif', fontSize: '1.4rem', fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#faf6ea',
          backgroundImage: `
            linear-gradient(${gridLineStrong} 1px, transparent 1px),
            linear-gradient(90deg, ${gridLineStrong} 1px, transparent 1px),
            linear-gradient(${gridLine} 1px, transparent 1px),
            linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
          backgroundSize: '120px 120px, 120px 120px, 24px 24px, 24px 24px',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { backgroundColor: '#fffdf6' } },
    },
    MuiCard: {
      styleOverrides: {
        root: { border: '2px solid #2b2b2b', boxShadow: '4px 4px 0 rgba(43, 43, 43, 0.85)' },
      },
    },
  },
})

export default theme
