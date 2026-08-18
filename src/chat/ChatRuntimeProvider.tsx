import type { ReactNode } from 'react'
import { AssistantRuntimeProvider, useLocalRuntime } from '@assistant-ui/react'
import { automationSuggestionAdapter } from './automationDemo'
import { ministerAgentAdapter } from './ministerAgentAdapter'

export default function ChatRuntimeProvider({ children }: { children: ReactNode }) {
  const runtime = useLocalRuntime(ministerAgentAdapter, {
    adapters: { suggestion: automationSuggestionAdapter },
  })

  return <AssistantRuntimeProvider runtime={runtime}>{children}</AssistantRuntimeProvider>
}
