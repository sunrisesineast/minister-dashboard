import { Calendar } from 'lucide-react'
import './ReportsPageHeader.css'

export default function ReportsPageHeader() {
  return (
    <header className="reports-header">
      <div className="reports-header__brand">
        <span className="reports-header__brand-line">Constituency</span>
        <span className="reports-header__brand-line">Intel</span>
      </div>
      <div className="reports-header__actions">
        <button type="button" className="reports-header__calendar" aria-label="Select date">
          <Calendar size={22} strokeWidth={1.5} />
        </button>
        <div className="reports-header__avatar" aria-hidden="true">
          <span className="reports-header__avatar-initial">A</span>
        </div>
      </div>
    </header>
  )
}
