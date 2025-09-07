export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export interface ChatContext {
  weather?: any
  crops?: string[]
  location?: string
}

export async function sendChatMessage(
  message: string,
  history: ChatMessage[] = [],
  context: ChatContext = {},
): Promise<ChatMessage> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      history,
      context,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to send chat message")
  }

  const data = await response.json()
  return data.message
}

export function formatTimestamp(timestamp: string): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

  if (diffInMinutes < 1) return "Just now"
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
  return date.toLocaleDateString()
}

export const suggestedQuestions = [
  "How do I improve my soil health?",
  "What's the best time to plant tomatoes?",
  "How can I manage pests naturally?",
  "When should I harvest my corn?",
  "What fertilizer should I use for vegetables?",
  "How do I prepare for drought conditions?",
  "What are signs of plant diseases?",
  "How can I increase my crop yield?",
]
