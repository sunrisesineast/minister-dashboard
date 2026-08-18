import type { InboxFilterOption, InboxTheme } from '../types/inbox'

export const inboxFilters: InboxFilterOption[] = [
  { id: 'all', label: 'All Themes' },
  { id: 'urgent', label: 'Urgent', count: 2 },
  { id: 'unread', label: 'Unread', count: 12 },
  { id: 'resolved', label: 'Resolved' },
]

export const mockInboxThemes: InboxTheme[] = [
  {
    id: 'drainage-sector-7',
    category: 'high-priority',
    categoryLabel: 'HIGH PRIORITY ISSUE',
    trend: 'surging',
    title: 'Drainage – Sector 7',
    summary:
      'AI Summary: Sustained influx of emails regarding severe localized flooding on Maple Street and Oak Avenue following overnight rainfall. Residents report standing water blocking driveways and school routes.',
    messages: 47,
    citizens: 32,
    featured: true,
    urgent: true,
    unread: true,
  },
  {
    id: 'school-zone-traffic',
    category: 'emerging',
    categoryLabel: 'EMERGING THEME',
    title: 'School-zone traffic',
    summary:
      'AI Summary: Growing concerns regarding traffic congestion and pedestrian safety near St. Jude\'s Primary during drop-off hours. Parents are requesting additional crossing patrols and speed enforcement.',
    messages: 18,
    citizens: 15,
    unread: true,
  },
  {
    id: 'youth-employment',
    category: 'policy',
    categoryLabel: 'POLICY CONCERN',
    trend: 'stable',
    title: 'Youth employment',
    summary:
      'AI Summary: Inquiries about summer job programs and long-term vocational training pathways. Several employers have expressed interest in partnering on apprenticeship schemes.',
    messages: 12,
    citizens: 10,
    updatedAt: 'UPDATED 2H AGO',
    unread: true,
  },
  {
    id: 'waste-collection',
    category: 'municipal',
    categoryLabel: 'MUNICIPAL SERVICE',
    trend: 'declining',
    title: 'Waste collection',
    summary:
      'AI Summary: Follow-up complaints regarding missed recycling collections in the Riverside estate. Volume has decreased since the contractor issued a service apology last week.',
    messages: 8,
    citizens: 8,
    updatedAt: 'UPDATED 1D AGO',
    resolved: true,
  },
]
