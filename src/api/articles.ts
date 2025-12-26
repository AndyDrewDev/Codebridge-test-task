import axios from 'axios'
import type { ArticlesResponse } from '../types/article'

const API_BASE = 'https://api.spaceflightnewsapi.net/v4'

export const fetchArticles = async (limit = 100): Promise<ArticlesResponse> => {
  const response = await axios.get<ArticlesResponse>(`${API_BASE}/articles`, {
    params: { limit },
  })
  return response.data
}
