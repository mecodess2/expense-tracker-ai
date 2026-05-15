'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Expense, CATEGORY_ICONS, CATEGORY_BADGE_CLASSES, CATEGORY_COLORS } from '@/types/expense'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { useExpenses } from '@/context/ExpenseContext'
import { DeleteConfirmModal } from './DeleteConfirmModal'
import clsx from 'clsx'

interface ExpenseItemProps {
  expense: Expense
}

export function ExpenseItem({ expense }: ExpenseItemProps) {
  const { openEditForm, deleteExpense } = useExpenses()
  const [showDelete, setShowDelete] = useState(false)

  return (
    <>
      <div className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors group">
        {/* Category indicator + icon */}
        <div
          className="w-1 h-10 rounded-full flex-shrink-0"
          style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
        />
        <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 text-base">
          {CATEGORY_ICONS[expense.category]}
        </div>

        {/* Description + meta */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">{expense.description}</p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span
              className={clsx(
                'text-xs font-medium px-1.5 py-0.5 rounded',
                CATEGORY_BADGE_CLASSES[expense.category]
              )}
            >
              {expense.category}
            </span>
            <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
          </div>
        </div>

        {/* Amount */}
        <span className="text-sm font-semibold text-slate-900 flex-shrink-0 tabular-nums">
          {formatCurrency(expense.amount)}
        </span>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={() => openEditForm(expense)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="Edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setShowDelete(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <DeleteConfirmModal
        expense={showDelete ? expense : null}
        onConfirm={() => {
          deleteExpense(expense.id)
          setShowDelete(false)
        }}
        onCancel={() => setShowDelete(false)}
      />
    </>
  )
}
