import React from 'react'
import { Box, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useNavigate } from 'react-router-dom'

interface BackButtonProps {
  iconSize?: number
  sx?: object
}

export const BackButton: React.FC<BackButtonProps> = ({
  iconSize = 12,
  sx = {},
}) => {
  const navigate = useNavigate()

  return (
    <Box
      onClick={() => navigate('/')}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        cursor: 'pointer',
        color: '#363636',
        '&:hover': { opacity: 0.7 },
        ...sx,
      }}
    >
      <ArrowBackIcon sx={{ fontSize: iconSize }} />
      <Typography
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          fontWeight: 700,
          fontSize: '16px',
          lineHeight: 1.5,
        }}
      >
        Back to homepage
      </Typography>
    </Box>
  )
}
