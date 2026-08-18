import { Menu } from 'lucide-react'
import './AppHeader.css'

interface AppHeaderProps {
  onMenuClick?: () => void
}

export default function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <header className="app-header">
      <button
        type="button"
        className="app-header__menu"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <Menu size={22} strokeWidth={1.75} />
      </button>
      <div className="app-header__brand">
        <span className="app-header__brand-line">Constituency</span>
        <span className="app-header__brand-line">Intel</span>
      </div>
      <div className="app-header__avatar" aria-hidden="true">
        <span className="app-header__avatar-initial">A</span>
      </div>
    </header>
  )
}
