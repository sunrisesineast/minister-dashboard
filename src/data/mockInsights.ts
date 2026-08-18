import type { InsightsData } from '../types/insights'

export const mockInsightsData: InsightsData = {
  breadcrumb: 'INTELLIGENCE REPORT',
  title: 'Constituency Insights',
  description:
    'Long-term trends and emerging opportunities driving strategic action.',
  emergingThemes: [
    {
      id: 'youth-employment',
      category: 'ECONOMIC',
      categoryVariant: 'economic',
      title: 'Youth Employment',
      description:
        'Significant spike in discourse concerning entry-level roles and vocational training.',
      changePercent: 44,
    },
    {
      id: 'digital-skills',
      category: 'EDUCATION',
      categoryVariant: 'education',
      title: 'Digital Skills',
      description:
        'Growing constituent demand for adult learning and digital literacy programs.',
      changePercent: 22,
    },
  ],
  hotspots: [
    {
      id: 'sector-7-drainage',
      area: 'SECTOR 7',
      tag: 'HIGH PRIORITY',
      tagVariant: 'priority',
      title: 'Drainage Infrastructure',
      description:
        'Intense clustering of reports regarding blocked culverts ahead of monsoon season.',
    },
    {
      id: 'kawran-transport',
      area: 'KAWRAN',
      tag: 'WATER',
      tagVariant: 'water',
      title: 'Transport Links',
      description:
        'Consistent low-level grumbling about bus route reliability during peak hours.',
    },
  ],
  agencyPerformance: [
    {
      id: 'dncc',
      name: 'DNCC',
      domain: 'Municipal Services',
      avgResolutionDays: 12,
    },
    {
      id: 'wasa',
      name: 'WASA',
      domain: 'Water & Sewerage',
      avgResolutionDays: 18,
    },
  ],
  policySentiment: {
    label: 'INITIATIVE EVALUATION',
    title: 'New Waste Collection Scheme',
    positivePercent: 72,
    description:
      'The rollout has been broadly welcomed, though negative sentiment centers on communication clarity regarding collection days.',
  },
  criticalIssue: {
    title: 'Seasonal Waterlogging',
    description:
      'This marks the 3rd consecutive year this issue has dominated Q2 constituent reporting. Current mitigation strategies are statistically ineffective.',
  },
}
