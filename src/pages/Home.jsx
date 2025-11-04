import React from 'react'
import { Button } from '@mui/material'
import '../App.css'
//import DeleteIcon from '@mui/icons-material/Delete';

const Home = () => {
  return (
    <div className="incident-card">
      <p><strong>ID:</strong> incident_id</p>
      <p><strong>Status:</strong> status</p>
      <p><strong>Priority:</strong> priority</p>
      <p><strong>Severity:</strong> severity</p>
      <div className='edit-buttons'>
        <Button 
          variant="contained" 
          color="error"
          // startIcon={<DeleteIcon />}
          size="small"
        >
          Delete
        </Button>
        <Button 
          variant="contained" 
          color="primary"
          // startIcon={<DeleteIcon />}
          size="small"
        >
          Edit
        </Button>
      </div>
    </div>
  )
}

export default Home
