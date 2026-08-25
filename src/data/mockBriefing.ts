import type { BriefingData, BriefingItem } from '../types/briefing'
import { deriveBriefingStats } from './briefingSession'

export type { BriefingData, BriefingStats } from '../types/briefing'

export const mockBriefingItems: BriefingItem[] = [
  {
    id: 'drainage-sector-7',
    category: 'needAttention',
    categoryLabel: 'Need Attention',
    title: 'Drainage – Sector 7',
    whyNow:
      'Reports spiked after overnight rain. Velocity is up 62% in seven days, and school routes in Mirpur-10 are still blocked.',
    synthesis:
      '47 active reports from 31 citizens cluster around Mirpur-10 and Sector 7 blocks A and E. DNCC has 14 cases still open. Residents describe knee-deep water for three days and unanswered ward-office complaints.',
    signals: [
      { value: '47', label: 'Reports' },
      { value: '31', label: 'Citizens' },
      { value: '+62%', label: 'Velocity' },
    ],
    issueId: 'drainage-sector-7',
    themeId: 'drainage-sector-7',
    primaryAction: {
      id: 'open-drainage-dossier',
      kind: 'openIssue',
      label: 'Open dossier',
      issueId: 'drainage-sector-7',
    },
    secondaryAction: {
      id: 'ask-drainage',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'transport-policy-review',
    category: 'needAttention',
    categoryLabel: 'Need Attention',
    title: 'Transport policy review',
    whyNow:
      'The review deadline is Thursday. Two stakeholder briefs are still waiting on your sign-off.',
    synthesis:
      'Cabinet expects a one-page position on route reliability and school-zone enforcement. Coverage of your recent transport statement is constructive, but social chatter in Sector 7 is starting to mix infrastructure delays with the policy review.',
    signals: [
      { value: 'Thu', label: 'Deadline' },
      { value: '2', label: 'Briefs pending' },
    ],
    primaryAction: {
      id: 'ask-transport-brief',
      kind: 'askAgent',
      label: 'Draft cabinet note',
      prompt:
        'Draft a one-page cabinet note for Thursday\'s transport policy review, covering school-zone enforcement, Kawran bus reliability, and a 48-hour Sector 7 site visit.',
    },
    secondaryAction: {
      id: 'open-transport-reports',
      kind: 'openReports',
      label: 'View coverage',
    },
  },
  {
    id: 'wasa-resolution-lag',
    category: 'needAttention',
    categoryLabel: 'Need Attention',
    title: 'WASA response times',
    whyNow:
      'Average sewerage resolution is 18 days — too slow for a third consecutive waterlogging season.',
    synthesis:
      'WASA is the slower agency on water and sewerage compared with DNCC at 12 days. Seasonal waterlogging has dominated Q2 reporting for three years, and current mitigation is not moving the numbers.',
    signals: [
      { value: '18d', label: 'WASA avg' },
      { value: '12d', label: 'DNCC avg' },
      { value: '3rd yr', label: 'Repeat issue' },
    ],
    primaryAction: {
      id: 'open-wasa-insights',
      kind: 'openInsights',
      label: 'Open insights',
    },
    secondaryAction: {
      id: 'ask-wasa',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'school-zone-traffic',
    category: 'emerging',
    categoryLabel: 'Emerging',
    title: 'School-zone traffic',
    whyNow:
      '18 messages from 15 parents in the last week. No ward staff assigned yet.',
    synthesis:
      'Congestion and pedestrian risk during drop-off at St. Jude\'s Primary. Parents are asking for crossing patrols and speed enforcement. This is the second urgent theme after drainage and should be on today\'s walk-through.',
    signals: [
      { value: '18', label: 'Messages' },
      { value: '15', label: 'Citizens' },
      { value: '0', label: 'Staff assigned' },
    ],
    themeId: 'school-zone-traffic',
    primaryAction: {
      id: 'open-school-inbox',
      kind: 'openInbox',
      label: 'Open inbox theme',
      themeId: 'school-zone-traffic',
    },
    secondaryAction: {
      id: 'ask-school-zone',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'digital-skills',
    category: 'emerging',
    categoryLabel: 'Emerging',
    title: 'Digital skills demand',
    whyNow:
      'Adult learning and digital literacy requests are up 22% versus last quarter.',
    synthesis:
      'Constituents are asking for practical digital training alongside youth employment pathways. This is still smaller than RAISE demand, but it is the education theme most likely to become a formal inbox cluster.',
    signals: [
      { value: '+22%', label: 'vs last quarter' },
    ],
    primaryAction: {
      id: 'open-digital-insights',
      kind: 'openInsights',
      label: 'Open insights',
    },
    secondaryAction: {
      id: 'ask-digital-skills',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'monsoon-preparedness',
    category: 'govUpdate',
    categoryLabel: 'Gov Update',
    title: 'DNCC monsoon circular',
    whyNow:
      'Issued this morning. Ward teams are instructed to clear culverts before Thursday\'s expected rain.',
    synthesis:
      'The circular is useful cover for a site visit and an agency update on Sector 7. Pair it with the open DNCC cases so the request is timed to an official deadline, not a general complaint.',
    signals: [
      { value: 'Today', label: 'Issued' },
      { value: 'Thu', label: 'Clear-by' },
    ],
    issueId: 'drainage-sector-7',
    primaryAction: {
      id: 'open-monsoon-dossier',
      kind: 'openIssue',
      label: 'Open drainage dossier',
      issueId: 'drainage-sector-7',
    },
    secondaryAction: {
      id: 'ask-monsoon',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'drainage-response-coverage',
    category: 'news',
    categoryLabel: 'News',
    title: 'Faster drainage response',
    whyNow:
      'Dhaka Tribune published this morning. Tone is constructive and names you directly.',
    synthesis:
      'Local coverage is highlighting constituency engagement on drainage timelines. Social channels remain mixed. Worth reading before any public comment on the Sector 7 site visit.',
    signals: [
      { value: '4h', label: 'Ago' },
      { value: 'High', label: 'Confidence' },
    ],
    primaryAction: {
      id: 'open-drainage-news',
      kind: 'openReports',
      label: 'Open reports',
    },
    secondaryAction: {
      id: 'ask-coverage',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
  {
    id: 'youth-employment',
    category: 'positiveSignal',
    categoryLabel: 'Positive Signal',
    title: 'Youth employment uptake',
    whyNow:
      'Northern sector inquiries are steady and constructive. Employers are asking to partner on RAISE.',
    synthesis:
      '12 messages from 10 citizens, discourse up 44%. Focus is entry-level roles, vocational training, and Job Fair 2026. Over 80% of RAISE apprentices found work within three months. A good close to the briefing — and a candidate for an SMS automation.',
    signals: [
      { value: '12', label: 'Messages' },
      { value: '+44%', label: 'Discourse' },
      { value: '80%', label: 'RAISE placed' },
    ],
    issueId: 'youth-employment',
    themeId: 'youth-employment',
    primaryAction: {
      id: 'open-youth-dossier',
      kind: 'openIssue',
      label: 'Open dossier',
      issueId: 'youth-employment',
    },
    secondaryAction: {
      id: 'ask-youth',
      kind: 'askAgent',
      label: 'Ask agent',
    },
  },
]

export const mockBriefing: BriefingData = {
  ministerName: 'Arif',
  greeting: 'Good morning, Arif',
  dateLabel: 'Sunday, 16 August',
  summary:
    'Drainage reports in Ward 12 have spiked following overnight rain. Youth employment schemes show strong uptake in the northern sector. Transport policy review deadline is Thursday — two stakeholder briefs are pending your review.',
  items: mockBriefingItems,
  stats: deriveBriefingStats(mockBriefingItems),
}
