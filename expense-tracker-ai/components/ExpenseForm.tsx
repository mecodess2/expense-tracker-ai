'use client'

import { useEffect, useRef, useState } from 'react'
import { X, DollarSign, AlertCircle } from 'lucide-react'
import { Expense, ExpenseCategory, CATEGORIES, CATEGORY_ICONS, CATEGORY_BADGE_CLASSES } from '@/types/expense'
import { getTodayString } from '@/utils/formatters'
import clsx from 'clsx'

interface FormState {
  description: string
  amount: string
  date: string
  category: ExpenseCategory
}

interface FormErrors {
  description?: string
  amount?: string
  date?: string
}

interface ExpenseFormProps {
  isOpen: boolean
  onClose: () => void
  expense: Expense | null
  onSubmit: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void
}

const defaultForm = (): FormState => ({
  description: '',
  amount: '',
  date: getTodayString(),
  category: 'Food',
})

export function ExpenseForm({ isOpen, onClose, expense, onSubmit }: ExpenseFormProps) {
  const [form, setForm] = useState<FormState>(defaultForm())
  const [errors, setErrors] = useState<FormErrors>({})
  const descRef = useRef<HTMLInputElement>(null)

  const isEditing = !!expense

  useEffect(() => {
    if (isOpen) {
      if (expense) {
        setForm({
          description: expense.description,
          amount: expense.amount.toString(),
          date: expense.date,
          category: expense.category,
        })
      } else {
        setForm(defaultForm())
      }
      setErrors({})
      setTimeout(() => descRef.current?.focus(), 80)
    }
  }, [isOpen, expense])

  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    const desc = form.description.trim()
    if (!desc) newErrors.description = 'Description is required'
    else if (desc.length < 2) newErrors.description = 'Must be at least 2 characters'
    else if (desc.length > 200) newErrors.description = 'Must be 200 characters or less'

    if (!form.amount) {
      newErrors.amount = 'Amount is required'
    } else {
      const val = parseFloat(form.amount)
      if (isNaN(val) || val <= 0) newErrors.amount = 'Enter a valid positive amount'
      else if (val > 999999.99) newErrors.amount = 'Amount is too large'
    }

    if (!form.date) newErrors.date = 'Date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    onSubmit({
      description: form.description.trim(),
      amount: Math.round(parseFloat(form.amount) * 100) / 100,
      date: form.date,
      category: form.category,
    })
    onClose()
  }

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={clsx(
          'fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {isEditing ? 'Edit Expense' : 'Add Expense'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {isEditing ? 'Update the expense details below' : 'Fill in the details of your expense'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <input
              ref={descRef}
              type="text"
              value={form.description}
              onChange={set('description')}
              placeholder="What did you spend on?"
              className={clsx(
                'w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors',
                errors.description
                  ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white'
              )}
            />
            {errors.description && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
              </p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number"
                value={form.amount}
                onChange={set('amount')}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                max="999999.99"
                className={clsx(
                  'w-full pl-9 pr-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors',
                  errors.amount
                    ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white'
                )}
              />
            </div>
            {errors.amount && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.amount}
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={form.date}
              onChange={set('date')}
              max={getTodayString()}
              className={clsx(
                'w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors',
                errors.date
                  ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100 bg-red-50'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white'
              )}
            />
            {errors.date && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.date}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                  className={clsx(
                    'flex flex-col items-center gap-1 px-2 py-3 rounded-xl border-2 text-xs font-medium transition-all',
                    form.category === cat
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <span className="text-xl">{CATEGORY_ICONS[cat]}</span>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Selected category preview */}
          <div className="bg-slate-50 rounded-lg px-4 py-3 flex items-center gap-3">
            <span className="text-2xl">{CATEGORY_ICONS[form.category]}</span>
            <div>
              <p className="text-xs text-slate-500">Selected Category</p>
              <span
                className={clsx(
                  'text-sm font-medium px-2 py-0.5 rounded',
                  CATEGORY_BADGE_CLASSES[form.category]
                )}
              >
                {form.category}
              </span>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            form="expense-form"
            onClick={handleSubmit}
            className="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-medium text-white transition-colors"
          >
            {isEditing ? 'Save Changes' : 'Add Expense'}
          </button>
        </div>
      </div>
    </>
  )
}
