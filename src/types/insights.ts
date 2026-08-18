export type ThemeCategoryVariant = 'economic' | 'education'

export interface EmergingTheme {
  id: string
  category: string
  categoryVariant: ThemeCategoryVariant
  title: string
  description: string
  changePercent: number
}

export type HotspotTagVariant = 'priority' | 'water'

export interface GeographicHotspot {
  id: string
  area: string
  tag: string
  tagVariant: HotspotTagVariant
  title: string
  description: string
}

export interface AgencyPerformance {
  id: string
  name: string
  domain: string
  avgResolutionDays: number
}

export interface PolicySentiment {
  label: string
  title: string
  positivePercent: number
  description: string
}

export interface CriticalIssue {
  title: string
  description: string
}

export interface InsightsData {
  breadcrumb: string
  title: string
  description: string
  emergingThemes: EmergingTheme[]
  hotspots: GeographicHotspot[]
  agencyPerformance: AgencyPerformance[]
  policySentiment: PolicySentiment
  criticalIssue: CriticalIssue
}
