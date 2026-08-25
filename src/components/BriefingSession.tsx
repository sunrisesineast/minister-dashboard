import { useEffect } from 'react'
import { ArrowRight, Check, ChevronRight, Sparkles, X } from 'lucide-react'
import {
  countByStatus,
  createBriefingSession,
  goToPreviousItem,
  markAndAdvance,
} from '../data/briefingSession'
import type { BriefingAction, BriefingItem, BriefingSession as BriefingSessionState } from '../types/briefing'
import './BriefingSession.css'

interface BriefingSessionProps {
  items: BriefingItem[]
  session: BriefingSessionState
  onSessionChange: (session: BriefingSessionState) => void
  onAction: (action: BriefingAction, item: BriefingItem) => void
  onExit: () => void
}

const CATEGORY_CLASS: Record<BriefingItem['category'], string> = {
  needAttention: 'briefing-chip--attention',
  emerging: 'briefing-chip--emerging',
  govUpdate: 'briefing-chip--gov',
  news: 'briefing-chip--news',
  positiveSignal: 'briefing-chip--positive',
}

function CompleteView({
  session,
  items,
  onExit,
  onRestart,
}: {
  session: BriefingSessionState
  items: BriefingItem[]
  onExit: () => void
  onRestart: () => void
}) {
  const reviewed = countByStatus(session, 'reviewed')
  const skipped = countByStatus(session, 'skipped')

  return (
    <div className="briefing-session briefing-session--complete">
      <div className="briefing-complete">
        <div className="briefing-complete__icon" aria-hidden="true">
          <Check size={28} strokeWidth={2.25} />
        </div>
        <h1 className="briefing-complete__title">Briefing complete</h1>
        <p className="briefing-complete__meta">
          {reviewed} reviewed · {skipped} skipped · {items.length} items
        </p>
        <ul className="briefing-complete__list">
          {items.map((item) => (
            <li key={item.id} className="briefing-complete__row">
              <span className={`briefing-complete__status briefing-complete__status--${session.itemStatuses[item.id]}`}>
                {session.itemStatuses[item.id] === 'skipped' ? 'Skipped' : 'Reviewed'}
              </span>
              <span className="briefing-complete__name">{item.title}</span>
            </li>
          ))}
        </ul>
        <button type="button" className="briefing-session__primary" onClick={onExit}>
          Back to today
        </button>
        <button type="button" className="briefing-session__text-btn" onClick={onRestart}>
          Start again
        </button>
      </div>
    </div>
  )
}

export default function BriefingSession({
  items,
  session,
  onSessionChange,
  onAction,
  onExit,
}: BriefingSessionProps) {
  const item = items[session.currentIndex]
  const position = session.currentIndex + 1
  const isComplete = Boolean(session.completedAt) || !item

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onExit()
        return
      }
      if (isComplete || !item) return
      if (event.key === 'ArrowRight') {
        onSessionChange(markAndAdvance(session, items, item.id, 'reviewed'))
      }
      if (event.key === 'ArrowLeft') {
        onSessionChange(goToPreviousItem(session))
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isComplete, item, items, onExit, onSessionChange, session])

  if (isComplete) {
    return (
      <CompleteView
        session={session}
        items={items}
        onExit={onExit}
        onRestart={() => onSessionChange(createBriefingSession(items))}
      />
    )
  }

  const handleContinue = () => {
    onSessionChange(markAndAdvance(session, items, item.id, 'reviewed'))
  }

  const handleSkip = () => {
    onSessionChange(markAndAdvance(session, items, item.id, 'skipped'))
  }

  const handleAction = (action: BriefingAction) => {
    onSessionChange(markAndAdvance(session, items, item.id, 'reviewed'))
    onAction(action, item)
  }

  return (
    <div className="briefing-session">
      <header className="briefing-session__header">
        <button type="button" className="briefing-session__icon-btn" onClick={onExit} aria-label="Close briefing">
          <X size={20} strokeWidth={2} />
        </button>
        <div className="briefing-session__heading">
          <span className="briefing-session__eyebrow">Morning briefing</span>
          <span className="briefing-session__count" aria-live="polite">
            {position} of {items.length}
          </span>
        </div>
        <span className="briefing-session__header-spacer" aria-hidden="true" />
      </header>

      <div className="briefing-session__progress" aria-hidden="true">
        {items.map((entry, index) => {
          const status = session.itemStatuses[entry.id]
          const isCurrent = index === session.currentIndex
          return (
            <span
              key={entry.id}
              className={`briefing-session__tick${isCurrent ? ' briefing-session__tick--current' : ''}${
                status !== 'pending' && !isCurrent ? ` briefing-session__tick--${status}` : ''
              }`}
            />
          )
        })}
      </div>

      <article key={item.id} className="briefing-item">
        <span className={`briefing-chip ${CATEGORY_CLASS[item.category]}`}>{item.categoryLabel}</span>
        <h1 className="briefing-item__title">{item.title}</h1>

        <section className="briefing-item__why">
          <span className="briefing-item__why-label">
            <Sparkles size={13} strokeWidth={2} />
            Why now
          </span>
          <p>{item.whyNow}</p>
        </section>

        <p className="briefing-item__synthesis">{item.synthesis}</p>

        <dl className="briefing-item__signals">
          {item.signals.map((signal) => (
            <div key={signal.label} className="briefing-item__signal">
              <dt>{signal.label}</dt>
              <dd>{signal.value}</dd>
            </div>
          ))}
        </dl>

        <div className="briefing-item__destinations">
          <button
            type="button"
            className="briefing-item__destination"
            onClick={() => handleAction(item.primaryAction)}
          >
            <span>{item.primaryAction.label}</span>
            <ChevronRight size={18} strokeWidth={2} />
          </button>
          {item.secondaryAction && (
            <button
              type="button"
              className="briefing-item__destination"
              onClick={() => handleAction(item.secondaryAction!)}
            >
              <span>{item.secondaryAction.label}</span>
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          )}
        </div>
      </article>

      <footer className="briefing-session__footer">
        <button type="button" className="briefing-session__primary" onClick={handleContinue}>
          {session.currentIndex === items.length - 1 ? 'Finish briefing' : 'Continue'}
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>
        <div className="briefing-session__nav">
          <button
            type="button"
            className="briefing-session__text-btn"
            onClick={() => onSessionChange(goToPreviousItem(session))}
            disabled={session.currentIndex === 0}
          >
            Back
          </button>
          <button type="button" className="briefing-session__text-btn" onClick={handleSkip}>
            Skip
          </button>
        </div>
      </footer>
    </div>
  )
}
