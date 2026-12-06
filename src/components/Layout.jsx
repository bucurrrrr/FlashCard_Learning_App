import { Link as RouterLink, Outlet } from 'react-router-dom'
import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material'

export default function Layout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography
            variant="h2"
            component={RouterLink}
            to="/"
            sx={{ color: 'text.primary', textDecoration: 'none' }}
          >
            Flashy-Flashcard Learning
          </Typography>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
        <Outlet />
      </Container>
    </Box>
  )
}
