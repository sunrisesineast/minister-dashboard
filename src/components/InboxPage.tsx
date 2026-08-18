import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Minus,
  Search,
  TrendingDown,
  TrendingUp,
  Users,
  Mail,
} from 'lucide-react'
import type { InboxFilter, InboxTheme, InboxTrend } from '../types/inbox'
import { inboxFilters, mockInboxThemes } from '../data/mockInbox'
import AppHeader from './AppHeader'
import './InboxPage.css'

interface InboxPageProps {
  themes?: InboxTheme[]
  onReviewIntel?: (themeId: string) => void
  onThemeClick?: (themeId: string) => void
}

function TrendBadge({ trend }: { trend: InboxTrend }) {
  const config = {
    surging: { label: 'SURGING', icon: TrendingUp, className: 'inbox-trend--surging' },
    stable: { label: 'STABLE', icon: Minus, className: 'inbox-trend--stable' },
    declining: { label: 'DECLINING', icon: TrendingDown, className: 'inbox-trend--declining' },
  }[trend]

  const Icon = config.icon

  return (
    <span className={`inbox-trend ${config.className}`}>
      {config.label}
      <Icon size={14} strokeWidth={2.25} />
    </span>
  )
}

function InboxThemeCard({
  theme,
  onReviewIntel,
  onThemeClick,
}: {
  theme: InboxTheme
  onReviewIntel?: (id: string) => void
  onThemeClick?: (id: string) => void
}) {
  const isFeatured = theme.featured
  const isHighPriority = theme.category === 'high-priority'

  const handleCardClick = () => {
    if (!isFeatured) onThemeClick?.(theme.id)
  }

  return (
    <article
      className={`inbox-card${isFeatured ? ' inbox-card--featured' : ''}`}
      onClick={handleCardClick}
      role={isFeatured ? undefined : 'button'}
      tabIndex={isFeatured ? undefined : 0}
      onKeyDown={(e) => {
        if (!isFeatured && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onThemeClick?.(theme.id)
        }
      }}
    >
      <div className="inbox-card__header">
        <span
          className={`inbox-card__category${
            isHighPriority ? ' inbox-card__category--urgent' : ''
          }`}
        >
          {theme.categoryLabel}
        </span>
        {theme.trend && <TrendBadge trend={theme.trend} />}
      </div>

      <h2 className="inbox-card__title">{theme.title}</h2>
      <p className="inbox-card__summary">{theme.summary}</p>

      {isFeatured ? (
        <div className="inbox-card__featured-footer">
          <div className="inbox-card__stats">
            <div className="inbox-card__stat">
              <span className="inbox-card__stat-value">{theme.messages}</span>
              <span className="inbox-card__stat-label">MESSAGES</span>
            </div>
            <div className="inbox-card__stat">
              <span className="inbox-card__stat-value">{theme.citizens}</span>
              <span className="inbox-card__stat-label">UNIQUE CITIZENS</span>
            </div>
          </div>
          <button
            type="button"
            className="inbox-card__cta"
            onClick={(e) => {
              e.stopPropagation()
              onReviewIntel?.(theme.id)
            }}
          >
            Review Intel
          </button>
        </div>
      ) : (
        <div className="inbox-card__footer">
          <div className="inbox-card__meta">
            <span className="inbox-card__meta-item">
              <Mail size={14} strokeWidth={1.75} />
              {theme.messages}
            </span>
            <span className="inbox-card__meta-item">
              <Users size={14} strokeWidth={1.75} />
              {theme.citizens}
            </span>
          </div>
          {theme.updatedAt ? (
            <span className="inbox-card__timestamp">{theme.updatedAt}</span>
          ) : (
            <ArrowRight size={18} strokeWidth={2} className="inbox-card__arrow" />
          )}
        </div>
      )}
    </article>
  )
}

export default function InboxPage({
  themes = mockInboxThemes,
  onReviewIntel,
  onThemeClick,
}: InboxPageProps) {
  const [activeFilter, setActiveFilter] = useState<InboxFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredThemes = useMemo(() => {
    let result = themes

    if (activeFilter === 'urgent') {
      result = result.filter((t) => t.urgent)
    } else if (activeFilter === 'unread') {
      result = result.filter((t) => t.unread)
    } else if (activeFilter === 'resolved') {
      result = result.filter((t) => t.resolved)
    }

    const query = searchQuery.trim().toLowerCase()
    if (query) {
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.summary.toLowerCase().includes(query) ||
          t.categoryLabel.toLowerCase().includes(query),
      )
    }

    return result
  }, [themes, activeFilter, searchQuery])

  return (
    <div className="inbox-page">
      <AppHeader />

      <section className="inbox-hero">
        <h1 className="inbox-hero__title">Inbox Intelligence</h1>
        <p className="inbox-hero__subtitle">
          AI-curated citizen communications and emerging themes.
        </p>
      </section>

      <div className="inbox-search">
        <Search size={18} strokeWidth={1.75} className="inbox-search__icon" />
        <input
          type="search"
          className="inbox-search__input"
          placeholder="Search themes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search themes"
        />
      </div>

      <div className="inbox-filters" role="tablist" aria-label="Filter themes">
        {inboxFilters.map((filter) => {
          const isActive = activeFilter === filter.id
          const label = filter.count != null
            ? `${filter.label} (${filter.count})`
            : filter.label

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`inbox-filter${isActive ? ' inbox-filter--active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div className="inbox-list">
        {filteredThemes.length === 0 ? (
          <p className="inbox-empty">No themes match your filters.</p>
        ) : (
          filteredThemes.map((theme) => (
            <InboxThemeCard
              key={theme.id}
              theme={theme}
              onReviewIntel={onReviewIntel}
              onThemeClick={onThemeClick}
            />
          ))
        )}
      </div>
    </div>
  )
}
