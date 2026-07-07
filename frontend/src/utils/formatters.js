export function formatNumber(value, decimals = 0) {
  if (value === null || value === undefined || Number.isNaN(value)) return '--'
  return Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function congestionBadgeClass(label) {
  switch ((label || '').toLowerCase()) {
    case 'low': return 'badge-low'
    case 'medium': return 'badge-medium'
    case 'high': return 'badge-high'
    case 'severe': return 'badge-severe'
    default: return 'badge-low'
  }
}

export function directionIcon(direction) {
  return { North: '↑', South: '↓', East: '→', West: '←', Central: '⊙' }[direction] || '•'
}
