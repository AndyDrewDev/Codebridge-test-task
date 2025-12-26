import React from 'react'
import { Typography } from '@mui/material'

interface ArticleSummaryProps {
  children: React.ReactNode
}

export const ArticleSummary: React.FC<ArticleSummaryProps> = ({ children }) => {
  return (
    <Typography
      sx={{
        fontFamily: '"Montserrat", sans-serif',
        fontSize: '16px',
        lineHeight: 1.5,
        color: '#363636',
        width: '350px',
        maxWidth: '100%',
      }}
    >
      {children}
    </Typography>
  )
}
