import React from 'react'
import { Box, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export const ReadMoreLink: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginTop: 'auto',
        pt: '20px',
        cursor: 'pointer',
        transition: 'opacity 0.2s ease',
        '&:hover': {
          opacity: 0.7,
        },
      }}
    >
      <Typography
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          color: '#363636',
          fontWeight: 700,
          fontSize: '16px',
          lineHeight: 1.5,
        }}
      >
        Read more
      </Typography>
      <ArrowForwardIcon sx={{ fontSize: 12, color: '#363636' }} />
    </Box>
  )
}
