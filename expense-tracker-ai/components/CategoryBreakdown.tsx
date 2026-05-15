'use client'

import { useMemo } from 'react'
import { CATEGORY_COLORS, CATEGORY_ICONS, CategorySummary } from '@/types/expense'
import { formatCurrency } from '@/utils/formatters'

const R = 54
const STROKE_WIDTH = 24
const CX = 80
const CY = 80
const CIRCUMFERENCE = 2 * Math.PI * R
const GAP = 3

interface CategoryBreakdownProps {
  data: CategorySummary[]
}

export function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const segments = useMemo(() => {
    let accumulated = 0
    return data.map((item) => {
      const dash = Math.max((item.percentage / 100) * CIRCUMFERENCE - GAP, 0)
      const offset = -accumulated
      accumulated += (item.percentage / 100) * CIRCUMFERENCE
      return { ...item, dash, offset }
    })
  }, [data])

  const totalAmount = data.reduce((s, d) => s + d.total, 0)

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900 mb-4">Spending by Category</h2>
        <div className="flex items-center justify-center h-48 text-slate-400">
          <p className="text-sm">No expenses yet</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900 mb-5">Spending by Category</h2>
      <div className="flex items-center gap-6">
        {/* Donut Chart */}
        <div className="relative flex-shrink-0">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle
              cx={CX} cy={CY} r={R}
              fill="none"
              stroke="#f1f5f9"
              strokeWidth={STROKE_WIDTH}
            />
            {segments.map(({ category, dash, offset }) => (
              <circle
                key={category}
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke={CATEGORY_COLORS[category]}
                strokeWidth={STROKE_WIDTH - 2}
                strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
                strokeDashoffset={offset}
                transform={`rotate(-90 ${CX} ${CY})`}
                strokeLinecap="butt"
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs text-slate-400 font-medium">Total</span>
            <span className="text-sm font-bold text-slate-900 leading-tight">
              {totalAmount >= 1000
                ? `$${(totalAmount / 1000).toFixed(1)}k`
                : `$${Math.round(totalAmount)}`}
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 min-w-0 space-y-2.5">
          {data.slice(0, 6).map(({ category, total, percentage }) => (
            <div key={category} className="flex items-center gap-2">
              <span className="text-base leading-none">{CATEGORY_ICONS[category]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-700 truncate">{category}</span>
                  <span className="text-xs text-slate-500 ml-2 flex-shrink-0">
                    {percentage.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className="h-1.5 rounded-full transition-all duration-700"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: CATEGORY_COLORS[category],
                    }}
                  />
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-800 flex-shrink-0 w-16 text-right">
                {formatCurrency(total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
