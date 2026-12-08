import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { WebSocketService } from '@/services/websocket/websocket.service'
import type {
  ChatMessage,
  OnboardingQuestion,
  WebSocketOnboardingCompletePayload,
  WebSocketOnboardingPayload,
  WebSocketOnboardingRequiredPayload,
} from '@/features/ai-assistant/types/chat-message.types'

type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'disconnected' | 'error'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export const useChatStore = defineStore('chat', () => {
  const messages = ref<ChatMessage[]>([])
  const status = ref<ConnectionStatus>('idle')
  const isStreaming = ref(false)
  const currentOnboardingQuestions = ref<OnboardingQuestion[]>([])
  const sessionId = ref<string | null>(null)
  const employeeId = ref<string | null>(null)
  const errorMessage = ref('')

  const hasMessages = computed(() => messages.value.length > 0)
  const isConnected = computed(() => status.value === 'connected')

  let service: WebSocketService | null = null

  function connect(url: string): void {
    if (service?.isConnected()) return

    status.value = 'connecting'
    errorMessage.value = ''

    service = new WebSocketService({
      url,
      onOpen: () => {
        status.value = 'connected'
        errorMessage.value = ''
      },
      onClose: () => {
        status.value = 'disconnected'
      },
      onError: () => {
        status.value = 'error'
        errorMessage.value = 'Connection error. Retrying...'
      },
      onToken: (payload) => {
        appendTokenToAssistantMessage(payload.text)
      },
      onOnboarding: (payload) => {
        handleOnboarding(payload)
      },
      onOnboardingRequired: (payload) => {
        handleOnboardingRequired(payload)
      },
      onOnboardingComplete: (payload) => {
        handleOnboardingComplete(payload)
      },
      onEnd: (payload) => {
        finalizeAssistantMessage(payload.text)
      },
      onServerError: (payload) => {
        errorMessage.value = payload.message
        isStreaming.value = false
      },
    })

    service.connect()
  }

  function disconnect(): void {
    service?.disconnect()
    service = null
    status.value = 'idle'
  }

  function sendMessage(text: string): void {
    if (!service?.isConnected()) {
      errorMessage.value = 'Not connected to the assistant. Please wait or refresh.'
      return
    }

    addUserMessage(text)
    isStreaming.value = true
    currentOnboardingQuestions.value = []
    service.send(text, sessionId.value ?? undefined)
  }

  function submitOnboardingAnswers(answers: Record<string, string>): void {
    const questions = currentOnboardingQuestions.value
    const answerId = messages.value[messages.value.length - 1]?.meta?.onboardingAnswerId

    const formattedAnswers = questions
      .map((q) => `${q.question_text}: ${answers[q.question_key] ?? 'N/A'}`)
      .join('\n')

    if (!formattedAnswers) return

    const messageBody = answerId ? `Answer ID: ${answerId}\n${formattedAnswers}` : formattedAnswers

    const displayText = questions
      .map((q) => `${q.question_text}: ${answers[q.question_key] ?? 'N/A'}`)
      .join('\n')

    addUserMessage(displayText)
    isStreaming.value = true
    currentOnboardingQuestions.value = []
    service?.send(`Here are my onboarding answers:\n${messageBody}`, sessionId.value ?? undefined)
  }

  function addUserMessage(text: string): void {
    messages.value.push({
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    })
  }

  function appendTokenToAssistantMessage(text: string): void {
    const lastMessage = messages.value[messages.value.length - 1]

    if (lastMessage && lastMessage.role === 'assistant' && isStreaming.value) {
      lastMessage.content += text
      return
    }

    messages.value.push({
      id: generateId(),
      role: 'assistant',
      content: text,
      timestamp: new Date(),
      meta: {
        synthesisTime: '1.2s',
        engineVersion: 'Engine v4.5 Enterprise',
      },
    })
  }

  function handleOnboarding(payload: WebSocketOnboardingPayload): void {
    sessionId.value = payload.session_id
    employeeId.value = payload.employee_id
    currentOnboardingQuestions.value = payload.questions

    messages.value.push({
      id: generateId(),
      role: 'assistant',
      content: payload.prompt_text.trim(),
      timestamp: new Date(),
      meta: {
        isOnboarding: true,
        onboardingQuestions: payload.questions,
      },
    })

    isStreaming.value = false
  }

  function handleOnboardingRequired(payload: WebSocketOnboardingRequiredPayload): void {
    currentOnboardingQuestions.value = payload.missing_questions

    messages.value.push({
      id: generateId(),
      role: 'assistant',
      content: payload.prompt_text.trim(),
      timestamp: new Date(),
      meta: {
        isOnboarding: true,
        onboardingQuestions: payload.missing_questions,
        onboardingAnswerId: payload.answer_id,
        onboardingIsComplete: payload.is_complete,
      },
    })

    isStreaming.value = false
  }

  function handleOnboardingComplete(payload: WebSocketOnboardingCompletePayload): void {
    sessionId.value = payload.session_id
    currentOnboardingQuestions.value = []
    isStreaming.value = false
  }

  function finalizeAssistantMessage(finalText: string): void {
    const lastMessage = messages.value[messages.value.length - 1]

    if (lastMessage && lastMessage.role === 'assistant' && !lastMessage.meta?.isOnboarding) {
      lastMessage.content = finalText
    }

    isStreaming.value = false
  }

  return {
    messages,
    status,
    isStreaming,
    currentOnboardingQuestions,
    sessionId,
    employeeId,
    errorMessage,
    hasMessages,
    isConnected,
    connect,
    disconnect,
    sendMessage,
    submitOnboardingAnswers,
  }
})
