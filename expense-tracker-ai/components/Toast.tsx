'use client'

import { CheckCircle, XCircle, X } from 'lucide-react'
import clsx from 'clsx'

interface ToastProps {
  toast: { id: string; message: string; type: 'success' | 'error' }
  onDismiss: () => void
}

export function Toast({ toast, onDismiss }: ToastProps) {
  return (
    <div className="fixed top-20 right-4 z-50 animate-toast-in">
      <div
        className={clsx(
          'flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border max-w-sm',
          toast.type === 'success'
            ? 'bg-white border-green-200 text-green-800'
            : 'bg-white border-red-200 text-red-800'
        )}
      >
        {toast.type === 'success' ? (
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
        ) : (
          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
        )}
        <span className="text-sm font-medium">{toast.message}</span>
        <button
          onClick={onDismiss}
          className="ml-auto text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
