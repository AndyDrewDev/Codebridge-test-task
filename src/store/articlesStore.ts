import { create } from 'zustand'
import type { Article } from '../types/article'
import { fetchArticles } from '../api/articles'

interface ArticlesState {
  articles: Article[]
  isLoading: boolean
  error: string | null
  searchQuery: string
  setSearchQuery: (query: string) => void
  loadArticles: () => Promise<void>
  getFilteredArticles: () => Article[]
}

const countKeywordMatches = (text: string, keywords: string[]): number => {
  const lowerText = text.toLowerCase()
  return keywords.reduce((count, keyword) => {
    if (keyword && lowerText.includes(keyword.toLowerCase())) {
      return count + 1
    }
    return count
  }, 0)
}

export const useArticlesStore = create<ArticlesState>((set, get) => ({
  articles: [],
  isLoading: false,
  error: null,
  searchQuery: '',

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  loadArticles: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await fetchArticles()
      set({ articles: response.results, isLoading: false })
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to load articles',
        isLoading: false,
      })
    }
  },

  getFilteredArticles: () => {
    const { articles, searchQuery } = get()

    if (!searchQuery.trim()) {
      return articles
    }

    const keywords = searchQuery
      .trim()
      .split(/\s+/)
      .filter((k) => k.length > 0)

    if (keywords.length === 0) {
      return articles
    }

    const matchedArticles = articles.filter((article) => {
      const titleLower = article.title.toLowerCase()
      const summaryLower = article.summary.toLowerCase()

      return keywords.some((keyword) => {
        const kw = keyword.toLowerCase()
        return titleLower.includes(kw) || summaryLower.includes(kw)
      })
    })

    return matchedArticles.sort((a, b) => {
      const aTitleMatches = countKeywordMatches(a.title, keywords)
      const bTitleMatches = countKeywordMatches(b.title, keywords)

      if (aTitleMatches !== bTitleMatches) {
        return bTitleMatches - aTitleMatches
      }

      const aSummaryMatches = countKeywordMatches(a.summary, keywords)
      const bSummaryMatches = countKeywordMatches(b.summary, keywords)

      return bSummaryMatches - aSummaryMatches
    })
  },
}))
