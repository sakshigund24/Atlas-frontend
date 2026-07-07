import { AreaChart, Area, ResponsiveContainer, YAxis, Tooltip } from 'recharts'

const COLORS = {
  cyan: '#22d3ee',
  green: '#34e89e',
  blue: '#3ba7ff',
  amber: '#fbbf24',
  red: '#fb5b5b',
}

export default function MiniAreaChart({ data = [], color = 'cyan', height = 70 }) {
  const stroke = COLORS[color] || COLORS.cyan
  const points = data.map((v, i) => ({ i, v }))
  const gradId = `grad-${color}`

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={points} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={0.45} />
            <stop offset="100%" stopColor={stroke} stopOpacity={0} />
          </linearGradient>
        </defs>
        <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
        <Tooltip
          contentStyle={{ background: '#0d1220', border: '1px solid rgba(34,211,238,0.25)', borderRadius: 8, fontSize: 11 }}
          labelFormatter={() => ''}
          formatter={(v) => [v, 'value']}
        />
        <Area type="monotone" dataKey="v" stroke={stroke} strokeWidth={2} fill={`url(#${gradId})`} isAnimationActive animationDuration={600} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
