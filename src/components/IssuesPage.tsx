import {
  AlertTriangle,
  ChevronRight,
  Pin,
  Quote,
  TrendingUp,
  Zap,
} from 'lucide-react'
import type { AgencyStatus } from '../types/issueDossier'
import { getIssueDossier } from '../data/mockIssueDossier'
import IncidentTrendChart from './IncidentTrendChart'
import IssueHotspotMap from './IssueHotspotMap'
import IssuesPageHeader from './IssuesPageHeader'
import './IssuesPage.css'

interface IssuesPageProps {
  issueId?: string
  onActionClick?: (actionId: string) => void
}

function AgencyStatusRow({ item, maxCases }: { item: AgencyStatus; maxCases: number }) {
  const percent = maxCases > 0 ? (item.cases / maxCases) * 100 : 0

  return (
    <div className="issues-agency-row">
      <div className="issues-agency-row__header">
        <span className="issues-agency-row__label">{item.label}</span>
        <span className="issues-agency-row__count">{item.cases} CASES</span>
      </div>
      <div className="issues-agency-row__track">
        <div
          className={`issues-agency-row__bar issues-agency-row__bar--${item.variant}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default function IssuesPage({
  issueId,
  onActionClick,
}: IssuesPageProps) {
  const data = getIssueDossier(issueId)
  const { breadcrumb, title, priority, metrics, synthesis, trend, agencyStatus, quotes, recommendedActions, hotspots, mapCenter, mapZoom } = data
  const maxAgencyCases = Math.max(...agencyStatus.map((s) => s.cases), 1)

  return (
    <div className="issues-page">
      <IssuesPageHeader />

      <section className="issues-intro">
        <span className="issues-intro__breadcrumb">{breadcrumb}</span>
        <h1 className="issues-intro__title">{title}</h1>
        {priority === 'high' && (
          <span className="issues-priority-badge">
            <AlertTriangle size={13} strokeWidth={2.25} />
            HIGH PRIORITY
          </span>
        )}
      </section>

      <section className="issues-metrics" aria-label="Key metrics">
        <article className="issues-metric-card">
          <span className="issues-metric-card__label">ACTIVE REPORTS</span>
          <span className="issues-metric-card__value">{metrics.activeReports}</span>
        </article>
        <article className="issues-metric-card">
          <span className="issues-metric-card__label">AFFECTED CITIZENS</span>
          <span className="issues-metric-card__value">{metrics.affectedCitizens}</span>
        </article>
        <article className="issues-metric-card">
          <span className="issues-metric-card__label">IDENTIFIED HOTSPOTS</span>
          <span className="issues-metric-card__value">{metrics.hotspots}</span>
        </article>
        <article className="issues-metric-card">
          <span className="issues-metric-card__label">7-DAY VELOCITY</span>
          <span className="issues-metric-card__value issues-metric-card__value--velocity">
            <TrendingUp size={22} strokeWidth={2.5} />
            {metrics.velocityPercent}%
          </span>
        </article>
      </section>

      <section className="issues-synthesis" aria-label="Intelligence synthesis">
        <div className="issues-synthesis__accent" />
        <div className="issues-synthesis__body">
          <div className="issues-synthesis__header">
            <Pin size={14} strokeWidth={2} />
            <span>INTELLIGENCE SYNTHESIS</span>
          </div>
          <blockquote className="issues-synthesis__quote">{synthesis}</blockquote>
        </div>
      </section>

      <section className="issues-card" aria-label="7-day incident trend">
        <div className="issues-card__header">
          <span className="issues-card__title">7-DAY INCIDENT TREND</span>
        </div>
        <IncidentTrendChart data={trend} />
      </section>

      <section className="issues-card" aria-label="Agency resolution status">
        <h2 className="issues-card__title issues-card__title--standalone">AGENCY RESOLUTION STATUS</h2>
        <div className="issues-agency-list">
          {agencyStatus.map((item) => (
            <AgencyStatusRow key={item.label} item={item} maxCases={maxAgencyCases} />
          ))}
        </div>
      </section>

      <section className="issues-section" aria-label="Citizen sentiment">
        <h2 className="issues-section__title">CITIZEN SENTIMENT</h2>
        <div className="issues-quotes">
          {quotes.map((quote) => (
            <article key={quote.id} className="issues-quote-card">
              <Quote size={18} strokeWidth={1.5} className="issues-quote-card__icon" />
              <p className="issues-quote-card__text">{quote.text}</p>
              <footer className="issues-quote-card__attribution">— {quote.attribution}</footer>
            </article>
          ))}
        </div>
      </section>

      <section className="issues-section" aria-label="Geographic distribution">
        <h2 className="issues-section__title">GEOGRAPHIC DISTRIBUTION</h2>
        <div className="issues-map-card">
          <IssueHotspotMap
            center={mapCenter}
            zoom={mapZoom}
            hotspots={hotspots}
          />
          <div className="issues-map-card__legend">
            <span className="issues-map-card__dot" />
            Hotspot (High Volume)
          </div>
        </div>
      </section>

      <section className="issues-protocols" aria-label="Recommended protocols">
        <div className="issues-protocols__header">
          <Zap size={14} strokeWidth={2} />
          <span>RECOMMENDED PROTOCOLS</span>
        </div>
        <div className="issues-protocols__list">
          {recommendedActions.map((action) => (
            <button
              key={action.id}
              type="button"
              className="issues-protocols__item"
              onClick={() => onActionClick?.(action.id)}
            >
              {action.label}
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
