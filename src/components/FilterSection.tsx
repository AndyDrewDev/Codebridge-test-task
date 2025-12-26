import React from 'react'
import { Box, Typography } from '@mui/material'
import { SearchBar } from './SearchBar'

interface FilterSectionProps {
  value: string
  onChange: (value: string) => void
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  value,
  onChange,
}) => {
  return (
    <Box sx={{ pt: { xs: 4, md: '50px' } }}>
      <Typography
        sx={{
          fontFamily: '"Montserrat", sans-serif',
          fontWeight: 600,
          fontSize: '16px',
          color: '#363636',
          mb: '10px',
        }}
      >
        Filter by keywords
      </Typography>
      <SearchBar value={value} onChange={onChange} />
    </Box>
  )
}
