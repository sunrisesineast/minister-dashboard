import type { ReportsData } from '../types/reports'

export const mockReportsData: ReportsData = {
  breadcrumb: 'INTELLIGENCE REPORT',
  title: 'Mentions & Awareness',
  description:
    'How you and your constituency are appearing in the public information environment.',
  summary: {
    weeklyVolume: 14,
    weeklyVolumeLabel: 'relevant mentions this week',
    topThemes: ['Infrastructure', 'Service Delivery', 'Education'],
  },
  aiSynthesis:
    'Public discourse this week centers on drainage response times in Sector 7 and your recent transport logistics statement. Coverage tone is largely constructive, with local outlets highlighting constituency engagement while social channels show mixed sentiment on infrastructure timelines.',
  coverage: [
    {
      id: 'drainage-response',
      type: 'news',
      categoryLabel: 'LOCAL NEWS',
      timeLabel: '4h ago',
      title: 'MP Arif calls for faster drainage response',
      source: 'Source: Dhaka Tribune',
      imageUrl: '/coverage-drainage.svg',
      primaryAction: 'Read Article',
      badge: { label: 'High Confidence', variant: 'confidence' },
    },
    {
      id: 'school-zone-policy',
      type: 'news',
      categoryLabel: 'LOCAL NEWS',
      timeLabel: '1d ago',
      title: 'Kafrul residents welcome new school zone policy',
      source: 'Source: Prothom Alo',
      primaryAction: 'Read Article',
      badge: { label: 'High Confidence', variant: 'confidence' },
    },
    {
      id: 'transport-sector-7',
      type: 'emerging',
      categoryLabel: 'EMERGING NARRATIVE',
      statusLabel: 'Active',
      title: 'Growing public discussion around transport statements in Sector 7',
      source: 'Source: Social Media Sentiment',
      primaryAction: 'Analyze Sentiment',
      badge: { label: 'Developing', variant: 'developing' },
    },
  ],
}
