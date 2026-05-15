'use client'

import { useExpenses } from '@/context/ExpenseContext'
import { Toast } from './Toast'
import { ExpenseForm } from './ExpenseForm'

export function ToastWrapper() {
  const { toast, dismissToast, isFormOpen, editingExpense, closeForm, addExpense, updateExpense } =
    useExpenses()

  return (
    <>
      {toast && <Toast toast={toast} onDismiss={dismissToast} />}
      <ExpenseForm
        isOpen={isFormOpen}
        onClose={closeForm}
        expense={editingExpense}
        onSubmit={
          editingExpense
            ? (data) => updateExpense(editingExpense.id, data)
            : addExpense
        }
      />
    </>
  )
}
