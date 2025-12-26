import React from 'react'
import { Box, Typography } from '@mui/material'

interface ArticleContentCardProps {
  title: string
  summary: string
}

export const ArticleContentCard: React.FC<ArticleContentCardProps> = ({
  title,
  summary,
}) => {
  return (
    <Box
      sx={{
        mt: { xs: '-60px', md: '-95px' },
        position: 'relative',
        bgcolor: 'white',
        borderRadius: '5px',
        border: '1px solid #eaeaea',
        boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        mb: 4,
      }}
    >
      <Box sx={{ p: { xs: '24px', md: '34px 74px' } }}>
        <Typography
          variant='h4'
          component='h1'
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 400,
            fontSize: { xs: '20px', md: '24px' },
            lineHeight: 1.2,
            color: '#363636',
            textAlign: 'center',
            mb: 4,
          }}
        >
          {title}
        </Typography>

        <Typography
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: { xs: '16px', md: '18px' },
            lineHeight: 1.5,
            color: '#000',
          }}
        >
          {summary}
        </Typography>
      </Box>
    </Box>
  )
}
