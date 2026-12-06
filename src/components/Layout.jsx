import { Link as RouterLink, Outlet } from 'react-router-dom'
import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material'
import StyleIcon from '@mui/icons-material/Style'

export default function Layout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar
        component="header"
        position="static"
        color="inherit"
        elevation={0}
        sx={{ bgcolor: 'background.paper', borderBottom: '2px solid #2b2b2b' }}
      >
        <Toolbar>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              color: 'text.primary',
              textDecoration: 'none',
            }}
          >
            <StyleIcon color="primary" sx={{ fontSize: 36 }} aria-hidden="true" />
            <Typography variant="h2" component="span">
              Flashy-Flashcard Learning
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
      <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 3, md: 5 } }}>
        <Outlet />
      </Container>
    </Box>
  )
}
