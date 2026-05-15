'use client'

import { Loader2 } from 'lucide-react'
import { useExpenses } from '@/context/ExpenseContext'
import { ExpenseList } from '@/components/ExpenseList'

export default function ExpensesPage() {
  const { expenses, isLoading } = useExpenses()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ExpenseList expenses={expenses} />
    </div>
  )
}
