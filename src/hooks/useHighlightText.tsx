import React from 'react'

export const useHighlightText = (searchQuery: string) => {
  const highlightText = (text: string): React.ReactNode => {
    if (!searchQuery.trim()) {
      return text
    }

    const keywords = searchQuery
      .trim()
      .split(/\s+/)
      .filter((k) => k.length > 0)

    if (keywords.length === 0) {
      return text
    }

    const pattern = new RegExp(
      `(${keywords
        .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('|')})`,
      'gi'
    )

    const parts = text.split(pattern)

    return parts.map((part, index) => {
      const isMatch = keywords.some(
        (keyword) => part.toLowerCase() === keyword.toLowerCase()
      )

      if (isMatch) {
        return (
          <span
            key={index}
            style={{
              backgroundColor: 'rgba(255, 246, 25, 0.63)',
              paddingLeft: '5px',
              paddingRight: '5px',
              marginLeft: '-5px',
              marginRight: '-5px',
            }}
          >
            {part}
          </span>
        )
      }
      return part
    })
  }

  return { highlightText }
}
