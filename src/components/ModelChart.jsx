import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import EmptyState from './EmptyState.jsx'

const tooltipStyle = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  color: 'var(--text)',
  fontSize: '12px',
}

export default function ModelChart({ data = [], xKey = 'name', series = [], height = 280 }) {
  if (!data.length || !series.length) {
    return (
      <div className="model-chart-empty" style={{ minHeight: height }}>
        <EmptyState
          icon="chart"
          title="暂无模型数据"
          description="图表组件已就绪。后续接入真实模型计算结果后，将在这里展示指标与科研曲线。"
        />
      </div>
    )
  }

  return (
    <div className="model-chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 12, right: 18, bottom: 4, left: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} />
          <XAxis
            dataKey={xKey}
            stroke="var(--text-muted)"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: 'var(--border)' }}
          />
          <YAxis
            stroke="var(--text-muted)"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={44}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: 'var(--text)', fontWeight: 600 }}
            cursor={{ stroke: 'var(--border)' }}
          />
          {series.map((item) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.label}
              stroke={item.color ?? 'var(--chart-1)'}
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 2, fill: 'var(--surface)' }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
