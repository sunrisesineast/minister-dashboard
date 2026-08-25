export const YOUTH_EMPLOYMENT_DEMO_REPORT_ID = 'ye-1'

export interface ResearchStep {
  id: string
  label: string
  detail: string
  durationMs: number
}

export interface OpportunityMatch {
  id: string
  title: string
  org: string
  detail: string
  matchPercent: number
}

export const RESEARCH_STEPS: ResearchStep[] = [
  {
    id: 'parse',
    label: 'Parsing citizen report',
    detail: 'Electrical trade · SSC graduate · Northern Sector',
    durationMs: 1400,
  },
  {
    id: 'raise',
    label: 'Querying RAISE apprenticeship database',
    detail: 'Filtering open electrical placements for summer intake',
    durationMs: 1600,
  },
  {
    id: 'employers',
    label: 'Scanning Northern Sector employer partnerships',
    detail: '12 registered manufacturing units with apprentice capacity',
    durationMs: 1500,
  },
  {
    id: 'job-fair',
    label: 'Checking Job Fair 2026 openings',
    detail: 'Electrical track · 4 employer booths confirmed',
    durationMs: 1400,
  },
  {
    id: 'pathways',
    label: 'Matching vocational training pathways',
    detail: 'Basic vocational course → Level-2 electrical apprentice',
    durationMs: 1300,
  },
]

export const OPPORTUNITY_MATCHES: OpportunityMatch[] = [
  {
    id: 'raise-electrical',
    title: 'RAISE Electrical Apprenticeship',
    org: 'Northern Tech Industries',
    detail: '3 paid openings · Starts July 2026',
    matchPercent: 96,
  },
  {
    id: 'dncc-summer',
    title: 'DNCC Skills Centre Summer Placement',
    org: 'Mirpur Training Campus',
    detail: '8-week electrical fundamentals program',
    matchPercent: 91,
  },
  {
    id: 'job-fair',
    title: 'Job Fair 2026 — Electrical Track',
    org: 'Constituency Job Fair',
    detail: 'On-site interviews · Register by May 15',
    matchPercent: 88,
  },
]

export const DRAFT_RESPONSE = {
  to: 'parent.north@email.com',
  subject: 'Summer apprenticeship opportunities for your son',
  body: `Dear Parent,

Thank you for reaching out regarding summer placement opportunities for your son following his SSC exams.

Based on his interest in electrical work and his completion of a basic vocational course, I have identified three strong matches in the Northern Sector:

1. RAISE Electrical Apprenticeship at Northern Tech Industries — 3 paid openings starting July 2026
2. DNCC Skills Centre Summer Placement — 8-week electrical fundamentals program at Mirpur Training Campus
3. Job Fair 2026 Electrical Track — on-site employer interviews; registration closes May 15

I would be happy to facilitate introductions to any of these programs. Please reply to let us know which option interests your son, and we will initiate the application process on your behalf.

Warm regards,
Constituency Office`,
}
