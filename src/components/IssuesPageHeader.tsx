import { Calendar } from 'lucide-react'
import './IssuesPageHeader.css'

export default function IssuesPageHeader() {
  return (
    <header className="issues-page-header">
      <div className="issues-page-header__left">
        <div className="issues-page-header__avatar" aria-hidden="true">
          <span className="issues-page-header__avatar-initial">A</span>
        </div>
        <div className="issues-page-header__brand">
          <span className="issues-page-header__brand-line">Constituency</span>
          <span className="issues-page-header__brand-line">Intel</span>
        </div>
      </div>
      <button type="button" className="issues-page-header__menu" aria-label="Open menu">
        <Calendar size={22} strokeWidth={1.5} />
      </button>
    </header>
  )
}
