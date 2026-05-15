import type { Metadata } from 'next'
import './globals.css'
import { ExpenseProvider } from '@/context/ExpenseContext'
import { Navigation } from '@/components/Navigation'
import { ToastWrapper } from '@/components/ToastWrapper'

export const metadata: Metadata = {
  title: 'ExpenseAI – Personal Finance Tracker',
  description: 'Track and manage your personal expenses with ease',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 min-h-screen">
        <ExpenseProvider>
          <Navigation />
          <ToastWrapper />
          <main className="pt-16">{children}</main>
        </ExpenseProvider>
      </body>
    </html>
  )
}
