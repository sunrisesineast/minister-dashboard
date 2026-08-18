export interface ReportsSummary {
  weeklyVolume: number
  weeklyVolumeLabel: string
  topThemes: string[]
}

export type CoverageType = 'news' | 'emerging'

export interface CoverageItem {
  id: string
  type: CoverageType
  categoryLabel: string
  timeLabel?: string
  statusLabel?: string
  title: string
  source: string
  imageUrl?: string
  primaryAction: string
  badge: {
    label: string
    variant: 'confidence' | 'developing'
  }
}

export interface ReportsData {
  breadcrumb: string
  title: string
  description: string
  summary: ReportsSummary
  aiSynthesis: string
  coverage: CoverageItem[]
}
