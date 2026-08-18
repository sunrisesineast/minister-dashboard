import type { IssueDossier } from '../types/issueDossier'

export const mockIssueDossier: IssueDossier = {
  id: 'drainage-sector-7',
  breadcrumb: 'ISSUE DOSSIER — INFRASTRUCTURE',
  title: 'Drainage – Sector 7',
  priority: 'high',
  metrics: {
    activeReports: 47,
    affectedCitizens: 31,
    hotspots: 4,
    velocityPercent: 62,
  },
  synthesis:
    'A sharp increase in waterlogging reports centered around Mirpur-10 and Sector 7 blocks. Residents are frustrated by DNCC\'s lack of response.',
  trend: [
    { day: 'Mon', count: 3, urgent: false },
    { day: 'Tue', count: 4, urgent: false },
    { day: 'Wed', count: 5, urgent: false },
    { day: 'Thu', count: 6, urgent: false },
    { day: 'Fri', count: 9, urgent: true },
    { day: 'Sat', count: 12, urgent: true },
    { day: 'Sun', count: 14, urgent: true },
  ],
  agencyStatus: [
    { label: 'Unresolved / Open', cases: 14, variant: 'open' },
    { label: 'Assigned / In Progress', cases: 22, variant: 'progress' },
    { label: 'Resolved', cases: 9, variant: 'resolved' },
  ],
  quotes: [
    {
      id: 'quote-1',
      text:
        'The water hasn\'t cleared for three days. It\'s impossible to walk to the main road without wading through knee-deep sludge.',
      attribution: 'Verified Resident, Block E',
    },
    {
      id: 'quote-2',
      text:
        'Multiple complaints to the ward office have been ignored. The drains are completely blocked with plastic waste.',
      attribution: 'Verified Resident, Block A',
    },
  ],
  recommendedActions: [
    { id: 'agency-update', label: 'Request Agency Update' },
    { id: 'ward-staff', label: 'Assign to Ward Staff' },
    { id: 'site-visit', label: 'Schedule Site Visit' },
  ],
  mapCenter: [23.814, 90.372],
  mapZoom: 14,
  hotspots: [
    {
      id: 'mirpur-10',
      label: 'Mirpur-10 Crossing',
      lat: 23.8066,
      lng: 90.3683,
      reportCount: 18,
    },
    {
      id: 'sector-7-block-e',
      label: 'Sector 7, Block E',
      lat: 23.8185,
      lng: 90.3668,
      reportCount: 14,
    },
    {
      id: 'sector-7-block-a',
      label: 'Sector 7, Block A',
      lat: 23.8212,
      lng: 90.3715,
      reportCount: 11,
    },
    {
      id: 'maple-street',
      label: 'Maple Street',
      lat: 23.8128,
      lng: 90.3752,
      reportCount: 10,
    },
  ],
}

export const mockIssueDossiers: Record<string, IssueDossier> = {
  [mockIssueDossier.id]: mockIssueDossier,
}

export function getIssueDossier(issueId?: string): IssueDossier {
  if (issueId && mockIssueDossiers[issueId]) {
    return mockIssueDossiers[issueId]
  }
  return mockIssueDossier
}
