import React from 'react'
import { Box } from '@mui/material'

interface PageContainerProps {
  children: React.ReactNode
}

export const PageContainer: React.FC<PageContainerProps> = ({ children }) => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'white' }}>
      <Box
        sx={{
          maxWidth: '1440px',
          mx: 'auto',
          px: { xs: 2, sm: 4, md: '75px' },
        }}
      >
        {children}
      </Box>
    </Box>
  )
}
