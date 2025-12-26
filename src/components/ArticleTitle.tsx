import React from 'react'
import { Typography, Tooltip } from '@mui/material'

interface ArticleTitleProps {
  title: string
  children: React.ReactNode
}

export const ArticleTitle: React.FC<ArticleTitleProps> = ({
  title,
  children,
}) => {
  return (
    <Tooltip
      title={title.length > 100 ? title : ''}
      placement='bottom-start'
      enterDelay={300}
      arrow
    >
      <Typography
        variant='h6'
        component='h2'
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          fontSize: '24px',
          fontWeight: 400,
          lineHeight: 'normal',
          color: '#363636',
          mb: '20px',
          minHeight: '58px',
        }}
      >
        {children}
      </Typography>
    </Tooltip>
  )
}
