import React from 'react'
import { PageContainer } from '../components/PageContainer'
import { FilterSection } from '../components/FilterSection'
import { ResultsHeader } from '../components/ResultsHeader'
import { ArticlesGrid } from '../components/ArticlesGrid'
import { useArticles } from '../hooks/useArticles'

export const HomePage: React.FC = () => {
  const { filteredArticles, isLoading, error, searchQuery, setSearchQuery } =
    useArticles()

  return (
    <PageContainer>
      <FilterSection value={searchQuery} onChange={setSearchQuery} />
      <ResultsHeader count={filteredArticles.length} />
      <ArticlesGrid
        articles={filteredArticles}
        isLoading={isLoading}
        error={error}
        searchQuery={searchQuery}
      />
    </PageContainer>
  )
}
