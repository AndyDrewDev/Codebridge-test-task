import React from 'react'
import { Box, Typography } from '@mui/material'

interface EmptyStateProps {
  message: string
  variant?: 'h5' | 'h6'
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message,
  variant = 'h6',
}) => {
  return (
    <Box sx={{ textAlign: 'center', py: 10 }}>
      <Typography
        variant={variant}
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          color: '#575757',
        }}
      >
        {message}
      </Typography>
    </Box>
  )
}
