import React from 'react'
import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button, Container, Box,Typography } from '@mui/material'

const Header = () => {
  return (
    <AppBar position="static" color="primary">
      <Container maxWidth="lg" >
        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between', px: 2 }} >
            <Typography>Company Name</Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/about">About</Button>
            <Button color="inherit" component={Link} to="/404test">404Test</Button>
            <Button color="inherit" component={Link} to="/login">Login</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
