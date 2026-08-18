import type { ChatModelAdapter, ThreadMessage } from '@assistant-ui/react'
import { buildAutomationResponse, getLastUserText } from './automationDemo'

function buildAgentResponse(messages: readonly ThreadMessage[]): string {
  const automation = buildAutomationResponse(messages)
  if (automation) return automation

  const query = getLastUserText(messages).toLowerCase()

  if (query.includes('youth') || query.includes('employment') || query.includes('job fair') || query.includes('raise')) {
    return (
      'Youth employment is a stable policy theme: 12 messages from 10 citizens, with discourse up 44%. ' +
      'Inquiries focus on entry-level roles and vocational training, especially in the northern sector. ' +
      'The closest live government programme is RAISE — skills training, industrial apprenticeships, and Job Fair 2026. ' +
      'Over 80% of RAISE apprentices found work within three months. I can draft an SMS automation that texts these ' +
      'citizens the registration details.'
    )
  }

  if (query.includes('sector 7') || query.includes('drainage') || query.includes('flood')) {
    return (
      'Sector 7 drainage is the highest-priority active issue. There are 47 active reports from 31 citizens, ' +
      'with velocity up 62% over the last 7 days. Hotspots cluster around Mirpur-10 and Sector 7 blocks A and E. ' +
      'DNCC has 14 open cases, 22 in progress, and 9 resolved. I recommend requesting an agency update and ' +
      'scheduling a site visit within 48 hours.'
    )
  }

  if (query.includes('urgent') || query.includes('priority')) {
    return (
      'Two themes are flagged urgent in your inbox: Drainage – Sector 7 (surging, 47 messages) and emerging ' +
      'school-zone traffic concerns near St. Jude\'s Primary. Drainage has the highest citizen impact and ' +
      'should be your first briefing item today.'
    )
  }

  if (query.includes('school') || query.includes('traffic')) {
    return (
      'School-zone traffic is an emerging theme with 18 messages from 15 citizens. Parents report congestion ' +
      'and pedestrian safety risks during drop-off at St. Jude\'s Primary. Ward staff have not yet been ' +
      'assigned. Consider coordinating crossing patrols with the traffic police unit.'
    )
  }

  if (query.includes('briefing') || query.includes('today')) {
    return (
      'Your morning briefing highlights rising flood reports in Sector 7, steady youth employment inquiries, ' +
      'and declining waste-collection complaints in Riverside. Citizen sentiment on drainage is strongly negative. ' +
      'Would you like a one-page summary for your cabinet meeting?'
    )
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
