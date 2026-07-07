import axiosClient from '../api/axiosClient'
import { MOCK_STATUS } from '../data/mockData'

export async function getStatus() {
  try {
    const { data } = await axiosClient.get('/api/status')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_STATUS, isMock: true }
  }
}

export async function startSimulation() {
  try {
    const { data } = await axiosClient.post('/api/simulation/start')
    return { data, isMock: false }
  } catch (err) {
    return { data: { ...MOCK_STATUS, running: true }, isMock: true }
  }
}

export async function pauseSimulation() {
  try {
    const { data } = await axiosClient.post('/api/simulation/pause')
    return { data, isMock: false }
  } catch (err) {
    return { data: { ...MOCK_STATUS, running: false }, isMock: true }
  }
}

export async function resetSimulation() {
  try {
    const { data } = await axiosClient.post('/api/simulation/reset')
    return { data, isMock: false }
  } catch (err) {
    return { data: MOCK_STATUS, isMock: true }
  }
}

export async function setEmergencyMode(value) {
  try {
    const { data } = await axiosClient.post(`/api/simulation/emergency/${value}`)
    return { data, isMock: false }
  } catch (err) {
    return { data: { ...MOCK_STATUS, emergency_mode: value }, isMock: true }
  }
}

export async function triggerEvent(eventType) {
  try {
    const { data } = await axiosClient.post(`/api/events/${eventType}`)
    return { data, isMock: false }
  } catch (err) {
    return { data: { triggered: eventType, mock: true }, isMock: true }
  }
}
