import { CheckCircle2, Smartphone, Workflow } from 'lucide-react'
import { SMS_BN, SMS_EN, type AutomationView } from '../../chat/automationDemo'

export default function AutomationCard({ view }: { view: AutomationView }) {
  const isActive = view.status === 'active'
  const sms = view.language === 'bn' ? SMS_BN : SMS_EN
  const audience =
    view.audience === 'week'
      ? '7 reporters from this week + new reports this week'
      : '10 current reporters + every new Youth employment report'

  return (
    <article className={`automation-card${isActive ? ' automation-card--active' : ''}`}>
      <header className="automation-card__header">
        <span className="automation-card__eyebrow">
          <Workflow size={12} strokeWidth={2.25} />
          SMS automation
        </span>
        <span className={`automation-card__badge${isActive ? ' automation-card__badge--active' : ''}`}>
          {isActive ? (
            <>
              <CheckCircle2 size={12} strokeWidth={2.5} />
              Active
            </>
          ) : (
            'Draft'
          )}
        </span>
      </header>

      <h3 className="automation-card__title">RAISE job-pathway SMS</h3>
      <p className="automation-card__programme">
        Youth employment inquiries → RAISE skills, apprenticeships, and Job Fair 2026
      </p>

      <dl className="automation-card__meta">
        <div>
          <dt>When</dt>
          <dd>New citizen report tagged Youth employment</dd>
        </div>
        <div>
          <dt>Send to</dt>
          <dd>{audience}</dd>
        </div>
        <div>
          <dt>Channel</dt>
          <dd>SMS · reply keyword JOB</dd>
        </div>
      </dl>

      <div className="automation-card__sms">
        <span className="automation-card__sms-label">
          <Smartphone size={12} strokeWidth={2.25} />
          {view.language === 'bn' ? 'Bangla SMS' : 'Draft SMS'}
        </span>
        <p>{sms}</p>
      </div>
    </article>
  )
}
