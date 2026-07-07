import axiosClient from '../api/axiosClient'
import { MOCK_OVERVIEW, MOCK_HISTORY } from '../data/mockData'

export async function getOverview() {
  try {
    const { data } = await axiosClient.get('/api/overview')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_OVERVIEW, isMock: true }
  }
}

export async function getAnalyticsHistory() {
  try {
    const { data } = await axiosClient.get('/api/analytics/history')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_HISTORY, isMock: true }
  }
}
