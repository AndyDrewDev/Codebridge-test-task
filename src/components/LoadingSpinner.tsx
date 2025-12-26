import React from 'react'
import { Box, CircularProgress } from '@mui/material'

interface LoadingSpinnerProps {
  fullScreen?: boolean
  size?: number
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  fullScreen = false,
  size = 48,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: fullScreen ? 0 : 10,
        minHeight: fullScreen ? '100vh' : 'auto',
        bgcolor: fullScreen ? 'white' : 'transparent',
      }}
    >
      <CircularProgress size={size} />
    </Box>
  )
}
