import {
  AlertTriangle,
  Building2,
  Map,
  MessagesSquare,
  TrendingUp,
} from 'lucide-react'
import type { InsightsData } from '../types/insights'
import { mockInsightsData } from '../data/mockInsights'
import IssuesPageHeader from './IssuesPageHeader'
import './InsightsPage.css'

interface InsightsPageProps {
  data?: InsightsData
  onReviewHistory?: () => void
}

export default function InsightsPage({
  data = mockInsightsData,
  onReviewHistory,
}: InsightsPageProps) {
  const {
    breadcrumb,
    title,
    description,
    emergingThemes,
    hotspots,
    agencyPerformance,
    policySentiment,
    criticalIssue,
  } = data

  return (
    <div className="insights-page">
      <IssuesPageHeader />

      <section className="insights-intro">
        <span className="insights-intro__breadcrumb">{breadcrumb}</span>
        <h1 className="insights-intro__title">{title}</h1>
        <p className="insights-intro__description">{description}</p>
      </section>

      <section className="insights-panel" aria-label="Emerging themes">
        <header className="insights-panel__header">
          <TrendingUp size={16} strokeWidth={1.75} />
          <span>EMERGING THEMES</span>
        </header>
        <div className="insights-panel__stack">
          {emergingThemes.map((theme) => (
            <article key={theme.id} className="insights-unit">
              <span className={`insights-chip insights-chip--${theme.categoryVariant}`}>
                {theme.category}
              </span>
              <h2 className="insights-unit__title">{theme.title}</h2>
              <p className="insights-unit__body">{theme.description}</p>
              <footer className="insights-unit__footer">
                <span className="insights-unit__stat">↑{theme.changePercent}%</span>
                <span className="insights-unit__meta">vs. last quarter</span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-panel" aria-label="Geographic hotspots">
        <header className="insights-panel__header">
          <Map size={16} strokeWidth={1.75} />
          <span>GEOGRAPHIC HOTSPOTS</span>
        </header>
        <div className="insights-panel__stack">
          {hotspots.map((hotspot) => (
            <article key={hotspot.id} className="insights-unit">
              <div className="insights-unit__row">
                <span className="insights-unit__area">{hotspot.area}</span>
                <span className={`insights-chip insights-chip--${hotspot.tagVariant}`}>
                  {hotspot.tag}
                </span>
              </div>
              <h2 className="insights-unit__title">{hotspot.title}</h2>
              <p className="insights-unit__body">{hotspot.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-panel" aria-label="Government performance">
        <header className="insights-panel__header">
          <Building2 size={16} strokeWidth={1.75} />
          <span>GOVERNMENT PERFORMANCE</span>
        </header>
        <div className="insights-panel__stack">
          {agencyPerformance.map((agency) => (
            <article key={agency.id} className="insights-agency-card">
              <div className="insights-agency-card__info">
                <span className="insights-agency-card__name">{agency.name}</span>
                <span className="insights-agency-card__domain">{agency.domain}</span>
              </div>
              <div className="insights-agency-card__metric">
                <span className="insights-agency-card__days">{agency.avgResolutionDays} Days</span>
                <span className="insights-agency-card__label">Avg Resolution Time</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="insights-panel" aria-label="Policy sentiment">
        <header className="insights-panel__header">
          <MessagesSquare size={16} strokeWidth={1.75} />
          <span>POLICY SENTIMENT</span>
        </header>
        <article className="insights-unit insights-unit--flush">
          <span className="insights-unit__label">{policySentiment.label}</span>
          <h2 className="insights-unit__title">{policySentiment.title}</h2>
          <div className="insights-sentiment-bar">
            <div className="insights-sentiment-bar__header">
              <span>Positive Response</span>
              <span>{policySentiment.positivePercent}%</span>
            </div>
            <div className="insights-sentiment-bar__track">
              <div
                className="insights-sentiment-bar__fill"
                style={{ width: `${policySentiment.positivePercent}%` }}
              />
            </div>
          </div>
          <footer className="insights-unit__footer insights-unit__footer--text">
            <p className="insights-unit__body">{policySentiment.description}</p>
          </footer>
        </article>
      </section>

      <section
        className="insights-panel insights-panel--critical"
        aria-label="Recurring critical issue"
      >
        <div className="insights-critical__accent" />
        <div className="insights-critical__body">
          <div className="insights-critical__icon-wrap" aria-hidden="true">
            <AlertTriangle size={20} strokeWidth={2.25} />
          </div>
          <span className="insights-critical__label">RECURRING CRITICAL ISSUE</span>
          <h2 className="insights-critical__title">{criticalIssue.title}</h2>
          <p className="insights-critical__text">{criticalIssue.description}</p>
          <button type="button" className="insights-critical__cta" onClick={onReviewHistory}>
            Review History
          </button>
        </div>
      </section>
    </div>
  )
}
