import React from 'react'
import { CardMedia } from '@mui/material'

interface ArticleImageProps {
  src: string
  alt: string
  height?: string
  fallbackText?: string
}

export const ArticleImage: React.FC<ArticleImageProps> = ({
  src,
  alt,
  height = '217px',
  fallbackText = 'No+Image',
}) => {
  return (
    <CardMedia
      component='img'
      image={src}
      alt={alt}
      sx={{
        height,
        objectFit: 'cover',
      }}
      onError={(e) => {
        ;(
          e.target as HTMLImageElement
        ).src = `https://via.placeholder.com/400x217?text=${fallbackText}`
      }}
    />
  )
}
