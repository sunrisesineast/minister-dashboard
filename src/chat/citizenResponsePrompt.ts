import type { CitizenReport } from '../types/citizenReport'

export function buildCitizenResponsePrompt(report: CitizenReport): string {
  return (
    `Draft a constituency office response to this citizen report.\n\n` +
    `Reporter: ${report.citizenLabel}\n` +
    `Location: ${report.location}\n` +
    `Channel: ${report.channel.toUpperCase()}\n` +
    `Status: ${report.status}\n\n` +
    `Report:\n"${report.body}"`
  )
}
