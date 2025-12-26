import React from 'react'
import { TextField, InputAdornment, SvgIcon } from '@mui/material'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

const SearchIconCustom = () => (
  <SvgIcon sx={{ fontSize: 20 }} viewBox='0 0 20 20'>
    <path
      d='M15.7832 14.3911L20 18.6069L18.6069 20L14.3911 15.7832C12.8224 17.0407 10.8713 17.7246 8.86088 17.7218C3.96968 17.7218 0 13.7521 0 8.86088C0 3.96968 3.96968 0 8.86088 0C13.7521 0 17.7218 3.96968 17.7218 8.86088C17.7246 10.8713 17.0407 12.8224 15.7832 14.3911ZM13.8082 13.6605C15.0577 12.3756 15.7555 10.6532 15.7527 8.86088C15.7527 5.05267 12.6681 1.96909 8.86088 1.96909C5.05267 1.96909 1.96909 5.05267 1.96909 8.86088C1.96909 12.6681 5.05267 15.7527 8.86088 15.7527C10.6532 15.7555 12.3756 15.0577 13.6605 13.8082L13.8082 13.6605Z'
      fill='#575757'
    />
  </SvgIcon>
)

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <TextField
      fullWidth
      variant='outlined'
      placeholder='Search by keywords...'
      value={value}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position='start' sx={{ mr: '20px' }}>
              <SearchIconCustom />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        width: { xs: '100%', md: '600px' },
        maxWidth: '600px',
        '& .MuiOutlinedInput-root': {
          height: '50px',
          paddingLeft: '20px',
          borderRadius: '5px',
          backgroundColor: '#fff',
          border: '1px solid #eaeaea',
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.05)',
          fontFamily: '"Montserrat", sans-serif',
          fontSize: '16px',
          '& fieldset': {
            border: 'none',
          },
          '&:hover': {
            borderColor: '#d0d0d0',
          },
          '&.Mui-focused': {
            borderColor: '#363636',
          },
        },
        '& .MuiInputBase-input': {
          padding: '12px 0',
          fontSize: '16px',
          color: '#575757',
          fontFamily: '"Montserrat", sans-serif',
        },
      }}
    />
  )
}
