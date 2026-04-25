# InboxLedger — React Hooks Reference

All custom hooks used throughout the application.

---

## `useTransactions`
Fetches and filters transactions with pagination.

```typescript
// hooks/use-transactions.ts
import { useQuery } from '@tanstack/react-query'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { useFilterStore } from '@/stores/use-filter-store'

export interface TransactionFilters {
  dateFrom?: string
  dateTo?: string
  categories?: string[]
  sources?: string[]
  transactionType?: 'debit' | 'credit' | 'refund' | 'all'
  amountMin?: number
  amountMax?: number
  search?: string
  page?: number
  pageSize?: number
}

export function useTransactions(filters: TransactionFilters = {}) {
  const supabase = createClientComponentClient()

  return useQuery({
    queryKey: ['transactions', filters],
    queryFn: async () => {
      let query = supabase
        .from('transactions')
        .select('*', { count: 'exact' })
        .eq('is_deleted', false)
        .order('transaction_date', { ascending: false })

      if (filters.dateFrom) query = query.gte('transaction_date', filters.dateFrom)
      if (filters.dateTo) query = query.lte('transaction_date', filters.dateTo)
      if (filters.categories?.length) query = query.in('category', filters.categories)
      if (filters.sources?.length) query = query.in('source', filters.sources)
      if (filters.transactionType && filters.transactionType !== 'all')
        query = query.eq('transaction_type', filters.transactionType)
      if (filters.amountMin) query = query.gte('amount', filters.amountMin)
      if (filters.amountMax) query = query.lte('amount', filters.amountMax)
      if (filters.search)
        query = query.ilike('merchant_name', `%${filters.search}%`)

      const from = ((filters.page || 1) - 1) * (filters.pageSize || 50)
      query = query.range(from, from + (filters.pageSize || 50) - 1)

      const { data, error, count } = await query
      if (error) throw error
      return { transactions: data, total: count }
    },
    staleTime: 30_000
  })
}
```

---

## `useDashboardStats`
Aggregated stats for the dashboard overview cards.

```typescript
// hooks/use-dashboard-stats.ts
export function useDashboardStats(month?: string) {
  const supabase = createClientComponentClient()
  const currentMonth = month || format(new Date(), 'yyyy-MM')

  return useQuery({
    queryKey: ['dashboard-stats', currentMonth],
    queryFn: async () => {
      const startDate = `${currentMonth}-01`
      const endDate = endOfMonth(parseISO(startDate)).toISOString()

      const { data } = await supabase
        .from('transactions')
        .select('amount, transaction_type, category')
        .gte('transaction_date', startDate)
        .lte('transaction_date', endDate)
        .eq('is_deleted', false)

      const totalSpent = data
        ?.filter(t => t.transaction_type === 'debit')
        .reduce((sum, t) => sum + Number(t.amount), 0) ?? 0

      const totalReceived = data
        ?.filter(t => t.transaction_type === 'credit')
        .reduce((sum, t) => sum + Number(t.amount), 0) ?? 0

      const byCategory = data?.reduce((acc, t) => {
        if (t.transaction_type === 'debit') {
          acc[t.category] = (acc[t.category] || 0) + Number(t.amount)
        }
        return acc
      }, {} as Record<string, number>)

      return {
        totalSpent,
        totalReceived,
        netFlow: totalReceived - totalSpent,
        transactionCount: data?.length ?? 0,
        byCategory,
        topCategory: Object.entries(byCategory || {})
          .sort(([, a], [, b]) => b - a)[0]?.[0]
      }
    }
  })
}
```

---

## `useSyncStatus`
Polls sync job status and shows progress.

```typescript
// hooks/use-sync-status.ts
export function useSyncStatus(emailAccountId?: string) {
  const [isPolling, setIsPolling] = useState(false)

  const triggerSync = async () => {
    setIsPolling(true)
    await fetch('/api/gmail/sync', {
      method: 'POST',
      body: JSON.stringify({ emailAccountId })
    })
  }

  const { data: syncJob } = useQuery({
    queryKey: ['sync-status', emailAccountId],
    queryFn: async () => {
      const { data } = await supabase
        .from('sync_jobs')
        .select('*')
        .eq('email_account_id', emailAccountId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()
      return data
    },
    refetchInterval: isPolling ? 2000 : false,
    enabled: !!emailAccountId
  })

  useEffect(() => {
    if (syncJob?.status === 'completed' || syncJob?.status === 'failed') {
      setIsPolling(false)
    }
  }, [syncJob?.status])

  return { syncJob, triggerSync, isPolling }
}
```

---

## `useMonthlyTrend`
Returns 12-month spending trend data for charts.

```typescript
// hooks/use-monthly-trend.ts
export function useMonthlyTrend() {
  const supabase = createClientComponentClient()

  return useQuery({
    queryKey: ['monthly-trend'],
    queryFn: async () => {
      const twelveMonthsAgo = subMonths(new Date(), 12)

      const { data } = await supabase
        .from('transactions')
        .select('amount, transaction_type, transaction_date')
        .gte('transaction_date', twelveMonthsAgo.toISOString())
        .eq('is_deleted', false)

      // Group by month
      const monthlyMap: Record<string, { spent: number; received: number }> = {}

      data?.forEach(t => {
        const month = format(parseISO(t.transaction_date), 'MMM yyyy')
        if (!monthlyMap[month]) monthlyMap[month] = { spent: 0, received: 0 }
        if (t.transaction_type === 'debit')
          monthlyMap[month].spent += Number(t.amount)
        else if (t.transaction_type === 'credit')
          monthlyMap[month].received += Number(t.amount)
      })

      return Object.entries(monthlyMap)
        .map(([month, values]) => ({ month, ...values }))
        .sort((a, b) => parseISO(a.month) > parseISO(b.month) ? 1 : -1)
    },
    staleTime: 60_000
  })
}
```

---

## `useEmailAccounts`
Manages connected email accounts.

```typescript
// hooks/use-email-accounts.ts
export function useEmailAccounts() {
  const supabase = createClientComponentClient()
  const queryClient = useQueryClient()

  const { data: accounts, isLoading } = useQuery({
    queryKey: ['email-accounts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('email_accounts')
        .select('*')
        .order('created_at')
      if (error) throw error
      return data
    }
  })

  const connectGmail = () => {
    window.location.href = '/api/gmail/connect'
  }

  const disconnectAccount = useMutation({
    mutationFn: async (accountId: string) => {
      await fetch(`/api/gmail/disconnect`, {
        method: 'POST',
        body: JSON.stringify({ accountId })
      })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['email-accounts'] })
  })

  return { accounts, isLoading, connectGmail, disconnectAccount }
}
```

---

## `useExport`
Handles all export formats.

```typescript
// hooks/use-export.ts
export function useExport() {
  const [isExporting, setIsExporting] = useState(false)

  const exportAs = async (
    format: 'csv' | 'excel' | 'tally',
    filters: TransactionFilters = {}
  ) => {
    setIsExporting(true)
    try {
      const params = new URLSearchParams(filters as any)
      const response = await fetch(`/api/export/${format}?${params}`)
      const blob = await response.blob()
      
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `inboxledger-export-${format(new Date(), 'yyyy-MM-dd')}.${
        format === 'excel' ? 'xlsx' : format === 'tally' ? 'xml' : 'csv'
      }`
      a.click()
      URL.revokeObjectURL(url)
    } finally {
      setIsExporting(false)
    }
  }

  return { exportAs, isExporting }
}
```

---

## `useFilterStore`
Zustand store for persisting filter state across navigation.

```typescript
// stores/use-filter-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FilterState {
  dateRange: { from: string; to: string } | null
  selectedCategories: string[]
  selectedSources: string[]
  transactionType: 'all' | 'debit' | 'credit'
  searchQuery: string
  setDateRange: (range: { from: string; to: string } | null) => void
  setCategories: (categories: string[]) => void
  setSources: (sources: string[]) => void
  setTransactionType: (type: 'all' | 'debit' | 'credit') => void
  setSearchQuery: (query: string) => void
  resetFilters: () => void
}

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      dateRange: null,
      selectedCategories: [],
      selectedSources: [],
      transactionType: 'all',
      searchQuery: '',
      setDateRange: (range) => set({ dateRange: range }),
      setCategories: (categories) => set({ selectedCategories: categories }),
      setSources: (sources) => set({ selectedSources: sources }),
      setTransactionType: (type) => set({ transactionType: type }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      resetFilters: () => set({
        dateRange: null, selectedCategories: [],
        selectedSources: [], transactionType: 'all', searchQuery: ''
      })
    }),
    { name: 'inboxledger-filters' }
  )
)
```

---

## `usePlanLimits`
Checks current plan limits and usage.

```typescript
// hooks/use-plan-limits.ts
export function usePlanLimits() {
  const { user } = useUser() // Clerk
  const supabase = createClientComponentClient()

  const { data: userData } = useQuery({
    queryKey: ['user-plan'],
    queryFn: async () => {
      const { data } = await supabase
        .from('users')
        .select('plan, transactions_this_month')
        .single()
      return data
    }
  })

  const limits = {
    free: { transactions: 200, accounts: 1, historyDays: 90 },
    pro: { transactions: 2000, accounts: 99, historyDays: 9999 },
    business: { transactions: 99999, accounts: 99, historyDays: 9999 },
    ca_whitelabel: { transactions: 99999, accounts: 99, historyDays: 9999 }
  }

  const plan = userData?.plan || 'free'
  const currentLimit = limits[plan as keyof typeof limits]
  const usage = userData?.transactions_this_month || 0
  const usagePercent = (usage / currentLimit.transactions) * 100

  return {
    plan,
    limits: currentLimit,
    usage,
    usagePercent,
    isNearLimit: usagePercent > 80,
    isAtLimit: usage >= currentLimit.transactions
  }
}
```
