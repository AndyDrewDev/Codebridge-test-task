import React from 'react'
import { Box, Typography, Divider } from '@mui/material'

interface ResultsHeaderProps {
  count: number
}

export const ResultsHeader: React.FC<ResultsHeaderProps> = ({ count }) => {
  return (
    <Box sx={{ pt: { xs: '40px', md: '40px' } }}>
      <Typography
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          fontWeight: 600,
          fontSize: '16px',
          color: '#363636',
          mb: '5px',
        }}
      >
        Results: {count}
      </Typography>
      <Divider
        sx={{ borderColor: '#eaeaea', mb: { xs: '24px', md: '45px' } }}
      />
    </Box>
  )
}
