import {
  Bar,
  Cell,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { TrendDay } from '../types/issueDossier'
import './IncidentTrendChart.css'

interface IncidentTrendChartProps {
  data: TrendDay[]
}

interface TooltipPayload {
  payload: TrendDay
}

function TrendTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: TooltipPayload[]
}) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload

  return (
    <div className="incident-trend-tooltip">
      <span className="incident-trend-tooltip__day">{point.day}</span>
      <span className="incident-trend-tooltip__count">{point.count} reports</span>
      {point.urgent && (
        <span className="incident-trend-tooltip__flag">Elevated volume</span>
      )}
    </div>
  )
}

export default function IncidentTrendChart({ data }: IncidentTrendChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1)
  const yMax = Math.ceil(maxCount * 1.15)

  return (
    <div className="incident-trend-chart">
      <ResponsiveContainer width="100%" height={168}>
        <ComposedChart
          data={data}
          margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="trendBarNormal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b8c0bc" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#d8dadc" stopOpacity={0.85} />
            </linearGradient>
            <linearGradient id="trendBarUrgent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d32f2f" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#ba1a1a" stopOpacity={0.9} />
            </linearGradient>
            <linearGradient id="trendLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#75958a" />
              <stop offset="100%" stopColor="#0d2c24" />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke="var(--color-outline-variant)"
            strokeDasharray="4 4"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            tick={{
              fontSize: 11,
              fill: '#727975',
              fontFamily: 'JetBrains Mono, monospace',
              fontWeight: 600,
            }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            width={28}
            domain={[0, yMax]}
            tick={{
              fontSize: 10,
              fill: '#727975',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          />

          <Tooltip
            content={<TrendTooltip />}
            cursor={{ fill: 'rgba(13, 44, 36, 0.04)', radius: 4 }}
          />

          <Bar
            dataKey="count"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          >
            {data.map((entry) => (
              <Cell
                key={entry.day}
                fill={entry.urgent ? 'url(#trendBarUrgent)' : 'url(#trendBarNormal)'}
              />
            ))}
          </Bar>

          <Line
            type="monotone"
            dataKey="count"
            stroke="url(#trendLine)"
            strokeWidth={2.5}
            dot={{
              r: 4,
              strokeWidth: 2,
              stroke: '#0d2c24',
              fill: '#ffffff',
            }}
            activeDot={{
              r: 5,
              strokeWidth: 2,
              stroke: '#0d2c24',
              fill: '#c8eadd',
            }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
