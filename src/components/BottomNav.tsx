import {
  BarChart3,
  FileText,
  Inbox,
  MessageCircle,
  Newspaper,
  TrendingUp,
} from 'lucide-react'
import './BottomNav.css'

export type NavTab = 'briefing' | 'inbox' | 'chat' | 'issues' | 'reports' | 'insights'

interface BottomNavProps {
  activeTab: NavTab
  onTabChange?: (tab: NavTab) => void
}

const tabs: { id: NavTab; label: string; icon: typeof FileText }[] = [
  { id: 'briefing', label: 'Briefing', icon: FileText },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'issues', label: 'Issues', icon: BarChart3 },
  { id: 'reports', label: 'Reports', icon: Newspaper },
  { id: 'insights', label: 'Insights', icon: TrendingUp },
]

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id
        return (
          <button
            key={id}
            type="button"
            className={`bottom-nav__item${isActive ? ' bottom-nav__item--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onTabChange?.(id)}
          >
            <Icon size={20} strokeWidth={isActive ? 2.25 : 1.75} />
            <span>{label}</span>
          </button>
        )
      })}
    </nav>
  )
}
