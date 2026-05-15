'use client'

import Link from 'next/link'
import { ArrowRight, Pencil, Trash2 } from 'lucide-react'
import { Expense, CATEGORY_ICONS, CATEGORY_BADGE_CLASSES } from '@/types/expense'
import { formatCurrency, formatDateRelative } from '@/utils/formatters'
import { useExpenses } from '@/context/ExpenseContext'
import { useState } from 'react'
import { DeleteConfirmModal } from './DeleteConfirmModal'
import clsx from 'clsx'

interface RecentExpensesProps {
  expenses: Expense[]
}

export function RecentExpenses({ expenses }: RecentExpensesProps) {
  const { openEditForm, deleteExpense } = useExpenses()
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null)

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900 mb-4">Recent Expenses</h2>
        <div className="flex flex-col items-center justify-center h-32 text-slate-400">
          <p className="text-sm">No expenses yet</p>
          <p className="text-xs mt-1">Add your first expense to get started</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-base font-semibold text-slate-900">Recent Expenses</h2>
          <Link
            href="/expenses"
            className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-slate-50">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors group"
            >
              {/* Icon */}
              <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 text-base">
                {CATEGORY_ICONS[expense.category]}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {expense.description}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={clsx(
                      'text-xs font-medium px-1.5 py-0.5 rounded',
                      CATEGORY_BADGE_CLASSES[expense.category]
                    )}
                  >
                    {expense.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {formatDateRelative(expense.date)}
                  </span>
                </div>
              </div>

              {/* Amount */}
              <span className="text-sm font-semibold text-slate-900 flex-shrink-0">
                {formatCurrency(expense.amount)}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEditForm(expense)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                  title="Edit expense"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeletingExpense(expense)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete expense"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DeleteConfirmModal
        expense={deletingExpense}
        onConfirm={() => {
          if (deletingExpense) deleteExpense(deletingExpense.id)
          setDeletingExpense(null)
        }}
        onCancel={() => setDeletingExpense(null)}
      />
    </>
  )
}
