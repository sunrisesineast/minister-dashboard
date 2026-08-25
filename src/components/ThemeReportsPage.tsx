import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Mail,
  MessageSquare,
  Monitor,
  Phone,
  Sparkles,
} from 'lucide-react'
import { getIssueDossier } from '../data/mockIssueDossier'
import { getCitizenReportsForTheme } from '../data/mockCitizenReports'
import type { CitizenReport, CitizenReportChannel, CitizenReportStatus } from '../types/citizenReport'
import './ThemeReportsPage.css'

interface ThemeReportsPageProps {
  issueId?: string
  onBack: () => void
  onRespondWithAI?: (report: CitizenReport) => void
}

interface ContactAction {
  href: string
  label: string
  icon: typeof Phone
}

const channelConfig: Record<
  CitizenReportChannel,
  { label: string; icon: typeof Mail }
> = {
  email: { label: 'EMAIL', icon: Mail },
  sms: { label: 'SMS', icon: MessageSquare },
  portal: { label: 'PORTAL', icon: Monitor },
}

const statusConfig: Record<
  CitizenReportStatus,
  { label: string; className: string }
> = {
  open: { label: 'OPEN', className: 'theme-report-card__status--open' },
  'in-progress': { label: 'IN PROGRESS', className: 'theme-report-card__status--progress' },
  resolved: { label: 'RESOLVED', className: 'theme-report-card__status--resolved' },
}

function formatPhone(phone: string): string {
  return phone.replace(/^(\+880)(\d{2})(\d{3})(\d{4})$/, '$1 $2-$3-$4')
}

function getContactActions(report: CitizenReport): ContactAction[] {
  const actions: ContactAction[] = []
  const { contact, channel } = report

  if (contact.phone) {
    if (channel === 'sms') {
      actions.push({
        href: `sms:${contact.phone}`,
        label: `Text ${formatPhone(contact.phone)}`,
        icon: MessageSquare,
      })
    } else {
      actions.push({
        href: `tel:${contact.phone}`,
        label: `Call ${formatPhone(contact.phone)}`,
        icon: Phone,
      })
    }
  }

  if (contact.email) {
    actions.push({
      href: `mailto:${contact.email}`,
      label: contact.email,
      icon: Mail,
    })
  }

  return actions
}

function ReportCard({
  report,
  onRespondWithAI,
}: {
  report: CitizenReport
  onRespondWithAI?: (report: CitizenReport) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const channel = channelConfig[report.channel]
  const status = statusConfig[report.status]
  const ChannelIcon = channel.icon
  const contactActions = getContactActions(report)

  return (
    <article className="theme-report-card">
      <div className="theme-report-card__header">
        <div className="theme-report-card__meta">
          <span className="theme-report-card__channel">
            <ChannelIcon size={13} strokeWidth={1.75} />
            {channel.label}
          </span>
          <span className="theme-report-card__time">{report.submittedAt}</span>
        </div>
        <span className={`theme-report-card__status ${status.className}`}>
          {status.label}
        </span>
      </div>

      <p className="theme-report-card__excerpt">
        {expanded ? report.body : report.excerpt}
      </p>

      <div className="theme-report-card__footer">
        <div className="theme-report-card__attribution">
          <span className="theme-report-card__citizen">{report.citizenLabel}</span>
          <span className="theme-report-card__location">{report.location}</span>
        </div>

        <div className="theme-report-card__contact">
          {contactActions.map((action) => {
            const ActionIcon = action.icon
            return (
              <a
                key={action.href}
                href={action.href}
                className="theme-report-card__contact-action"
              >
                <ActionIcon size={14} strokeWidth={2} />
                {action.label}
              </a>
            )
          })}
          <button
            type="button"
            className="theme-report-card__contact-action theme-report-card__contact-action--ai"
            onClick={() => onRespondWithAI?.(report)}
          >
            <Sparkles size={14} strokeWidth={2} />
            Respond with AI
          </button>
        </div>

        <button
          type="button"
          className="theme-report-card__toggle"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              Show less
              <ChevronUp size={16} strokeWidth={2} />
            </>
          ) : (
            <>
              Read full report
              <ChevronDown size={16} strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default function ThemeReportsPage({ issueId, onBack, onRespondWithAI }: ThemeReportsPageProps) {
  const dossier = getIssueDossier(issueId)
  const reports = useMemo(() => getCitizenReportsForTheme(dossier.id), [dossier.id])

  return (
    <div className="theme-reports-page">
      <header className="theme-reports-page__header">
        <button
          type="button"
          className="theme-reports-page__back"
          onClick={onBack}
          aria-label="Back to issue dossier"
        >
          <ArrowLeft size={18} strokeWidth={2} />
          Back to dossier
        </button>
      </header>

      <section className="theme-reports-page__intro">
        <span className="theme-reports-page__breadcrumb">CITIZEN REPORTS</span>
        <h1 className="theme-reports-page__title">{dossier.title}</h1>
        <p className="theme-reports-page__subtitle">
          {reports.length} reports from citizens in this theme, newest first.
        </p>
      </section>

      <div className="theme-reports-page__list">
        {reports.length === 0 ? (
          <p className="theme-reports-page__empty">No citizen reports for this theme yet.</p>
        ) : (
          reports.map((report) => (
            <ReportCard key={report.id} report={report} onRespondWithAI={onRespondWithAI} />
          ))
        )}
      </div>
    </div>
  )
}
