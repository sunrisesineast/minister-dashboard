import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react'
import { buildAutomationResponse, getLastUserText } from './automationDemo'

const RESPONSES = {
  youth:
    'Youth employment is a stable policy theme: 12 messages from 10 citizens, with discourse up 44%. ' +
    'Inquiries focus on entry-level roles and vocational training, especially in the northern sector. ' +
    'The closest live government programme is RAISE — skills training, industrial apprenticeships, and Job Fair 2026. ' +
    'Over 80% of RAISE apprentices found work within three months. I can draft an SMS automation that texts these ' +
    'citizens the registration details.',
  drainage:
    'Sector 7 drainage is the highest-priority active issue. There are 47 active reports from 31 citizens, ' +
    'with velocity up 62% over the last 7 days. Hotspots cluster around Mirpur-10 and Sector 7 blocks A and E. ' +
    'DNCC has 14 open cases, 22 in progress, and 9 resolved. I recommend requesting an agency update and ' +
    'scheduling a site visit within 48 hours.',
  school:
    'School-zone traffic is an emerging theme with 18 messages from 15 citizens. Parents report congestion ' +
    'and pedestrian safety risks during drop-off at St. Jude\'s Primary. Ward staff have not yet been ' +
    'assigned. Consider coordinating crossing patrols with the traffic police unit.',
  transport:
    'The transport policy review is due Thursday, with two stakeholder briefs still unsigned. ' +
    'Public coverage of your recent statement is constructive; social chatter in Sector 7 is starting to tie route reliability ' +
    'to drainage delays. I recommend a one-page cabinet note: school-zone enforcement, peak-hour bus reliability in Kawran, ' +
    'and a 48-hour drainage site visit so the infrastructure timeline does not dominate the review.',
  wasa:
    'WASA averages 18 days to resolve sewerage cases versus 12 days at DNCC. Seasonal waterlogging has now dominated ' +
    'Q2 constituent reporting for three consecutive years. I would request a joint DNCC–WASA update timed to tomorrow\'s ' +
    'monsoon circular, and flag the 14 still-open Sector 7 cases as the test of whether mitigation is actually moving.',
  digital:
    'Digital skills is an emerging education theme: adult learning and literacy requests are up 22% versus last quarter. ' +
    'It is smaller than youth employment, but it pairs well with RAISE pathways. Consider a short constituent note pointing ' +
    'adult learners to the same Job Fair 2026 vocational track rather than standing up a separate programme yet.',
  monsoon:
    'DNCC\'s monsoon circular landed this morning: ward teams must clear culverts before Thursday\'s expected rain. ' +
    'Use it as cover for a Sector 7 site visit and a written agency update. The circular gives you a deadline that is not ' +
    'just a citizen complaint.',
  news:
    'Dhaka Tribune\'s piece this morning names you on faster drainage response and is constructive. Social channels are mixed ' +
    'on timelines. Read it before any comment on a Sector 7 visit so you are not surprising your own coverage.',
  briefing:
    'Your morning briefing highlights rising flood reports in Sector 7, steady youth employment inquiries, ' +
    'and declining waste-collection complaints in Riverside. Citizen sentiment on drainage is strongly negative. ' +
    'Would you like a one-page summary for your cabinet meeting?',
}

const BRIEFING_ITEM_RESPONSES: Record<string, string> = {
  'drainage-sector-7': RESPONSES.drainage,
  'transport-policy-review': RESPONSES.transport,
  'wasa-resolution-lag': RESPONSES.wasa,
  'school-zone-traffic': RESPONSES.school,
  'digital-skills': RESPONSES.digital,
  'monsoon-preparedness': RESPONSES.monsoon,
  'drainage-response-coverage': RESPONSES.news,
  'youth-employment': RESPONSES.youth,
}

function buildAgentResponse(messages: readonly ThreadMessage[]): string {
  const automation = buildAutomationResponse(messages)
  if (automation) return automation

  const query = getLastUserText(messages).toLowerCase()
  const briefingItemId = query.match(/item id:\s*([a-z0-9-]+)/i)?.[1]
  const briefingResponse = briefingItemId ? BRIEFING_ITEM_RESPONSES[briefingItemId] : undefined
  if (briefingResponse) return briefingResponse

  if (query.includes('youth') || query.includes('employment') || query.includes('job fair') || query.includes('raise')) {
    return RESPONSES.youth
  }

  if (query.includes('sector 7') || query.includes('drainage') || query.includes('flood')) {
    return RESPONSES.drainage
  }

  if (query.includes('urgent') || query.includes('priority')) {
    return (
      'Two themes are flagged urgent in your inbox: Drainage – Sector 7 (surging, 47 messages) and emerging ' +
      'school-zone traffic concerns near St. Jude\'s Primary. Drainage has the highest citizen impact and ' +
      'should be your first briefing item today.'
    )
  }

  if (query.includes('school') || query.includes('traffic')) {
    return RESPONSES.school
  }

  if (query.includes('transport') || query.includes('cabinet') || query.includes('stakeholder') || query.includes('policy review')) {
    return RESPONSES.transport
  }

  if (query.includes('wasa') || query.includes('resolution')) {
    return RESPONSES.wasa
  }

  if (query.includes('digital')) {
    return RESPONSES.digital
  }

  if (query.includes('monsoon') || query.includes('circular')) {
    return RESPONSES.monsoon
  }

  if (query.includes('tribune') || query.includes('coverage') || query.includes('news')) {
    return RESPONSES.news
  }

  if (query.includes('briefing') || query.includes('today')) {
    return RESPONSES.briefing
  }

  if (query.includes('sentiment') || query.includes('citizen')) {
    return (
      'Citizen sentiment on drainage is frustrated and urgent. Verified residents report knee-deep standing water ' +
      'for three days and unanswered ward-office complaints. Waste collection sentiment has improved after the ' +
      'contractor apology. Youth employment inquiries are constructive and partnership-oriented.'
    )
  }

  return (
    'I can help you analyze constituency intelligence — urgent inbox themes, issue dossiers, agency response ' +
    'status, citizen sentiment, briefing summaries, and citizen outreach automations. Try asking about Sector 7 ' +
    'drainage, youth employment, or creating an SMS automation.'
  )
}

async function* streamResponse(
  text: string,
  abortSignal: AbortSignal,
): AsyncGenerator<{ content: [{ type: 'text'; text: string }] }, void> {
  const words = text.split(' ')
  let accumulated = ''

  for (const word of words) {
    if (abortSignal.aborted) return

    accumulated = accumulated ? `${accumulated} ${word}` : word
    yield { content: [{ type: 'text', text: accumulated }] }
    await new Promise((resolve) => setTimeout(resolve, 28))
  }
}

export const ministerAgentAdapter: ChatModelAdapter = {
  run({ messages, abortSignal }) {
    const response = buildAgentResponse(messages)
    return streamResponse(response, abortSignal)
  },
}
