import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Briefcase,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  Search,
  Send,
  Sparkles,
} from 'lucide-react'
import type { CitizenReport } from '../types/citizenReport'
import {
  DRAFT_RESPONSE,
  OPPORTUNITY_MATCHES,
  RESEARCH_STEPS,
} from '../data/youthEmploymentResponseDemo'
import './YouthEmploymentResponseDemo.css'

interface YouthEmploymentResponseDemoProps {
  report: CitizenReport
  onBack: () => void
}

type DemoPhase = 'research' | 'draft' | 'sent'

function ResearchPhase({
  onComplete,
}: {
  onComplete: () => void
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [completedCount, setCompletedCount] = useState(0)
  const [showMatches, setShowMatches] = useState(false)
  const [visibleMatches, setVisibleMatches] = useState(0)
  const progress = Math.round(
    ((completedCount + (activeIndex < RESEARCH_STEPS.length ? 0.35 : 0)) / RESEARCH_STEPS.length) * 100,
  )

  useEffect(() => {
    if (activeIndex >= RESEARCH_STEPS.length) return

    const step = RESEARCH_STEPS[activeIndex]
    const timer = window.setTimeout(() => {
      setCompletedCount((count) => count + 1)
      setActiveIndex((index) => index + 1)
    }, step.durationMs)

    return () => window.clearTimeout(timer)
  }, [activeIndex])

  useEffect(() => {
    if (activeIndex < RESEARCH_STEPS.length) return

    const revealTimer = window.setTimeout(() => setShowMatches(true), 400)
    return () => window.clearTimeout(revealTimer)
  }, [activeIndex])

  useEffect(() => {
    if (!showMatches) return

    if (visibleMatches < OPPORTUNITY_MATCHES.length) {
      const timer = window.setTimeout(() => {
        setVisibleMatches((count) => count + 1)
      }, 320)
      return () => window.clearTimeout(timer)
    }

    const completeTimer = window.setTimeout(onComplete, 900)
    return () => window.clearTimeout(completeTimer)
  }, [showMatches, visibleMatches, onComplete])

  return (
    <div className="ye-demo__research">
      <div className="ye-demo__ai-orb" aria-hidden="true">
        <div className="ye-demo__ai-orb-ring ye-demo__ai-orb-ring--outer" />
        <div className="ye-demo__ai-orb-ring ye-demo__ai-orb-ring--inner" />
        <div className="ye-demo__ai-orb-core">
          <Sparkles size={22} strokeWidth={2} />
        </div>
        <div className="ye-demo__ai-orb-scan" />
      </div>

      <div className="ye-demo__research-header">
        <span className="ye-demo__eyebrow">AI RESEARCH IN PROGRESS</span>
        <h2 className="ye-demo__research-title">Finding apprenticeship opportunities</h2>
        <p className="ye-demo__research-subtitle">
          Cross-referencing RAISE programs, local employers, and Job Fair 2026 openings.
        </p>
      </div>

      <div className="ye-demo__progress" aria-label={`Research ${progress}% complete`}>
        <div className="ye-demo__progress-track">
          <div className="ye-demo__progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="ye-demo__progress-label">{progress}%</span>
      </div>

      <ol className="ye-demo__steps">
        {RESEARCH_STEPS.map((step, index) => {
          const isComplete = index < completedCount
          const isActive = index === activeIndex && !isComplete
          const isPending = index > activeIndex

          return (
            <li
              key={step.id}
              className={`ye-demo__step${
                isComplete ? ' ye-demo__step--complete' : ''
              }${isActive ? ' ye-demo__step--active' : ''}${
                isPending ? ' ye-demo__step--pending' : ''
              }`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <span className="ye-demo__step-icon" aria-hidden="true">
                {isComplete ? (
                  <Check size={14} strokeWidth={2.5} />
                ) : isActive ? (
                  <Loader2 size={14} strokeWidth={2.5} className="ye-demo__spin" />
                ) : (
                  <Search size={14} strokeWidth={2} />
                )}
              </span>
              <div className="ye-demo__step-copy">
                <span className="ye-demo__step-label">{step.label}</span>
                {(isActive || isComplete) && (
                  <span className="ye-demo__step-detail">{step.detail}</span>
                )}
              </div>
              {isActive && <span className="ye-demo__step-pulse" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>

      {showMatches && (
        <section className="ye-demo__matches" aria-label="Matched opportunities">
          <div className="ye-demo__matches-header">
            <Briefcase size={14} strokeWidth={2} />
            <span>MATCHED OPPORTUNITIES</span>
          </div>
          <div className="ye-demo__matches-list">
            {OPPORTUNITY_MATCHES.map((match, index) => (
              <article
                key={match.id}
                className={`ye-demo__match-card${
                  index < visibleMatches ? ' ye-demo__match-card--visible' : ''
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="ye-demo__match-top">
                  <h3 className="ye-demo__match-title">{match.title}</h3>
                  <span className="ye-demo__match-score">{match.matchPercent}% match</span>
                </div>
                <p className="ye-demo__match-org">{match.org}</p>
                <p className="ye-demo__match-detail">{match.detail}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function DraftPhase({
  report,
  onApprove,
  onBack,
}: {
  report: CitizenReport
  onApprove: () => void
  onBack: () => void
}) {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setRevealed(true), 120)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className={`ye-demo__draft${revealed ? ' ye-demo__draft--revealed' : ''}`}>
      <div className="ye-demo__draft-header">
        <span className="ye-demo__eyebrow">DRAFT READY FOR REVIEW</span>
        <h2 className="ye-demo__draft-title">AI-drafted response</h2>
        <p className="ye-demo__draft-subtitle">
          Personalized reply for {report.citizenLabel} based on {OPPORTUNITY_MATCHES.length} matched programs.
        </p>
      </div>

      <article className="ye-demo__email">
        <div className="ye-demo__email-row">
          <span className="ye-demo__email-label">To</span>
          <span className="ye-demo__email-value">{DRAFT_RESPONSE.to}</span>
        </div>
        <div className="ye-demo__email-row">
          <span className="ye-demo__email-label">Subject</span>
          <span className="ye-demo__email-value">{DRAFT_RESPONSE.subject}</span>
        </div>
        <div className="ye-demo__email-body">{DRAFT_RESPONSE.body}</div>
      </article>

      <div className="ye-demo__actions">
        <button type="button" className="ye-demo__btn ye-demo__btn--ghost" onClick={onBack}>
          Back to reports
        </button>
        <button type="button" className="ye-demo__btn ye-demo__btn--primary" onClick={onApprove}>
          <Send size={16} strokeWidth={2} />
          Approve &amp; Send
        </button>
      </div>
    </div>
  )
}

function SentPhase({ onBack }: { onBack: () => void }) {
  return (
    <div className="ye-demo__sent">
      <div className="ye-demo__sent-icon" aria-hidden="true">
        <CheckCircle2 size={36} strokeWidth={2} />
      </div>
      <h2 className="ye-demo__sent-title">Response sent</h2>
      <p className="ye-demo__sent-text">
        Your approved reply was delivered to{' '}
        <strong>{DRAFT_RESPONSE.to}</strong> with links to all three apprenticeship options.
      </p>
      <div className="ye-demo__sent-meta">
        <Mail size={14} strokeWidth={2} />
        <span>Sent via constituency outreach · just now</span>
      </div>
      <button type="button" className="ye-demo__btn ye-demo__btn--primary" onClick={onBack}>
        Back to reports
      </button>
    </div>
  )
}

export default function YouthEmploymentResponseDemo({
  report,
  onBack,
}: YouthEmploymentResponseDemoProps) {
  const [phase, setPhase] = useState<DemoPhase>('research')

  return (
    <div className="ye-demo">
      <header className="ye-demo__header">
        <button
          type="button"
          className="ye-demo__back"
          onClick={onBack}
          aria-label="Back to citizen reports"
        >
          <ArrowLeft size={18} strokeWidth={2} />
          Back to reports
        </button>
      </header>

      <section className="ye-demo__context">
        <span className="ye-demo__breadcrumb">RESPOND WITH AI</span>
        <h1 className="ye-demo__title">Youth employment inquiry</h1>
        <blockquote className="ye-demo__quote">&ldquo;{report.excerpt}&rdquo;</blockquote>
      </section>

      {phase === 'research' && (
        <ResearchPhase onComplete={() => setPhase('draft')} />
      )}
      {phase === 'draft' && (
        <DraftPhase
          report={report}
          onApprove={() => setPhase('sent')}
          onBack={onBack}
        />
      )}
      {phase === 'sent' && <SentPhase onBack={onBack} />}
    </div>
  )
}
