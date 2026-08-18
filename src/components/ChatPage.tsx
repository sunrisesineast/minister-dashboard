import AppHeader from './AppHeader'
import ChatRuntimeProvider from '../chat/ChatRuntimeProvider'
import ChatThread from './chat/ChatThread'
import './ChatPage.css'

export default function ChatPage() {
  return (
    <ChatRuntimeProvider>
      <div className="chat-page">
        <AppHeader />

        <section className="chat-page__hero">
          <h1 className="chat-page__title">Intelligence Chat</h1>
          <p className="chat-page__subtitle">
            AI agent for constituency issues, briefing prep, and citizen outreach automations.
          </p>
        </section>

        <ChatThread />
      </div>
    </ChatRuntimeProvider>
  )
}
