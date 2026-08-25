export type CitizenReportStatus = 'open' | 'in-progress' | 'resolved'

export type CitizenReportChannel = 'email' | 'sms' | 'portal'

export interface CitizenReportContact {
  phone?: string
  email?: string
}

export interface CitizenReport {
  id: string
  themeId: string
  citizenLabel: string
  location: string
  submittedAt: string
  status: CitizenReportStatus
  channel: CitizenReportChannel
  contact: CitizenReportContact
  excerpt: string
  body: string
}
