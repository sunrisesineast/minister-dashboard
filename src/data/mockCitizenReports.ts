import type { CitizenReport } from '../types/citizenReport'

const drainageReports: CitizenReport[] = [
  {
    id: 'dr-1',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Verified Resident, Block E',
    location: 'Sector 7, Block E',
    submittedAt: '45m ago',
    status: 'open',
    channel: 'email',
    contact: { email: 'rashid.blockE@email.com', phone: '+8801712345601' },
    excerpt:
      'The water hasn\'t cleared for three days. It\'s impossible to walk to the main road without wading through knee-deep sludge.',
    body:
      'The water hasn\'t cleared for three days. It\'s impossible to walk to the main road without wading through knee-deep sludge. Children cannot get to school safely. Please send someone to inspect the drains on Maple Street immediately.',
  },
  {
    id: 'dr-2',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Verified Resident, Block A',
    location: 'Sector 7, Block A',
    submittedAt: '2h ago',
    status: 'in-progress',
    channel: 'portal',
    contact: { email: 'amina.hassan@email.com', phone: '+8801812345602' },
    excerpt:
      'Multiple complaints to the ward office have been ignored. The drains are completely blocked with plastic waste.',
    body:
      'Multiple complaints to the ward office have been ignored. The drains are completely blocked with plastic waste. We need a proper cleaning crew, not another promise.',
  },
  {
    id: 'dr-3',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Parent, Mirpur-10',
    location: 'Mirpur-10 Crossing',
    submittedAt: '3h ago',
    status: 'open',
    channel: 'sms',
    contact: { phone: '+8801912345603' },
    excerpt:
      'Standing water at the Mirpur-10 crossing is blocking the school route. Buses are rerouting and parents are stuck in traffic.',
    body:
      'Standing water at the Mirpur-10 crossing is blocking the school route. Buses are rerouting and parents are stuck in traffic. This happens every time it rains and nothing changes.',
  },
  {
    id: 'dr-4',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Shop Owner, Maple Street',
    location: 'Maple Street',
    submittedAt: '5h ago',
    status: 'in-progress',
    channel: 'email',
    contact: { email: 'karim.shop@email.com', phone: '+8801612345604' },
    excerpt:
      'My storefront has been flooded twice this week. Customers cannot enter and stock is getting damaged.',
    body:
      'My storefront has been flooded twice this week. Customers cannot enter and stock is getting damaged. The culvert behind my shop is clearly blocked.',
  },
  {
    id: 'dr-5',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Verified Resident, Oak Avenue',
    location: 'Oak Avenue',
    submittedAt: 'Yesterday',
    status: 'resolved',
    channel: 'portal',
    contact: { email: 'nadia.oak@email.com', phone: '+8801512345605' },
    excerpt:
      'Water finally receded after the emergency pump crew came yesterday evening. Thank you for the quick follow-up.',
    body:
      'Water finally receded after the emergency pump crew came yesterday evening. Thank you for the quick follow-up. Please schedule regular drain maintenance before the next storm.',
  },
  {
    id: 'dr-6',
    themeId: 'drainage-sector-7',
    citizenLabel: 'Community Leader, Sector 7',
    location: 'Sector 7, Block C',
    submittedAt: 'Yesterday',
    status: 'open',
    channel: 'email',
    contact: { email: 'leader.sector7@email.com', phone: '+8801712345606' },
    excerpt:
      'Forty households on our lane are affected. We need a coordinated response from DNCC and WASA.',
    body:
      'Forty households on our lane are affected. We need a coordinated response from DNCC and WASA. Residents are organizing sandbags but the underlying drainage failure must be fixed.',
  },
]

const youthEmploymentReports: CitizenReport[] = [
  {
    id: 'ye-1',
    themeId: 'youth-employment',
    citizenLabel: 'Parent, Northern Sector',
    location: 'Northern Sector',
    submittedAt: '1h ago',
    status: 'open',
    channel: 'email',
    contact: { email: 'parent.north@email.com', phone: '+8801812345701' },
    excerpt:
      'My son finished his SSC exams and is looking for a summer placement. Are there any local apprenticeship schemes we can apply to?',
    body:
      'My son finished his SSC exams and is looking for a summer placement. Are there any local apprenticeship schemes we can apply to? He is interested in electrical work and has completed a basic vocational course.',
  },
  {
    id: 'ye-2',
    themeId: 'youth-employment',
    citizenLabel: 'Local Employer, Kawran',
    location: 'Kawran',
    submittedAt: '3h ago',
    status: 'in-progress',
    channel: 'portal',
    contact: { email: 'hr.kawran.mfg@email.com', phone: '+8801712345702' },
    excerpt:
      'We run a small manufacturing unit and would like to partner on vocational training. Who should we contact about the RAISE program?',
    body:
      'We run a small manufacturing unit and would like to partner on vocational training. Who should we contact about the RAISE program? We can take on 6 apprentices this quarter.',
  },
  {
    id: 'ye-3',
    themeId: 'youth-employment',
    citizenLabel: 'Recent Graduate, Mirpur',
    location: 'Mirpur',
    submittedAt: '5h ago',
    status: 'open',
    channel: 'sms',
    contact: { phone: '+8801912345703' },
    excerpt:
      'Saw the Job Fair 2026 announcement online. How do I register for the digital skills track?',
    body:
      'Saw the Job Fair 2026 announcement online. How do I register for the digital skills track? I have a diploma in computer science but no work experience yet.',
  },
  {
    id: 'ye-4',
    themeId: 'youth-employment',
    citizenLabel: 'Youth Council Rep',
    location: 'Northern Sector',
    submittedAt: 'Yesterday',
    status: 'in-progress',
    channel: 'email',
    contact: { email: 'youth.council@email.com', phone: '+8801612345704' },
    excerpt:
      'Our ward youth group wants to host a career guidance session. Can the constituency office share RAISE training materials?',
    body:
      'Our ward youth group wants to host a career guidance session. Can the constituency office share RAISE training materials? We expect 40 participants aged 17–22.',
  },
  {
    id: 'ye-5',
    themeId: 'youth-employment',
    citizenLabel: 'Verified Resident, Kawran',
    location: 'Kawran',
    submittedAt: '2d ago',
    status: 'resolved',
    channel: 'portal',
    contact: { email: 'sadia.kawran@email.com', phone: '+8801512345705' },
    excerpt:
      'Received the SMS with Job Fair 2026 details. Registration was straightforward — thank you.',
    body:
      'Received the SMS with Job Fair 2026 details. Registration was straightforward — thank you. Please keep us updated on employer booths for hospitality roles.',
  },
]

export const mockCitizenReports: CitizenReport[] = [
  ...drainageReports,
  ...youthEmploymentReports,
]

export function getCitizenReportsForTheme(themeId: string): CitizenReport[] {
  return mockCitizenReports.filter((report) => report.themeId === themeId)
}
