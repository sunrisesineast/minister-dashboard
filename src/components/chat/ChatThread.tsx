import { ArrowUp, Bot, MessageSquarePlus, Sparkles, User, Zap } from 'lucide-react'
import {
  ComposerPrimitive,
  MessagePartPrimitive,
  MessagePrimitive,
  ThreadPrimitive,
  useAui,
  useAuiState,
} from '@assistant-ui/react'
import {
  CREATE_AUTOMATION_PROMPT,
  CREATE_AUTOMATION_SUBTITLE,
  CREATE_AUTOMATION_TITLE,
  DRAFT_FOLLOWUPS,
  getAutomationView,
} from '../../chat/automationDemo'
import AutomationCard from './AutomationCard'
import ChatPromptLauncher from './ChatPromptLauncher'
import './ChatThread.css'

const SUGGESTIONS = [
  'What is urgent in Sector 7 drainage?',
  'Summarize today\'s briefing highlights',
  'How is citizen sentiment on flooding?',
]

function ChatMessage() {
  return (
    <MessagePrimitive.Root className="chat-message">
      <MessagePrimitive.If user>
        <div className="chat-message__avatar chat-message__avatar--user" aria-hidden="true">
          <User size={16} strokeWidth={2} />
        </div>
      </MessagePrimitive.If>
      <MessagePrimitive.If assistant>
        <div className="chat-message__avatar chat-message__avatar--agent" aria-hidden="true">
          <Bot size={16} strokeWidth={2} />
        </div>
      </MessagePrimitive.If>

      <div className="chat-message__body">
        <MessagePrimitive.If user>
          <span className="chat-message__label">You</span>
        </MessagePrimitive.If>
        <MessagePrimitive.If assistant>
          <span className="chat-message__label">Constituency Agent</span>
        </MessagePrimitive.If>

        <div className="chat-message__content">
          <MessagePrimitive.Parts
            components={{
              Text: () => (
                <>
                  <MessagePartPrimitive.Text className="chat-message__text" />
                  <MessagePartPrimitive.InProgress>
                    <span className="chat-message__typing" aria-label="Agent is responding">
                      <span />
                      <span />
                      <span />
                    </span>
                  </MessagePartPrimitive.InProgress>
                </>
              ),
            }}
          />
        </div>
      </div>
    </MessagePrimitive.Root>
  )
}

function NewChatButton() {
  const aui = useAui()
  const isRunning = useAuiState((s) => s.thread.isRunning)

  return (
    <button
      type="button"
      className="chat-thread__new-chat"
      disabled={isRunning}
      onClick={() => aui.thread().reset()}
    >
      <MessageSquarePlus size={16} strokeWidth={2} />
      New chat
    </button>
  )
}

function AutomationPanel() {
  const isRunning = useAuiState((s) => s.thread.isRunning)
  const messages = useAuiState((s) => s.thread.messages)
  const adapterSuggestions = useAuiState((s) => s.thread.suggestions)
  const view = getAutomationView(messages)

  if (!view) return null

  const followUps =
    view.status === 'draft' && !isRunning
      ? adapterSuggestions.length > 0
        ? adapterSuggestions.map((suggestion) => suggestion.prompt)
        : [...DRAFT_FOLLOWUPS]
      : []

  return (
    <div className="chat-thread__automation">
      <AutomationCard view={view} />
      {followUps.length > 0 && (
        <div className="chat-thread__followups">
          {followUps.map((prompt) => (
            <ThreadPrimitive.Suggestion
              key={prompt}
              prompt={prompt}
              autoSend
              className="chat-thread__followup"
            >
              {prompt}
            </ThreadPrimitive.Suggestion>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ChatThread({
  initialPrompt,
  onPromptConsumed,
}: {
  initialPrompt?: string
  onPromptConsumed?: () => void
}) {
  return (
    <ThreadPrimitive.Root className="chat-thread">
      <ChatPromptLauncher prompt={initialPrompt} onConsumed={onPromptConsumed} />
      <ThreadPrimitive.If empty={false}>
        <div className="chat-thread__toolbar">
          <NewChatButton />
        </div>
      </ThreadPrimitive.If>

      <ThreadPrimitive.Viewport className="chat-thread__viewport">
        <ThreadPrimitive.Empty>
          <div className="chat-thread__empty">
            <div className="chat-thread__empty-icon" aria-hidden="true">
              <Sparkles size={22} strokeWidth={1.75} />
            </div>
            <h2 className="chat-thread__empty-title">Constituency Intelligence Agent</h2>
            <p className="chat-thread__empty-text">
              Ask about urgent issues, or create an outreach automation from an inbox theme.
            </p>

            <div className="chat-thread__suggestion-box">
              <p className="chat-thread__suggestion-box-label">Suggested automation</p>
              <ThreadPrimitive.Suggestion
                prompt={CREATE_AUTOMATION_PROMPT}
                autoSend
                className="chat-thread__suggestion chat-thread__suggestion--featured"
              >
                <span className="chat-thread__suggestion-icon" aria-hidden="true">
                  <Zap size={16} strokeWidth={2} />
                </span>
                <span className="chat-thread__suggestion-copy">
                  <span className="chat-thread__suggestion-title">{CREATE_AUTOMATION_TITLE}</span>
                  <span className="chat-thread__suggestion-subtitle">{CREATE_AUTOMATION_SUBTITLE}</span>
                </span>
              </ThreadPrimitive.Suggestion>
            </div>

            <div className="chat-thread__suggestions">
              {SUGGESTIONS.map((prompt) => (
                <ThreadPrimitive.Suggestion
                  key={prompt}
                  prompt={prompt}
                  autoSend
                  className="chat-thread__suggestion"
                >
                  {prompt}
                </ThreadPrimitive.Suggestion>
              ))}
            </div>
          </div>
        </ThreadPrimitive.Empty>

        <ThreadPrimitive.Messages components={{ Message: ChatMessage }} />
        <AutomationPanel />
      </ThreadPrimitive.Viewport>

      <ThreadPrimitive.ViewportFooter className="chat-thread__footer">
        <ComposerPrimitive.Root className="chat-composer">
          <ComposerPrimitive.Input
            className="chat-composer__input"
            placeholder="Ask about issues, inbox, or outreach automations…"
            minRows={1}
            maxRows={5}
            autoFocus
          />
          <ComposerPrimitive.Send className="chat-composer__send" aria-label="Send message">
            <ArrowUp size={18} strokeWidth={2.25} />
          </ComposerPrimitive.Send>
          <ComposerPrimitive.Cancel className="chat-composer__cancel" aria-label="Cancel response">
            Stop
          </ComposerPrimitive.Cancel>
        </ComposerPrimitive.Root>
      </ThreadPrimitive.ViewportFooter>
    </ThreadPrimitive.Root>
  )
}
