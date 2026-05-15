'use client'

import { DollarSign, TrendingUp, TrendingDown, Calendar, Clock, ArrowUpRight } from 'lucide-react'
import { formatCurrency, getPercentChange } from '@/utils/formatters'
import clsx from 'clsx'

interface Stats {
  totalSpent: number
  thisMonthSpent: number
  lastMonthSpent: number
  thisWeekSpent: number
  avgTransaction: number
}

interface SummaryCardsProps {
  stats: Stats
}

export function SummaryCards({ stats }: SummaryCardsProps) {
  const monthChange = getPercentChange(stats.thisMonthSpent, stats.lastMonthSpent)
  const isMonthUp = monthChange > 0

  const cards = [
    {
      label: 'Total Spent',
      value: formatCurrency(stats.totalSpent),
      icon: DollarSign,
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      sub: `${stats.thisMonthSpent > 0 ? formatCurrency(stats.thisMonthSpent) + ' this month' : 'No expenses yet'}`,
    },
    {
      label: 'This Month',
      value: formatCurrency(stats.thisMonthSpent),
      icon: Calendar,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      trend: stats.lastMonthSpent > 0 ? monthChange : null,
      sub:
        stats.lastMonthSpent > 0
          ? `vs ${formatCurrency(stats.lastMonthSpent)} last month`
          : 'No data for last month',
    },
    {
      label: 'This Week',
      value: formatCurrency(stats.thisWeekSpent),
      icon: Clock,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      sub: 'Last 7 days',
    },
    {
      label: 'Avg Transaction',
      value: formatCurrency(stats.avgTransaction),
      icon: ArrowUpRight,
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      sub: 'Per expense',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className={clsx('w-10 h-10 rounded-lg flex items-center justify-center', card.iconBg)}>
              <card.icon className={clsx('w-5 h-5', card.iconColor)} />
            </div>
            {card.trend !== null && card.trend !== undefined && (
              <div
                className={clsx(
                  'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full',
                  isMonthUp
                    ? 'bg-red-50 text-red-600'
                    : 'bg-green-50 text-green-600'
                )}
              >
                {isMonthUp ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(card.trend).toFixed(0)}%
              </div>
            )}
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-slate-900">{card.value}</p>
            <p className="text-sm text-slate-500 mt-0.5">{card.label}</p>
          </div>
          <p className="text-xs text-slate-400 mt-2">{card.sub}</p>
        </div>
      ))}
    </div>
  )
}
