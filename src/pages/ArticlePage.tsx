import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Box } from '@mui/material'
import { useArticlesStore } from '../store/articlesStore'
import { BackButton } from '../components/BackButton'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { PageContainer } from '../components/PageContainer'
import { HeroImage } from '../components/HeroImage'
import { ArticleContentCard } from '../components/ArticleContentCard'
import { EmptyState } from '../components/EmptyState'

export const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const articles = useArticlesStore((state) => state.articles)
  const loadArticles = useArticlesStore((state) => state.loadArticles)
  const isLoading = useArticlesStore((state) => state.isLoading)

  const article = id ? articles?.find((a) => a.id === parseInt(id)) : null

  useEffect(() => {
    if (articles.length === 0) {
      loadArticles()
    }
  }, [articles.length, loadArticles])

  if (isLoading) {
    return <LoadingSpinner fullScreen />
  }

  if (!article) {
    return (
      <PageContainer>
        <Box sx={{ py: 6 }}>
          <BackButton iconSize={16} sx={{ mb: 4 }} />
          <EmptyState message='Article not found' variant='h5' />
        </Box>
      </PageContainer>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'white' }}>
      <HeroImage src={article.image_url} alt={article.title} />

      <Box
        sx={{
          maxWidth: '1440px',
          mx: 'auto',
          px: { xs: 2, sm: 4, md: '75px' },
        }}
      >
        <ArticleContentCard title={article.title} summary={article.summary} />
        <BackButton sx={{ pb: 6 }} />
      </Box>
    </Box>
  )
}
