import { useEffect, useState } from 'react'
import type { CitizenReport } from '../types/citizenReport'
import { YOUTH_EMPLOYMENT_DEMO_REPORT_ID } from '../data/youthEmploymentResponseDemo'
import IssuesPage from './IssuesPage'
import ThemeReportsPage from './ThemeReportsPage'
import YouthEmploymentResponseDemo from './YouthEmploymentResponseDemo'

interface IssueFlowProps {
  issueId?: string
  onActionClick?: (actionId: string) => void
  onRespondWithAI?: (report: CitizenReport) => void
}

export default function IssueFlow({ issueId, onActionClick, onRespondWithAI }: IssueFlowProps) {
  const [view, setView] = useState<'dossier' | 'reports' | 'ai-demo'>('dossier')
  const [demoReport, setDemoReport] = useState<CitizenReport | null>(null)

  useEffect(() => {
    setView('dossier')
    setDemoReport(null)
  }, [issueId])

  const handleRespondWithAI = (report: CitizenReport) => {
    if (report.id === YOUTH_EMPLOYMENT_DEMO_REPORT_ID) {
      setDemoReport(report)
      setView('ai-demo')
      return
    }

    onRespondWithAI?.(report)
  }

  if (view === 'ai-demo' && demoReport) {
    return (
      <YouthEmploymentResponseDemo
        report={demoReport}
        onBack={() => {
          setDemoReport(null)
          setView('reports')
        }}
      />
    )
  }

  if (view === 'reports') {
    return (
      <ThemeReportsPage
        issueId={issueId}
        onBack={() => setView('dossier')}
        onRespondWithAI={handleRespondWithAI}
      />
    )
  }

  return (
    <IssuesPage
      issueId={issueId}
      onActionClick={onActionClick}
      onBrowseReports={() => setView('reports')}
    />
  )
}
