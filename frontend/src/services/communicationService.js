import axiosClient from '../api/axiosClient'
import { MOCK_COMMUNICATIONS } from '../data/mockData'

export async function getCommunications() {
  try {
    const { data } = await axiosClient.get('/api/communications')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_COMMUNICATIONS, isMock: true }
  }
}
