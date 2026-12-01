import { useSuspenseQuery } from '@tanstack/react-query'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { dashboardQueries } from '../queries'
import { formatNumber } from '../format'

// 차트 색은 테마 토큰(--chart-1 등)을 그대로 써서 다크 모드에서도 맞춰진다
export default function OrderTrendChart() {
  const {
    data: { dailyOrderCounts },
  } = useSuspenseQuery(dashboardQueries.summary())

  if (!dailyOrderCounts || dailyOrderCounts.length === 0) {
    return <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">주문 데이터가 없습니다.</div>
  }

  // 날짜 순서대로 정렬 (오래된 날짜부터). 쿼리 캐시 원본을 바꾸지 않도록 복사본을 정렬한다
  const sortedData = [...dailyOrderCounts].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const chartData = sortedData.map((item) => {
    const dateObj = new Date(item.date + 'T00:00:00') // 시간을 명시적으로 추가하여 타임존 문제 방지
    const orderCount = typeof item.orderCount === 'number' ? item.orderCount : Number(item.orderCount) || 0
    return { date: `${dateObj.getMonth() + 1}/${dateObj.getDate()}`, orders: orderCount }
  })

  const total = chartData.reduce((sum, d) => sum + d.orders, 0)
  const maxValue = Math.max(...chartData.map((d) => d.orders), 0)

  return (
    <div>
      <p className="text-2xl font-semibold tracking-tight tabular-nums">
        {formatNumber(total)}
        <span className="ml-1 text-sm font-normal text-muted-foreground">건</span>
      </p>
      <div className="mt-3 h-[180px] w-full sm:h-[200px]" role="img" aria-label={`최근 7일 주문 수: ${chartData.map((d) => `${d.date} ${d.orders}건`).join(', ')}`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="orderTrendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.28} />
                <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
            <YAxis allowDecimals={false} domain={[0, maxValue > 0 ? 'auto' : 4]} tickLine={false} axisLine={false} width={32} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
            <Tooltip cursor={{ stroke: 'var(--border)' }} content={({ active, payload, label }) => <ChartTooltip active={active} value={payload?.[0]?.value} label={label} />} />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="var(--chart-1)"
              strokeWidth={2}
              fill="url(#orderTrendFill)"
              dot={{ r: 3, fill: 'var(--card)', stroke: 'var(--chart-1)', strokeWidth: 2 }}
              activeDot={{ r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function ChartTooltip({ active, value, label }: { active?: boolean; value?: unknown; label?: unknown }) {
  if (!active || value === undefined) return null
  return (
    <div className="rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-md">
      <p className="text-muted-foreground">{String(label ?? '')}</p>
      <p className="font-semibold tabular-nums">{formatNumber(Number(value ?? 0))}건</p>
    </div>
  )
}
