// Fallback mock data — only used automatically when the ATLAS backend
// (backend/main.py) can't be reached, so the dashboard UI can still be
// demoed / developed independently of the backend.

export const MOCK_JUNCTIONS = [
  { id: 'J0', name: 'Andheri WEH × SV Road', direction: 'Central', signal_state: 'NS', vehicle_count: 42, avg_waiting_time: 38.4, current_queue: { N: 14, S: 12, E: 9, W: 7 }, traffic_density: 0.58, congestion: 'Medium', green_time: 32, signal_countdown: 18, emergency: false, accident: false, ai_status: 'Active', ai_confidence: 74, last_reward: -0.12, avg_speed: 27.5 },
  { id: 'J1', name: 'WEH North Junction', direction: 'North', signal_state: 'EW', vehicle_count: 21, avg_waiting_time: 19.1, current_queue: { N: 6, S: 5, E: 5, W: 5 }, traffic_density: 0.31, congestion: 'Low', green_time: 24, signal_countdown: 9, emergency: false, accident: false, ai_status: 'Active', ai_confidence: 81, last_reward: -0.05, avg_speed: 36.2 },
  { id: 'J2', name: 'SV Road West Junction', direction: 'West', signal_state: 'NS', vehicle_count: 33, avg_waiting_time: 27.6, current_queue: { N: 9, S: 8, E: 8, W: 8 }, traffic_density: 0.44, congestion: 'Medium', green_time: 28, signal_countdown: 21, emergency: false, accident: false, ai_status: 'Active', ai_confidence: 69, last_reward: -0.09, avg_speed: 31.0 },
  { id: 'J3', name: 'SV Road East Junction', direction: 'East', signal_state: 'EW', vehicle_count: 15, avg_waiting_time: 12.8, current_queue: { N: 4, S: 4, E: 4, W: 3 }, traffic_density: 0.22, congestion: 'Low', green_time: 22, signal_countdown: 6, emergency: true, accident: false, ai_status: 'Active', ai_confidence: 88, last_reward: 0.02, avg_speed: 40.1 },
  { id: 'J4', name: 'WEH South Junction', direction: 'South', signal_state: 'NS', vehicle_count: 48, avg_waiting_time: 44.2, current_queue: { N: 16, S: 13, E: 10, W: 9 }, traffic_density: 0.66, congestion: 'High', green_time: 35, signal_countdown: 27, emergency: false, accident: true, ai_status: 'Active', ai_confidence: 63, last_reward: -0.18, avg_speed: 21.4 },
]

export const MOCK_OVERVIEW = {
  total_vehicles: 159,
  avg_waiting_time: 28.4,
  avg_speed: 31.2,
  throughput: 96,
  congestion_index: 44.2,
  congestion_label: 'Medium',
  avg_queue_length: 31.8,
  ai_mode: 'Reinforcement Learning — Q-Learning (multi-agent)',
  ai_mode_status: 'Active',
}

export const MOCK_STATUS = {
  running: false,
  emergency_mode: false,
  weather: 'clear',
  night_mode: false,
  rush_hour: false,
  tick: 0,
  server_time: '--:--:--',
}

const genSeries = (base, spread) =>
  Array.from({ length: 30 }, (_, i) => Math.max(0, Math.round(base + Math.sin(i / 3) * spread + (Math.random() - 0.5) * spread)))

export const MOCK_HISTORY = {
  vehicle_count: genSeries(150, 30),
  avg_waiting_time: genSeries(28, 8),
  queue_length: genSeries(30, 10),
  throughput: genSeries(90, 20),
  avg_speed: genSeries(32, 6),
  congestion: genSeries(45, 15),
}

export const MOCK_COMMUNICATIONS = [
  { time: '12:31:08', from: 'Central', to: 'East', type: 'TRAFFIC_HANDOFF', message: 'Incoming traffic — 42 vehicles, preparing extended green phase' },
  { time: '12:31:15', from: 'East', to: 'Central', type: 'ACK', message: 'East acknowledged — extending green window' },
  { time: '12:31:41', from: 'South', to: 'Central', type: 'TRAFFIC_HANDOFF', message: 'Incoming traffic — 18 vehicles, moderate density' },
]

export const MOCK_AI_DECISIONS = [
  {
    time: '12:31:08',
    junction: 'Andheri WEH × SV Road',
    message: 'East approach has the highest congestion. Green time increased from 30s to 45s.',
    predicted_reduction: 28,
    confidence: 92,
  },
]

export const MOCK_JUNCTION_DETAIL = (id) => {
  const base = MOCK_JUNCTIONS.find((j) => j.id === id) || MOCK_JUNCTIONS[0]
  return {
    ...base,
    incoming_roads: Object.entries(base.current_queue).map(([lane, vehicles]) => ({
      road: { N: 'North', S: 'South', E: 'East', W: 'West' }[lane],
      vehicles,
      predicted_incoming: Math.round(Math.random() * 5),
    })),
    current_algorithm: 'Q-Learning (tabular, per-junction agent)',
    epsilon: 0.15,
    priority_lane: 'N',
    signal_timeline: [
      { tick: 1, phase: 'NS', green_time: 28 },
      { tick: 2, phase: 'EW', green_time: 24 },
      { tick: 3, phase: 'NS', green_time: 32 },
    ],
    ai_recommendation: 'Maintain extended green on North approach; watch adjacent junctions for inbound spillover.',
  }
}
