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

export const mockYouthEmploymentDossier: IssueDossier = {
  id: 'youth-employment',
  breadcrumb: 'ISSUE DOSSIER — POLICY',
  title: 'Youth employment',
  priority: 'medium',
  metrics: {
    activeReports: 12,
    affectedCitizens: 10,
    hotspots: 2,
    velocityPercent: 44,
  },
  synthesis:
    'Steady stream of inquiries about summer job programs, vocational training pathways, and apprenticeship partnerships. Discourse is constructive and partnership-oriented, with several employers expressing interest in RAISE schemes and Job Fair 2026.',
  trend: [
    { day: 'Mon', count: 1, urgent: false },
    { day: 'Tue', count: 2, urgent: false },
    { day: 'Wed', count: 2, urgent: false },
    { day: 'Thu', count: 2, urgent: false },
    { day: 'Fri', count: 2, urgent: false },
    { day: 'Sat', count: 1, urgent: false },
    { day: 'Sun', count: 2, urgent: false },
  ],
  agencyStatus: [
    { label: 'Awaiting Response', cases: 4, variant: 'open' },
    { label: 'Referred to Programs', cases: 5, variant: 'progress' },
    { label: 'Resolved', cases: 3, variant: 'resolved' },
  ],
  quotes: [
    {
      id: 'quote-ye-1',
      text:
        'My son finished his SSC exams and is looking for a summer placement. Are there any local apprenticeship schemes we can apply to?',
      attribution: 'Parent, Northern Sector',
    },
    {
      id: 'quote-ye-2',
      text:
        'We run a small manufacturing unit and would like to partner on vocational training. Who should we contact about the RAISE program?',
      attribution: 'Local Employer, Kawran',
    },
  ],
  recommendedActions: [
    { id: 'sms-automation', label: 'Create SMS Automation' },
    { id: 'job-fair', label: 'Promote Job Fair 2026' },
    { id: 'employer-outreach', label: 'Schedule Employer Outreach' },
  ],
  mapCenter: [23.82, 90.38],
  mapZoom: 13,
  hotspots: [
    {
      id: 'northern-sector',
      label: 'Northern Sector',
      lat: 23.835,
      lng: 90.375,
      reportCount: 7,
    },
    {
      id: 'kawran',
      label: 'Kawran',
      lat: 23.805,
      lng: 90.385,
      reportCount: 5,
    },
  ],
}

export const mockIssueDossiers: Record<string, IssueDossier> = {
  [mockIssueDossier.id]: mockIssueDossier,
  [mockYouthEmploymentDossier.id]: mockYouthEmploymentDossier,
}

export function getIssueDossier(issueId?: string): IssueDossier {
  if (issueId && mockIssueDossiers[issueId]) {
    return mockIssueDossiers[issueId]
  }
  return mockIssueDossier
}
