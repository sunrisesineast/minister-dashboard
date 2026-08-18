import { useState } from 'react'
import BottomNav, { type NavTab } from './components/BottomNav'
import ChatPage from './components/ChatPage'
import HomePage from './components/HomePage'
import InboxPage from './components/InboxPage'
import InsightsPage from './components/InsightsPage'
import IssuesPage from './components/IssuesPage'
import ReportsPage from './components/ReportsPage'
import { mockBriefing } from './data/mockBriefing'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('briefing')
  const [selectedIssueId, setSelectedIssueId] = useState<string | undefined>()

  const openIssue = (issueId: string) => {
    setSelectedIssueId(issueId)
    setActiveTab('issues')
  }

  return (
    <div className="app-shell">
      <div className="app-content">
        {activeTab === 'briefing' && (
          <HomePage
            data={mockBriefing}
            onStartBriefing={() => {
              /* briefing flow — placeholder */
            }}
          />
        )}
        {activeTab === 'inbox' && <InboxPage onReviewIntel={openIssue} />}
        {activeTab === 'chat' && <ChatPage />}
        {activeTab === 'issues' && <IssuesPage issueId={selectedIssueId} />}
        {activeTab === 'reports' && <ReportsPage />}
        {activeTab === 'insights' && <InsightsPage />}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
