import type { BriefingItem, BriefingItemStatus, BriefingSession, BriefingStats } from '../types/briefing'

/** Later: POST /briefing/sessions. Keep this signature. */
export function createBriefingSession(items: BriefingItem[]): BriefingSession {
  return {
    id: `briefing-${Date.now()}`,
    startedAt: new Date().toISOString(),
    currentIndex: 0,
    itemStatuses: Object.fromEntries(items.map((item) => [item.id, 'pending' as const])),
  }
}

export function deriveBriefingStats(items: BriefingItem[]): BriefingStats {
  const count = (category: BriefingItem['category']) =>
    items.filter((item) => item.category === category).length

  return {
    importantDevelopments: items.length,
    needAttention: count('needAttention'),
    emerging: count('emerging'),
    govUpdate: count('govUpdate'),
    news: count('news'),
    positiveSignal: count('positiveSignal'),
  }
}

export function countByStatus(
  session: BriefingSession,
  status: BriefingItemStatus,
): number {
  return Object.values(session.itemStatuses).filter((value) => value === status).length
}

/** Later: PATCH /briefing/sessions/:id/items/:itemId */
export function markAndAdvance(
  session: BriefingSession,
  items: BriefingItem[],
  itemId: string,
  status: Exclude<BriefingItemStatus, 'pending'>,
): BriefingSession {
  const itemStatuses = { ...session.itemStatuses, [itemId]: status }
  const isLast = session.currentIndex >= items.length - 1

  if (isLast) {
    return {
      ...session,
      itemStatuses,
      completedAt: new Date().toISOString(),
    }
  }

  return {
    ...session,
    itemStatuses,
    currentIndex: session.currentIndex + 1,
  }
}

export function goToPreviousItem(session: BriefingSession): BriefingSession {
  if (session.currentIndex <= 0) return session
  return { ...session, currentIndex: session.currentIndex - 1 }
}
