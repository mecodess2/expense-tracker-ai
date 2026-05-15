'use client'

import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { Expense } from '@/types/expense'
import { formatCurrency } from '@/utils/formatters'

interface DeleteConfirmModalProps {
  expense: Expense | null
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteConfirmModal({ expense, onConfirm, onCancel }: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!expense) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [expense, onCancel])

  if (!expense) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 animate-scale-in">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>

          <h3 className="text-lg font-semibold text-slate-900 mb-1">Delete Expense?</h3>
          <p className="text-sm text-slate-500 mb-2">
            Are you sure you want to delete:
          </p>
          <div className="bg-slate-50 rounded-lg px-4 py-2 mb-1 w-full">
            <p className="text-sm font-medium text-slate-800 truncate">
              &quot;{expense.description}&quot;
            </p>
            <p className="text-sm text-slate-500 mt-0.5">
              {formatCurrency(expense.amount)} · {expense.category}
            </p>
          </div>
          <p className="text-xs text-red-500 mt-2 mb-6">This action cannot be undone.</p>

          <div className="flex gap-3 w-full">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-sm font-medium text-white transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
