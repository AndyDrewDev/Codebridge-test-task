import React from 'react'
import { Card, CardContent } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { Article } from '../types/article'
import { useHighlightText } from '../hooks/useHighlightText'
import { useArticlesStore } from '../store/articlesStore'
import { truncateText } from '../utils/truncateText'
import { ArticleImage } from './ArticleImage'
import { ArticleTitle } from './ArticleTitle'
import { ArticleSummary } from './ArticleSummary'
import { DateDisplay } from './DateDisplay'
import { ReadMoreLink } from './ReadMoreLink'

interface ArticleCardProps {
  article: Article
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const navigate = useNavigate()
  const searchQuery = useArticlesStore((state) => state.searchQuery)
  const { highlightText } = useHighlightText(searchQuery)

  const shouldShortenTitle =
    article.summary.length > 50 && article.title.length > 60
  const truncatedTitle = truncateText(
    article.title,
    shouldShortenTitle ? 60 : 100
  )
  const truncatedSummary = truncateText(article.summary)

  return (
    <Card
      onClick={() => navigate(`/article/${article.id}`)}
      className='cursor-pointer flex flex-col'
      sx={{
        width: { xs: '100%', sm: '100%', md: '400px' },
        maxWidth: { xs: 'none', md: '400px' },
        height: { xs: 'auto', md: '530px' },
        minHeight: { xs: '450px', md: '530px' },
        borderRadius: '5px',
        border: '1px solid #eaeaea',
        boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.05)',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.12)',
          transform: 'scale(1.02)',
        },
      }}
    >
      <ArticleImage src={article.image_url} alt={article.title} />

      <CardContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          p: '25px',
          pb: '25px',
          '&:last-child': { pb: '25px' },
        }}
      >
        <DateDisplay date={article.published_at} />
        <ArticleTitle title={article.title}>
          {highlightText(truncatedTitle)}
        </ArticleTitle>
        <ArticleSummary>{highlightText(truncatedSummary)}</ArticleSummary>
        <ReadMoreLink />
      </CardContent>
    </Card>
  )
}
