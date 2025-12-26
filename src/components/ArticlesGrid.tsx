import React from 'react'
import { Box, Alert } from '@mui/material'
import { ArticleCard } from './ArticleCard'
import { LoadingSpinner } from './LoadingSpinner'
import { EmptyState } from './EmptyState'
import type { Article } from '../types/article'

interface ArticlesGridProps {
  articles: Article[]
  isLoading: boolean
  error: string | null
  searchQuery: string
}

export const ArticlesGrid: React.FC<ArticlesGridProps> = ({
  articles,
  isLoading,
  error,
  searchQuery,
}) => {
  return (
    <Box sx={{ pb: 10 }}>
      {isLoading && <LoadingSpinner />}

      {error && (
        <Alert severity='error' sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {!isLoading && !error && articles.length === 0 && searchQuery && (
        <EmptyState message={`No articles found matching "${searchQuery}"`} />
      )}

      {!isLoading && !error && (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            },
            gap: { xs: '16px', sm: '24px', md: '45px' },
            justifyItems: { xs: 'stretch', md: 'center' },
          }}
        >
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </Box>
      )}
    </Box>
  )
}
