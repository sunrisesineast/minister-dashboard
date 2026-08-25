import type { BriefingItem } from '../types/briefing'

/** Later: the agent receives this as a tool-backed briefing context, not a pasted prompt. */
export function buildBriefingAgentPrompt(item: BriefingItem): string {
  const signals = item.signals.map((signal) => `${signal.value} ${signal.label}`).join(', ')

  return (
    `Walk me through this briefing item and recommend next actions.\n\n` +
    `Item ID: ${item.id}\n` +
    `Item: ${item.title}\n` +
    `Category: ${item.categoryLabel}\n` +
    `Why now: ${item.whyNow}\n` +
    (signals ? `Signals: ${signals}\n` : '') +
    `\nSynthesis:\n${item.synthesis}`
  )
}
