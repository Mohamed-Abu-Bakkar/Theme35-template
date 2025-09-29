import React from 'react'
import { Box } from '@mui/material'
import Theme35NavBar from './Theme35NavBar'
import Theme35Home from './Theme35Home'
import Theme35Footer from './Them35Footer'

const Theme35 = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Theme35NavBar />
      <Box component="main" sx={{ flex: 1 }}>
        <Theme35Home />
      </Box>
      <Theme35Footer />
    </Box>
  )
}

export default Theme35
