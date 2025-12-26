import { useEffect } from 'react'
import { useArticlesStore } from '../store/articlesStore'

export const useArticles = () => {
  const {
    articles,
    isLoading,
    error,
    loadArticles,
    getFilteredArticles,
    searchQuery,
    setSearchQuery,
  } = useArticlesStore()

  useEffect(() => {
    if (articles.length === 0 && !isLoading) {
      loadArticles()
    }
  }, [articles.length, isLoading, loadArticles])

  return {
    articles,
    filteredArticles: getFilteredArticles(),
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
  }
}
