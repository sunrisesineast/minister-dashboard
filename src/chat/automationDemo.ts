import type { SuggestionAdapter, ThreadMessage } from '@assistant-ui/react'

export const CREATE_AUTOMATION_PROMPT =
  'Create an SMS automation for citizens reporting youth employment inquiries — send them RAISE training and Job Fair 2026 details.'

export const CREATE_AUTOMATION_TITLE = 'Create an SMS automation'
export const CREATE_AUTOMATION_SUBTITLE =
  'Youth job inquiries → RAISE training & Job Fair 2026'

export const ACTIVATE_AUTOMATION_PROMPT = 'Activate this automation'
export const BANGLA_SMS_PROMPT = 'Preview the Bangla SMS'
export const NARROW_AUDIENCE_PROMPT = "Limit it to this week's reporters"

export const DRAFT_FOLLOWUPS = [
  ACTIVATE_AUTOMATION_PROMPT,
  BANGLA_SMS_PROMPT,
  NARROW_AUDIENCE_PROMPT,
] as const

export const SMS_EN =
  'Dhaka North MP office: Thanks for writing about jobs. RAISE offers free skills training, apprenticeships, and Job Fair 2026. Reply JOB to register, or visit your ward youth desk with NID.'

export const SMS_BN =
  'ঢাকা উত্তর এমপি অফিস: চাকরি বিষয়ে আপনার বার্তার জন্য ধন্যবাদ। RAISE-এ বিনামূল্যে দক্ষতা প্রশিক্ষণ, অ্যাপ্রেন্টিসশিপ ও Job Fair 2026 চলছে। নিবন্ধনে JOB লিখে রিপ্লাই করুন অথবা NID নিয়ে ওয়ার্ড যুব ডেস্কে আসুন।'

export const LIVE_MARKER = 'Automation is now active'

export type AutomationView = {
  status: 'draft' | 'active'
  language: 'en' | 'bn'
  audience: 'all' | 'week'
}

function getTextParts(message: ThreadMessage): string {
  return message.content
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('\n')
    .trim()
}

export function getUserTexts(messages: readonly ThreadMessage[]): string[] {
  return messages.filter((message) => message.role === 'user').map(getTextParts)
}

export function getLastAssistantText(messages: readonly ThreadMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const message = messages[i]
    if (message.role === 'assistant') return getTextParts(message)
  }
  return ''
}

export function getLastUserText(messages: readonly ThreadMessage[]): string {
  const users = getUserTexts(messages)
  return users.at(-1) ?? ''
}

function normalize(text: string): string {
  return text.toLowerCase().trim()
}

export function isCreateAutomationIntent(text: string): boolean {
  const query = normalize(text)
  if (query.includes('create an sms automation')) return true
  if (query.includes('automation') && (query.includes('raise') || query.includes('youth') || query.includes('job'))) {
    return true
  }
  return query.includes('sms') && (query.includes('raise') || query.includes('youth employment'))
}

export function isActivateIntent(text: string): boolean {
  const query = normalize(text)
  if (query === ACTIVATE_AUTOMATION_PROMPT.toLowerCase()) return true
  if (query.includes('activate this automation') || query.includes('go live') || query.includes('turn it on')) {
    return true
  }
  if (/^(yes|ok|okay|confirm|activate|launch|send it)\b/.test(query) && query.length < 48) {
    return true
  }
  return query.includes('activate') && query.includes('automation')
}

export function isBanglaIntent(text: string): boolean {
  const query = normalize(text)
  return query.includes('bangla') || query.includes('bengali') || query.includes('বাংলা')
}

export function isNarrowIntent(text: string): boolean {
  const query = normalize(text)
  if (query === NARROW_AUDIENCE_PROMPT.toLowerCase()) return true
  return (
    (query.includes('this week') || query.includes("this week's")) &&
    (query.includes('reporter') || query.includes('limit') || query.includes('narrow'))
  )
}

export function isAutomationThread(messages: readonly ThreadMessage[]): boolean {
  return getUserTexts(messages).some(isCreateAutomationIntent)
}

export function getAutomationView(messages: readonly ThreadMessage[]): AutomationView | null {
  if (!isAutomationThread(messages)) return null

  const users = getUserTexts(messages)
  const lastAssistant = getLastAssistantText(messages)
  const audience = users.some(isNarrowIntent) ? 'week' : 'all'
  const language = users.some(isBanglaIntent) ? 'bn' : 'en'

  if (!lastAssistant.includes('RAISE') && !lastAssistant.includes(LIVE_MARKER)) return null

  if (lastAssistant.includes(LIVE_MARKER)) {
    return { status: 'active', language, audience }
  }

  return { status: 'draft', language, audience }
}

function audienceCopy(audience: 'all' | 'week'): { count: string; detail: string } {
  if (audience === 'week') {
    return {
      count: '7 citizens this week',
      detail: '7 of 10 youth-employment reporters from the last 7 days, plus future reports this week',
    }
  }
  return {
    count: '10 citizens now',
    detail: '10 current youth-employment reporters, plus every new report tagged Youth employment',
  }
}

export function buildAutomationResponse(messages: readonly ThreadMessage[]): string | null {
  const lastUser = getLastUserText(messages)
  if (!lastUser) return null

  const inThread = isAutomationThread(messages)
  const users = getUserTexts(messages)
  const audience = users.some(isNarrowIntent) ? 'week' : 'all'
  const people = audienceCopy(audience)

  if (inThread && isActivateIntent(lastUser)) {
    return (
      `${LIVE_MARKER}. RAISE job-pathway SMS will go to ${people.count} immediately, then to every new youth-employment report within five minutes. ` +
      'Channel is SMS. Citizens can reply JOB for the nearest registration point. I will flag bounce-backs and opt-outs in your inbox.'
    )
  }

  if (inThread && isBanglaIntent(lastUser)) {
    return (
      'Here is the Bangla SMS for the same RAISE automation. The English original stays in the draft if you want to switch back before activating.\n\n' +
      `"${SMS_BN}"\n\n` +
      'Activate when the copy looks right, or limit the first send to this week’s reporters.'
    )
  }

  if (inThread && isNarrowIntent(lastUser)) {
    return (
      'Updated. The first send now covers 7 citizens who reported youth employment this week, instead of all 10 in the theme. ' +
      'Future reports this week still get the RAISE SMS. Review the draft card and activate when ready.'
    )
  }

  if (isCreateAutomationIntent(lastUser)) {
    return (
      'Youth employment is already in your inbox: 12 messages from 10 citizens, with discourse up 44%. ' +
      'The closest live government programme is RAISE — Recovery and Advancement of Informal Sector Employment ' +
      '(PKSF / World Bank). It offers skills training, industrial apprenticeships, and Job Fair 2026. ' +
      'Over 80% of graduated apprentices found work within three months.\n\n' +
      `I drafted an SMS automation that texts ${people.detail}. Review the card, then activate it or adjust the copy.`
    )
  }

  return null
}

export const automationSuggestionAdapter: SuggestionAdapter = {
  async generate({ messages }) {
    const view = getAutomationView(messages)
    if (view?.status !== 'draft') return []
    return DRAFT_FOLLOWUPS.map((prompt) => ({ prompt }))
  },
}
