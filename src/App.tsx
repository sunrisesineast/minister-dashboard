import { useState } from 'react'
import BottomNav, { type NavTab } from './components/BottomNav'
import BriefingSession from './components/BriefingSession'
import ChatPage from './components/ChatPage'
import HomePage from './components/HomePage'
import InboxPage from './components/InboxPage'
import InsightsPage from './components/InsightsPage'
import IssueFlow from './components/IssueFlow'
import ReportsPage from './components/ReportsPage'
import { buildBriefingAgentPrompt } from './chat/briefingPrompt'
import { buildCitizenResponsePrompt } from './chat/citizenResponsePrompt'
import { createBriefingSession } from './data/briefingSession'
import { mockBriefing } from './data/mockBriefing'
import type { BriefingAction, BriefingItem, BriefingSession as BriefingSessionState } from './types/briefing'
import type { CitizenReport } from './types/citizenReport'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('briefing')
  const [selectedIssueId, setSelectedIssueId] = useState<string | undefined>()
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string | undefined>()
  const [briefingSession, setBriefingSession] = useState<BriefingSessionState | null>(null)
  const [briefingOpen, setBriefingOpen] = useState(false)

  const openIssue = (issueId: string) => {
    setSelectedIssueId(issueId)
    setActiveTab('issues')
  }

  const respondWithAI = (report: CitizenReport) => {
    setChatInitialPrompt(buildCitizenResponsePrompt(report))
    setActiveTab('chat')
  }

  const startOrResumeBriefing = () => {
    if (!briefingSession || briefingSession.completedAt) {
      setBriefingSession(createBriefingSession(mockBriefing.items))
    }
    setBriefingOpen(true)
  }

  const handleBriefingAction = (action: BriefingAction, item: BriefingItem) => {
    switch (action.kind) {
      case 'openIssue':
        if (action.issueId) openIssue(action.issueId)
        break
      case 'openInbox':
        setActiveTab('inbox')
        break
      case 'askAgent':
        setChatInitialPrompt(action.prompt ?? buildBriefingAgentPrompt(item))
        setActiveTab('chat')
        break
      case 'openReports':
        setActiveTab('reports')
        break
      case 'openInsights':
        setActiveTab('insights')
        break
    }
  }

  return (
    <div className="app-shell">
      <div className="app-content">
        {activeTab === 'briefing' &&
          (briefingOpen && briefingSession ? (
            <BriefingSession
              items={mockBriefing.items}
              session={briefingSession}
              onSessionChange={setBriefingSession}
              onAction={handleBriefingAction}
              onExit={() => setBriefingOpen(false)}
            />
          ) : (
            <HomePage
              data={mockBriefing}
              session={briefingSession}
              onStartBriefing={startOrResumeBriefing}
            />
          ))}
        {activeTab === 'inbox' && (
          <InboxPage onReviewIntel={openIssue} onThemeClick={openIssue} />
        )}
        {activeTab === 'chat' && (
          <ChatPage
            initialPrompt={chatInitialPrompt}
            onPromptConsumed={() => setChatInitialPrompt(undefined)}
          />
        )}
        {activeTab === 'issues' && (
          <IssueFlow issueId={selectedIssueId} onRespondWithAI={respondWithAI} />
        )}
        {activeTab === 'reports' && <ReportsPage />}
        {activeTab === 'insights' && <InsightsPage />}
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
