export type BriefingItemCategory =
  | 'needAttention'
  | 'emerging'
  | 'govUpdate'
  | 'news'
  | 'positiveSignal'

export type BriefingItemStatus = 'pending' | 'reviewed' | 'skipped'

/** Destinations a briefing action can take. Later: map these to real routes. */
export type BriefingActionKind =
  | 'openIssue'
  | 'openInbox'
  | 'askAgent'
  | 'openReports'
  | 'openInsights'

export interface BriefingAction {
  id: string
  kind: BriefingActionKind
  label: string
  issueId?: string
  themeId?: string
  /** Optional override. Later: server-generated briefing prompt or tool context. */
  prompt?: string
}

export interface BriefingSignal {
  label: string
  value: string
}

export interface BriefingItem {
  id: string
  category: BriefingItemCategory
  categoryLabel: string
  title: string
  /** Why this item is in today's briefing. */
  whyNow: string
  synthesis: string
  signals: BriefingSignal[]
  /** Present when this item maps to an issue dossier. */
  issueId?: string
  /** Present when this item maps to an inbox theme. */
  themeId?: string
  primaryAction: BriefingAction
  secondaryAction?: BriefingAction
}

export interface BriefingStats {
  importantDevelopments: number
  needAttention: number
  emerging: number
  govUpdate: number
  news: number
  positiveSignal: number
}

export interface BriefingData {
  ministerName: string
  greeting: string
  dateLabel: string
  summary: string
  stats: BriefingStats
  items: BriefingItem[]
}

export interface BriefingSession {
  id: string
  startedAt: string
  currentIndex: number
  itemStatuses: Record<string, BriefingItemStatus>
  completedAt?: string
}
