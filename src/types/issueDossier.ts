export interface IssueMetrics {
  activeReports: number
  affectedCitizens: number
  hotspots: number
  velocityPercent: number
}

export interface TrendDay {
  day: string
  count: number
  urgent: boolean
}

export interface AgencyStatus {
  label: string
  cases: number
  variant: 'open' | 'progress' | 'resolved'
}

export interface CitizenQuote {
  id: string
  text: string
  attribution: string
}

export interface RecommendedAction {
  id: string
  label: string
}

export interface IssueHotspot {
  id: string
  label: string
  lat: number
  lng: number
  reportCount: number
}

export interface IssueDossier {
  id: string
  breadcrumb: string
  title: string
  priority: 'high' | 'medium' | 'low'
  metrics: IssueMetrics
  synthesis: string
  trend: TrendDay[]
  agencyStatus: AgencyStatus[]
  quotes: CitizenQuote[]
  recommendedActions: RecommendedAction[]
  hotspots: IssueHotspot[]
  mapCenter: [number, number]
  mapZoom: number
}
