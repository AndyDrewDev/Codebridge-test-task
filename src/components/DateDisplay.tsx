import React from 'react'
import { Box, Typography } from '@mui/material'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import { formatDate } from '../utils/formatDate'

interface DateDisplayProps {
  date: string
}

export const DateDisplay: React.FC<DateDisplayProps> = ({ date }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        mb: '25px',
        opacity: 0.6,
      }}
    >
      <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: '#363636' }} />
      <Typography
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          color: '#363636',
          fontSize: '14px',
          lineHeight: 1.5,
        }}
      >
        {formatDate(date)}
      </Typography>
    </Box>
  )
}
