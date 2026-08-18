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
}

export const mockBriefing: BriefingData = {
  ministerName: 'Arif',
  greeting: 'Good morning, Arif',
  dateLabel: 'Sunday, 16 August',
  summary:
    'Drainage reports in Ward 12 have spiked following overnight rain. Youth employment schemes show strong uptake in the northern sector. Transport policy review deadline is Thursday — two stakeholder briefs are pending your review.',
  stats: {
    importantDevelopments: 8,
    needAttention: 3,
    emerging: 2,
    govUpdate: 1,
    news: 1,
    positiveSignal: 1,
  },
}
