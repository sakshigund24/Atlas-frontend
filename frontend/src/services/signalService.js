import axiosClient from '../api/axiosClient'
import { MOCK_AI_DECISIONS } from '../data/mockData'

export async function getAIDecisions() {
  try {
    const { data } = await axiosClient.get('/api/ai-decisions')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_AI_DECISIONS, isMock: true }
  }
}
