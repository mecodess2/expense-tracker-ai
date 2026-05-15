'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  ReactNode,
} from 'react'
import { format, subMonths, parseISO, isSameMonth, isSameYear } from 'date-fns'
import {
  Expense,
  ExpenseCategory,
  CategorySummary,
  MonthlyData,
} from '@/types/expense'
import { SAMPLE_EXPENSES } from '@/data/sampleData'

interface ToastState {
  id: string
  message: string
  type: 'success' | 'error'
}

interface Stats {
  totalSpent: number
  thisMonthSpent: number
  lastMonthSpent: number
  thisWeekSpent: number
  avgTransaction: number
}

interface ExpenseContextValue {
  expenses: Expense[]
  isLoading: boolean
  addExpense: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateExpense: (id: string, data: Partial<Omit<Expense, 'id' | 'createdAt'>>) => void
  deleteExpense: (id: string) => void
  openAddForm: () => void
  openEditForm: (expense: Expense) => void
  isFormOpen: boolean
  editingExpense: Expense | null
  closeForm: () => void
  toast: ToastState | null
  dismissToast: () => void
  stats: Stats
  categorySummary: CategorySummary[]
  monthlyTrend: MonthlyData[]
  recentExpenses: Expense[]
}

const ExpenseContext = createContext<ExpenseContextValue | null>(null)

export function useExpenses() {
  const ctx = useContext(ExpenseContext)
  if (!ctx) throw new Error('useExpenses must be used within ExpenseProvider')
  return ctx
}

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [toast, setToast] = useState<ToastState | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('expenses')
      if (saved) {
        const parsed = JSON.parse(saved)
        setExpenses(Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_EXPENSES)
      } else {
        setExpenses(SAMPLE_EXPENSES)
        localStorage.setItem('expenses', JSON.stringify(SAMPLE_EXPENSES))
      }
    } catch {
      setExpenses(SAMPLE_EXPENSES)
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem('expenses', JSON.stringify(expenses))
      } catch {
        // localStorage unavailable
      }
    }
  }, [expenses, isLoading])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(t)
  }, [toast])

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ id: String(Date.now()), message, type })
  }, [])

  const addExpense = useCallback(
    (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
      const expense: Expense = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      setExpenses((prev) =>
        [expense, ...prev].sort((a, b) => b.date.localeCompare(a.date))
      )
      showToast('Expense added successfully')
    },
    [showToast]
  )

  const updateExpense = useCallback(
    (id: string, data: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
      setExpenses((prev) =>
        prev
          .map((e) =>
            e.id === id ? { ...e, ...data, updatedAt: new Date().toISOString() } : e
          )
          .sort((a, b) => b.date.localeCompare(a.date))
      )
      showToast('Expense updated')
    },
    [showToast]
  )

  const deleteExpense = useCallback(
    (id: string) => {
      setExpenses((prev) => prev.filter((e) => e.id !== id))
      showToast('Expense deleted')
    },
    [showToast]
  )

  const openAddForm = useCallback(() => {
    setEditingExpense(null)
    setIsFormOpen(true)
  }, [])

  const openEditForm = useCallback((expense: Expense) => {
    setEditingExpense(expense)
    setIsFormOpen(true)
  }, [])

  const closeForm = useCallback(() => {
    setIsFormOpen(false)
    setEditingExpense(null)
  }, [])

  const stats = useMemo((): Stats => {
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 86400000)

    const thisMonthExpenses = expenses.filter((e) => {
      const d = parseISO(e.date)
      return isSameMonth(d, now) && isSameYear(d, now)
    })

    const lastMonthDate = subMonths(now, 1)
    const lastMonthExpenses = expenses.filter((e) => {
      const d = parseISO(e.date)
      return isSameMonth(d, lastMonthDate) && isSameYear(d, lastMonthDate)
    })

    const thisWeekExpenses = expenses.filter((e) => {
      const d = parseISO(e.date)
      return d >= weekAgo && d <= now
    })

    const total = expenses.reduce((s, e) => s + e.amount, 0)

    return {
      totalSpent: total,
      thisMonthSpent: thisMonthExpenses.reduce((s, e) => s + e.amount, 0),
      lastMonthSpent: lastMonthExpenses.reduce((s, e) => s + e.amount, 0),
      thisWeekSpent: thisWeekExpenses.reduce((s, e) => s + e.amount, 0),
      avgTransaction: expenses.length > 0 ? total / expenses.length : 0,
    }
  }, [expenses])

  const categorySummary = useMemo((): CategorySummary[] => {
    const totals: Record<string, { total: number; count: number }> = {}
    expenses.forEach((e) => {
      if (!totals[e.category]) totals[e.category] = { total: 0, count: 0 }
      totals[e.category].total += e.amount
      totals[e.category].count++
    })

    const totalSpent = expenses.reduce((s, e) => s + e.amount, 0)

    return Object.entries(totals)
      .map(([category, { total, count }]) => ({
        category: category as ExpenseCategory,
        total,
        count,
        percentage: totalSpent > 0 ? (total / totalSpent) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total)
  }, [expenses])

  const monthlyTrend = useMemo((): MonthlyData[] => {
    const now = new Date()
    return Array.from({ length: 6 }, (_, i) => {
      const monthDate = subMonths(now, 5 - i)
      const monthExpenses = expenses.filter((e) => {
        const d = parseISO(e.date)
        return isSameMonth(d, monthDate) && isSameYear(d, monthDate)
      })
      return {
        month: format(monthDate, 'MMM'),
        year: format(monthDate, 'yyyy'),
        total: monthExpenses.reduce((s, e) => s + e.amount, 0),
        count: monthExpenses.length,
        isCurrentMonth: isSameMonth(monthDate, now),
      }
    })
  }, [expenses])

  const recentExpenses = useMemo(
    () =>
      [...expenses]
        .sort(
          (a, b) =>
            b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)
        )
        .slice(0, 5),
    [expenses]
  )

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        isLoading,
        addExpense,
        updateExpense,
        deleteExpense,
        openAddForm,
        openEditForm,
        isFormOpen,
        editingExpense,
        closeForm,
        toast,
        dismissToast: () => setToast(null),
        stats,
        categorySummary,
        monthlyTrend,
        recentExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  )
}
