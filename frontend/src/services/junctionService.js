import axiosClient from '../api/axiosClient'
import { MOCK_JUNCTIONS, MOCK_JUNCTION_DETAIL } from '../data/mockData'

export async function getJunctions() {
  try {
    const { data } = await axiosClient.get('/api/junctions')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_JUNCTIONS, isMock: true }
  }
}

export async function getJunctionDetail(id) {
  try {
    const { data } = await axiosClient.get(`/api/junctions/${id}`)
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_JUNCTION_DETAIL(id), isMock: true }
  }
}
