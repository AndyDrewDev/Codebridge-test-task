import React from 'react'
import { Box } from '@mui/material'

interface HeroImageProps {
  src: string
  alt: string
}

export const HeroImage: React.FC<HeroImageProps> = ({ src, alt }) => {
  return (
    <Box
      component='img'
      src={src}
      alt={alt}
      sx={{
        width: '100%',
        height: { xs: '180px', md: '245px' },
        objectFit: 'cover',
      }}
      onError={(e) => {
        ;(e.target as HTMLImageElement).src =
          'https://via.placeholder.com/1440x245?text=No+Image'
      }}
    />
  )
}

