/**
 * All WebSocket message types supported by the Digital Twin chat API.
 */
export type WebSocketMessageType =
  'chat' | 'token' | 'onboarding' | 'onboarding_required' | 'onboarding_complete' | 'end' | 'error'

/**
 * Roles for messages displayed in the chat UI.
 */
export type ChatMessageRole = 'user' | 'assistant'

/**
 * A single onboarding question returned by the assistant.
 */
export interface OnboardingQuestion {
  question_key: string
  question_text: string
  display_order: number
  category: string
}

/**
 * Payload for outgoing chat messages.
 */
export interface WebSocketChatPayload {
  message: string
  session_id?: string
}

/**
 * Payload for streaming token chunks.
 */
export interface WebSocketTokenPayload {
  text: string
}

/**
 * Payload for onboarding prompts.
 */
export interface WebSocketOnboardingPayload {
  prompt_text: string
  questions: OnboardingQuestion[]
  session_id: string
  employee_id: string
}

/**
 * Payload for partial onboarding responses where some questions have already been answered.
 */
export interface WebSocketOnboardingRequiredPayload {
  prompt_text: string
  answered_keys: string[]
  missing_questions: OnboardingQuestion[]
  answer_id: string
  is_complete: boolean
}

/**
 * Payload sent when all onboarding questions have been answered.
 */
export interface WebSocketOnboardingCompletePayload {
  answer_id: string
  answers: Record<string, string | string[]>
  session_id: string
}

/**
 * Payload for the final assembled response.
 */
export interface WebSocketEndPayload {
  text: string
}

/**
 * Payload for error messages from the server.
 */
export interface WebSocketErrorPayload {
  message: string
  code?: string
}

/**
 * Generic incoming WebSocket message wrapper.
 */
export interface WebSocketMessage<TType extends WebSocketMessageType, TPayload> {
  type: TType
  payload: TPayload
}

export type IncomingWebSocketMessage =
  | WebSocketMessage<'token', WebSocketTokenPayload>
  | WebSocketMessage<'onboarding', WebSocketOnboardingPayload>
  | WebSocketMessage<'onboarding_required', WebSocketOnboardingRequiredPayload>
  | WebSocketMessage<'onboarding_complete', WebSocketOnboardingCompletePayload>
  | WebSocketMessage<'end', WebSocketEndPayload>
  | WebSocketMessage<'error', WebSocketErrorPayload>

export interface OutgoingWebSocketMessage {
  type: 'chat'
  payload: WebSocketChatPayload
}

/**
 * A message rendered in the chat UI.
 */
export interface ChatMessage {
  id: string
  role: ChatMessageRole
  content: string
  timestamp: Date
  meta?: {
    synthesisTime?: string
    engineVersion?: string
    verifiedSources?: string[]
    isOnboarding?: boolean
    onboardingQuestions?: OnboardingQuestion[]
    onboardingAnswerId?: string
    onboardingIsComplete?: boolean
  }
}
