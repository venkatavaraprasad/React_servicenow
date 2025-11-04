import './App.css'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import { CssBaseline, Container } from '@mui/material'

function App() {
  return (
    <>
      <CssBaseline />
      <Header/>
      <Container sx={{ py: 3 }}>
        <Outlet />
      </Container>
    </>
  )
}

export default App
