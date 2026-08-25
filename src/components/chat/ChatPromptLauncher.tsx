import { useEffect, useRef } from 'react'
import { useAui } from '@assistant-ui/react'

interface ChatPromptLauncherProps {
  prompt?: string
  onConsumed?: () => void
}

export default function ChatPromptLauncher({ prompt, onConsumed }: ChatPromptLauncherProps) {
  const aui = useAui()
  const launchedPromptRef = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (!prompt || launchedPromptRef.current === prompt) return

    launchedPromptRef.current = prompt
    aui.thread().append(prompt)
    onConsumed?.()
  }, [prompt, aui, onConsumed])

  return null
}
