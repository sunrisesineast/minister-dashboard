import { ArrowRight, Calendar, Sparkles } from 'lucide-react'
import { countByStatus } from '../data/briefingSession'
import type { BriefingData, BriefingSession } from '../types/briefing'
import './HomePage.css'

interface HomePageProps {
  data: BriefingData
  session?: BriefingSession | null
  onStartBriefing?: () => void
}

export default function HomePage({ data, session, onStartBriefing }: HomePageProps) {
  const { greeting, dateLabel, summary, stats } = data
  const canContinue = Boolean(session && !session.completedAt)
  const remaining = session && !session.completedAt ? countByStatus(session, 'pending') : 0
  const ctaLabel = canContinue ? 'Continue Briefing' : 'Start Briefing'

  return (
    <div className="home-page">
      <header className="home-header">
        <div className="home-header__avatar" aria-hidden="true">
          <span className="home-header__avatar-initial">A</span>
        </div>
        <div className="home-header__brand">
          <span className="home-header__brand-line">Constituency</span>
          <span className="home-header__brand-line">Intel</span>
        </div>
        <button type="button" className="home-header__calendar" aria-label="Select date">
          <Calendar size={22} strokeWidth={1.5} />
        </button>
      </header>

      <section className="home-greeting">
        <h1 className="home-greeting__title">{greeting}</h1>
        <p className="home-greeting__date">{dateLabel}</p>
        <div className="home-greeting__section-label">
          <span>YOUR CONSTITUENCY TODAY</span>
          <span className="home-greeting__section-line" />
        </div>
      </section>

      <section className="ai-briefing" aria-label="AI briefing summary">
        <div className="ai-briefing__accent" />
        <div className="ai-briefing__body">
          <p className="ai-briefing__text">{summary}</p>
          <div className="ai-briefing__footer">
            <span className="ai-briefing__meta">
              <Sparkles size={14} strokeWidth={2} />
              {canContinue ? `${remaining} remaining` : 'AI Synthesized'}
            </span>
            <button
              type="button"
              className="ai-briefing__cta"
              onClick={onStartBriefing}
            >
              {ctaLabel}
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Constituency statistics">
        <article className="stats-card stats-card--full">
          <span className="stats-card__value">{stats.importantDevelopments}</span>
          <span className="stats-card__label">IMPORTANT DEVELOPMENTS</span>
        </article>

        <article className="stats-card">
          <span className="stats-card__value stats-card__value--error">
            {stats.needAttention}
          </span>
          <span className="stats-card__label">Need Attention</span>
        </article>

        <article className="stats-card">
          <span className="stats-card__value">{stats.emerging}</span>
          <span className="stats-card__label">Emerging</span>
        </article>

        <article className="stats-card">
          <span className="stats-card__value">{stats.govUpdate}</span>
          <span className="stats-card__label">Gov Update</span>
        </article>

        <article className="stats-card">
          <span className="stats-card__value">{stats.news}</span>
          <span className="stats-card__label">News</span>
        </article>

        <article className="stats-card stats-card--positive stats-card--full">
          <span className="stats-card__positive-label">Positive Signal</span>
          <span className="stats-card__positive-value">{stats.positiveSignal}</span>
        </article>
      </section>
    </div>
  )
}
