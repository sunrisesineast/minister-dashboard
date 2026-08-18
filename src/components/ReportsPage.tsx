import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import type { CoverageItem, ReportsData } from '../types/reports'
import { mockReportsData } from '../data/mockReports'
import ReportsPageHeader from './ReportsPageHeader'
import './ReportsPage.css'

interface ReportsPageProps {
  data?: ReportsData
  onSeeFullFeed?: () => void
  onCoverageAction?: (itemId: string) => void
}

function CoverageCard({
  item,
  onAction,
}: {
  item: CoverageItem
  onAction?: (id: string) => void
}) {
  const isEmerging = item.type === 'emerging'

  return (
    <article
      className={`reports-coverage-card${isEmerging ? ' reports-coverage-card--emerging' : ''}`}
    >
      {item.imageUrl && (
        <div className="reports-coverage-card__image-wrap">
          <img
            className="reports-coverage-card__image"
            src={item.imageUrl}
            alt=""
          />
        </div>
      )}

      <div className="reports-coverage-card__body">
        <div className="reports-coverage-card__meta-row">
          <div className="reports-coverage-card__labels">
            {isEmerging && (
              <TrendingUp size={14} strokeWidth={2} className="reports-coverage-card__narrative-icon" />
            )}
            <span
              className={`reports-coverage-card__category${
                isEmerging ? ' reports-coverage-card__category--emerging' : ''
              }`}
            >
              {item.categoryLabel}
            </span>
          </div>
          {item.timeLabel && (
            <span className="reports-coverage-card__time">{item.timeLabel}</span>
          )}
          {item.statusLabel && (
            <span className="reports-coverage-card__status">{item.statusLabel}</span>
          )}
        </div>

        <h3 className="reports-coverage-card__title">{item.title}</h3>
        <p className="reports-coverage-card__source">{item.source}</p>

        <div className="reports-coverage-card__actions">
          <button
            type="button"
            className={`reports-coverage-card__btn${
              isEmerging ? ' reports-coverage-card__btn--primary' : ' reports-coverage-card__btn--outline'
            }`}
            onClick={() => onAction?.(item.id)}
          >
            {item.primaryAction}
          </button>
          <span
            className={`reports-coverage-card__badge reports-coverage-card__badge--${item.badge.variant}`}
          >
            {item.badge.variant === 'confidence' ? (
              <Check size={12} strokeWidth={2.5} />
            ) : (
              <AlertTriangle size={12} strokeWidth={2.25} />
            )}
            {item.badge.label}
          </span>
        </div>
      </div>
    </article>
  )
}

export default function ReportsPage({
  data = mockReportsData,
  onSeeFullFeed,
  onCoverageAction,
}: ReportsPageProps) {
  const { breadcrumb, title, description, summary, aiSynthesis, coverage } = data

  return (
    <div className="reports-page">
      <ReportsPageHeader />

      <section className="reports-intro">
        <span className="reports-intro__breadcrumb">{breadcrumb}</span>
        <h1 className="reports-intro__title">{title}</h1>
        <p className="reports-intro__description">{description}</p>
      </section>

      <section className="reports-summary" aria-label="Mentions summary">
        <article className="reports-summary-card">
          <div className="reports-summary-card__label-row">
            <span className="reports-summary-card__label">Weekly Volume</span>
            <Activity size={16} strokeWidth={1.75} className="reports-summary-card__icon" />
          </div>
          <span className="reports-summary-card__value">{summary.weeklyVolume}</span>
          <span className="reports-summary-card__subtext">{summary.weeklyVolumeLabel}</span>
        </article>

        <article className="reports-summary-card">
          <span className="reports-summary-card__label">Top Themes</span>
          <div className="reports-summary-card__tags">
            {summary.topThemes.map((theme) => (
              <span key={theme} className="reports-summary-card__tag">{theme}</span>
            ))}
          </div>
        </article>
      </section>

      <section className="reports-synthesis" aria-label="AI synthesis">
        <div className="reports-synthesis__accent" />
        <div className="reports-synthesis__body">
          <div className="reports-synthesis__header">
            <Sparkles size={14} strokeWidth={2} />
            <span>AI Synthesis</span>
          </div>
          <p className="reports-synthesis__text">{aiSynthesis}</p>
        </div>
      </section>

      <section className="reports-coverage" aria-label="Recent coverage">
        <div className="reports-coverage__header">
          <h2 className="reports-coverage__title">Recent Coverage</h2>
          <button
            type="button"
            className="reports-coverage__link"
            onClick={onSeeFullFeed}
          >
            See Full Feed
            <ArrowRight size={14} strokeWidth={2.25} />
          </button>
        </div>

        <div className="reports-coverage__list">
          {coverage.map((item) => (
            <CoverageCard key={item.id} item={item} onAction={onCoverageAction} />
          ))}
        </div>
      </section>
    </div>
  )
}
