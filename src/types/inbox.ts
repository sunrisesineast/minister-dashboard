export type InboxTrend = 'surging' | 'stable' | 'declining'

export type InboxCategory =
  | 'high-priority'
  | 'emerging'
  | 'policy'
  | 'municipal'

export type InboxFilter = 'all' | 'urgent' | 'unread' | 'resolved'

export interface InboxTheme {
  id: string
  category: InboxCategory
  categoryLabel: string
  trend?: InboxTrend
  title: string
  summary: string
  messages: number
  citizens: number
  updatedAt?: string
  featured?: boolean
  urgent?: boolean
  unread?: boolean
  resolved?: boolean
}

export interface InboxFilterOption {
  id: InboxFilter
  label: string
  count?: number
}
