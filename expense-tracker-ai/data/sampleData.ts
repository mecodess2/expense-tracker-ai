import { Expense } from '@/types/expense'

export const SAMPLE_EXPENSES: Expense[] = [
  // April 2026
  { id: 's1', date: '2026-04-22', amount: 18.30, category: 'Food', description: 'Coffee and morning snacks', createdAt: '2026-04-22T08:00:00Z' },
  { id: 's2', date: '2026-04-18', amount: 65.00, category: 'Shopping', description: 'Birthday gift for Sarah', createdAt: '2026-04-18T14:00:00Z' },
  { id: 's3', date: '2026-04-15', amount: 98.40, category: 'Bills', description: 'Monthly electricity bill', createdAt: '2026-04-15T10:00:00Z' },
  { id: 's4', date: '2026-04-10', amount: 78.50, category: 'Food', description: 'Team lunch at Italian place', createdAt: '2026-04-10T13:00:00Z' },
  { id: 's5', date: '2026-04-05', amount: 156.70, category: 'Food', description: 'Weekly grocery shopping', createdAt: '2026-04-05T11:00:00Z' },
  { id: 's6', date: '2026-04-02', amount: 35.98, category: 'Entertainment', description: 'Netflix and Spotify subscriptions', createdAt: '2026-04-02T09:00:00Z' },
  { id: 's7', date: '2026-04-01', amount: 120.00, category: 'Transportation', description: 'Monthly transit pass', createdAt: '2026-04-01T08:00:00Z' },

  // March 2026
  { id: 's8', date: '2026-03-30', amount: 110.00, category: 'Entertainment', description: 'Concert at the amphitheater', createdAt: '2026-03-30T19:00:00Z' },
  { id: 's9', date: '2026-03-25', amount: 65.00, category: 'Bills', description: 'Monthly phone bill', createdAt: '2026-03-25T10:00:00Z' },
  { id: 's10', date: '2026-03-22', amount: 245.00, category: 'Shopping', description: 'Spring wardrobe essentials', createdAt: '2026-03-22T15:00:00Z' },
  { id: 's11', date: '2026-03-18', amount: 35.00, category: 'Transportation', description: 'Downtown parking fees', createdAt: '2026-03-18T17:00:00Z' },
  { id: 's12', date: '2026-03-15', amount: 95.50, category: 'Food', description: 'Work lunches for the week', createdAt: '2026-03-15T13:00:00Z' },
  { id: 's13', date: '2026-03-12', amount: 28.50, category: 'Other', description: 'Dry cleaning pickup', createdAt: '2026-03-12T10:00:00Z' },
  { id: 's14', date: '2026-03-10', amount: 88.00, category: 'Transportation', description: 'Train tickets for weekend trip', createdAt: '2026-03-10T08:00:00Z' },
  { id: 's15', date: '2026-03-08', amount: 167.30, category: 'Food', description: 'Costco grocery haul', createdAt: '2026-03-08T11:00:00Z' },
  { id: 's16', date: '2026-03-01', amount: 149.99, category: 'Bills', description: 'Annual software subscription', createdAt: '2026-03-01T09:00:00Z' },

  // February 2026
  { id: 's17', date: '2026-02-21', amount: 75.00, category: 'Entertainment', description: "Broadway show tickets", createdAt: '2026-02-21T20:00:00Z' },
  { id: 's18', date: '2026-02-18', amount: 95.20, category: 'Bills', description: 'Monthly electricity bill', createdAt: '2026-02-18T10:00:00Z' },
  { id: 's19', date: '2026-02-15', amount: 52.99, category: 'Shopping', description: 'Book series purchase', createdAt: '2026-02-15T14:00:00Z' },
  { id: 's20', date: '2026-02-14', amount: 145.00, category: 'Food', description: "Valentine's Day dinner reservation", createdAt: '2026-02-14T19:00:00Z' },
  { id: 's21', date: '2026-02-10', amount: 40.00, category: 'Other', description: 'Medical office copay', createdAt: '2026-02-10T09:00:00Z' },
  { id: 's22', date: '2026-02-08', amount: 68.50, category: 'Transportation', description: 'Gas station fill-up', createdAt: '2026-02-08T16:00:00Z' },
  { id: 's23', date: '2026-02-05', amount: 134.70, category: 'Food', description: 'Weekly grocery run', createdAt: '2026-02-05T11:00:00Z' },

  // January 2026
  { id: 's24', date: '2026-01-28', amount: 32.50, category: 'Food', description: 'Restaurant lunch with client', createdAt: '2026-01-28T13:00:00Z' },
  { id: 's25', date: '2026-01-25', amount: 65.00, category: 'Bills', description: 'Monthly phone bill', createdAt: '2026-01-25T10:00:00Z' },
  { id: 's26', date: '2026-01-20', amount: 67.80, category: 'Food', description: 'Takeout delivery dinner', createdAt: '2026-01-20T19:00:00Z' },
  { id: 's27', date: '2026-01-15', amount: 112.30, category: 'Bills', description: 'Winter electricity bill', createdAt: '2026-01-15T10:00:00Z' },
  { id: 's28', date: '2026-01-12', amount: 89.99, category: 'Shopping', description: 'Home office desk accessories', createdAt: '2026-01-12T15:00:00Z' },
  { id: 's29', date: '2026-01-10', amount: 45.00, category: 'Entertainment', description: 'Gym membership monthly fee', createdAt: '2026-01-10T08:00:00Z' },
  { id: 's30', date: '2026-01-05', amount: 178.40, category: 'Food', description: 'Meal prep groceries for the month', createdAt: '2026-01-05T11:00:00Z' },
  { id: 's31', date: '2026-01-01', amount: 180.00, category: 'Transportation', description: 'Quarterly car insurance payment', createdAt: '2026-01-01T09:00:00Z' },

  // December 2025
  { id: 's32', date: '2025-12-31', amount: 50.00, category: 'Other', description: 'Year-end charity donation', createdAt: '2025-12-31T12:00:00Z' },
  { id: 's33', date: '2025-12-25', amount: 125.00, category: 'Food', description: 'Christmas dinner at restaurant', createdAt: '2025-12-25T18:00:00Z' },
  { id: 's34', date: '2025-12-20', amount: 245.00, category: 'Transportation', description: 'Holiday flight home', createdAt: '2025-12-20T06:00:00Z' },
  { id: 's35', date: '2025-12-18', amount: 189.50, category: 'Shopping', description: 'Winter clothing haul', createdAt: '2025-12-18T14:00:00Z' },
  { id: 's36', date: '2025-12-15', amount: 168.30, category: 'Food', description: 'Holiday party groceries', createdAt: '2025-12-15T10:00:00Z' },
  { id: 's37', date: '2025-12-10', amount: 85.00, category: 'Entertainment', description: 'New Year concert tickets', createdAt: '2025-12-10T16:00:00Z' },
  { id: 's38', date: '2025-12-05', amount: 320.00, category: 'Shopping', description: 'Christmas gifts for family', createdAt: '2025-12-05T11:00:00Z' },
  { id: 's39', date: '2025-12-02', amount: 79.99, category: 'Bills', description: 'Home internet bill', createdAt: '2025-12-02T10:00:00Z' },
  { id: 's40', date: '2025-12-01', amount: 15.99, category: 'Entertainment', description: 'Netflix subscription', createdAt: '2025-12-01T09:00:00Z' },

  // November 2025
  { id: 's41', date: '2025-11-28', amount: 24.00, category: 'Other', description: 'Downtown parking', createdAt: '2025-11-28T18:00:00Z' },
  { id: 's42', date: '2025-11-25', amount: 15.60, category: 'Food', description: 'Coffee shop work session', createdAt: '2025-11-25T09:00:00Z' },
  { id: 's43', date: '2025-11-22', amount: 129.99, category: 'Shopping', description: 'New running shoes', createdAt: '2025-11-22T15:00:00Z' },
  { id: 's44', date: '2025-11-20', amount: 89.50, category: 'Bills', description: 'Monthly electricity bill', createdAt: '2025-11-20T10:00:00Z' },
  { id: 's45', date: '2025-11-15', amount: 52.00, category: 'Food', description: 'Pizza night with friends', createdAt: '2025-11-15T19:00:00Z' },
  { id: 's46', date: '2025-11-08', amount: 28.50, category: 'Entertainment', description: 'Movie tickets for two', createdAt: '2025-11-08T20:00:00Z' },
  { id: 's47', date: '2025-11-03', amount: 145.80, category: 'Food', description: 'Whole Foods grocery shopping', createdAt: '2025-11-03T11:00:00Z' },
  { id: 's48', date: '2025-11-01', amount: 120.00, category: 'Transportation', description: 'Monthly transit pass', createdAt: '2025-11-01T08:00:00Z' },
]
