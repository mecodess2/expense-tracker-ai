'use client'

import { MonthlyData } from '@/types/expense'
import { formatCurrency } from '@/utils/formatters'

const CHART_WIDTH = 480
const CHART_HEIGHT = 160
const PAD_LEFT = 8
const PAD_RIGHT = 8
const PAD_TOP = 28
const PAD_BOTTOM = 28
const INNER_W = CHART_WIDTH - PAD_LEFT - PAD_RIGHT
const INNER_H = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM

interface MonthlyChartProps {
  data: MonthlyData[]
}

export function MonthlyChart({ data }: MonthlyChartProps) {
  const maxValue = Math.max(...data.map((d) => d.total), 1)
  const barCount = data.length
  const totalBarWidth = INNER_W / barCount
  const barWidth = totalBarWidth * 0.55
  const barGap = totalBarWidth * 0.45

  if (data.every((d) => d.total === 0)) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900 mb-4">Monthly Spending</h2>
        <div className="flex items-center justify-center h-40 text-slate-400">
          <p className="text-sm">No spending data yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-slate-900">Monthly Spending</h2>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded bg-indigo-600" /> Current
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded bg-indigo-200" /> Previous
          </span>
        </div>
      </div>

      <div className="overflow-hidden">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="w-full"
          style={{ height: '160px' }}
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = PAD_TOP + INNER_H - frac * INNER_H
            return (
              <line
                key={frac}
                x1={PAD_LEFT}
                y1={y}
                x2={CHART_WIDTH - PAD_RIGHT}
                y2={y}
                stroke="#f1f5f9"
                strokeWidth="1"
              />
            )
          })}

          {data.map((item, i) => {
            const barH = (item.total / maxValue) * INNER_H
            const x = PAD_LEFT + i * totalBarWidth + barGap / 2
            const y = PAD_TOP + INNER_H - barH
            const fill = item.isCurrentMonth ? '#4f46e5' : '#c7d2fe'

            return (
              <g key={`${item.month}-${item.year}`}>
                {/* Bar */}
                <rect
                  x={x}
                  y={Math.max(y, PAD_TOP)}
                  width={barWidth}
                  height={Math.max(barH, 2)}
                  fill={fill}
                  rx={4}
                  ry={4}
                />

                {/* Amount label above bar */}
                {item.total > 0 && (
                  <text
                    x={x + barWidth / 2}
                    y={Math.max(y - 5, PAD_TOP - 3)}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill={item.isCurrentMonth ? '#4338ca' : '#818cf8'}
                  >
                    {item.total >= 1000
                      ? `$${(item.total / 1000).toFixed(1)}k`
                      : `$${Math.round(item.total)}`}
                  </text>
                )}

                {/* Month label */}
                <text
                  x={x + barWidth / 2}
                  y={CHART_HEIGHT - 6}
                  textAnchor="middle"
                  fontSize="10"
                  fill={item.isCurrentMonth ? '#4f46e5' : '#94a3b8'}
                  fontWeight={item.isCurrentMonth ? '700' : '400'}
                >
                  {item.month}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Totals summary */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          6-month total:{' '}
          <span className="font-semibold text-slate-700">
            {formatCurrency(data.reduce((s, d) => s + d.total, 0))}
          </span>
        </p>
        <p className="text-xs text-slate-500">
          Peak:{' '}
          <span className="font-semibold text-slate-700">
            {formatCurrency(maxValue)}
          </span>
        </p>
      </div>
    </div>
  )
}
