import type {
  IncomingWebSocketMessage,
  OutgoingWebSocketMessage,
  WebSocketErrorPayload,
  WebSocketOnboardingCompletePayload,
  WebSocketOnboardingPayload,
  WebSocketOnboardingRequiredPayload,
  WebSocketTokenPayload,
} from '@/features/ai-assistant/types/chat-message.types'

export interface WebSocketServiceOptions {
  url: string
  onOpen?: () => void
  onClose?: (event: CloseEvent) => void
  onError?: (error: Event) => void
  onToken?: (payload: WebSocketTokenPayload) => void
  onOnboarding?: (payload: WebSocketOnboardingPayload) => void
  onOnboardingRequired?: (payload: WebSocketOnboardingRequiredPayload) => void
  onOnboardingComplete?: (payload: WebSocketOnboardingCompletePayload) => void
  onEnd?: (payload: { text: string }) => void
  onServerError?: (payload: WebSocketErrorPayload) => void
}

const MAX_RECONNECT_ATTEMPTS = 5
const INITIAL_RECONNECT_DELAY_MS = 1000

export class WebSocketService {
  private ws: WebSocket | null = null
  private options: WebSocketServiceOptions
  private reconnectAttempts = 0
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private intentionallyClosed = false

  constructor(options: WebSocketServiceOptions) {
    this.options = options
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN || this.ws?.readyState === WebSocket.CONNECTING) {
      return
    }

    this.intentionallyClosed = false
    this.ws = new WebSocket(this.options.url)

    this.ws.onopen = () => {
      this.reconnectAttempts = 0
      this.options.onOpen?.()
    }

    this.ws.onmessage = (event: MessageEvent<string>) => {
      this.handleMessage(event.data)
    }

    this.ws.onerror = (error: Event) => {
      this.options.onError?.(error)
    }

    this.ws.onclose = (event: CloseEvent) => {
      this.options.onClose?.(event)
      this.attemptReconnect()
    }
  }

  disconnect(): void {
    this.intentionallyClosed = true
    this.clearReconnectTimer()
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  send(message: string, sessionId?: string): void {
    if (!this.isConnected()) {
      throw new Error('WebSocket is not connected')
    }

    const payload: OutgoingWebSocketMessage = {
      type: 'chat',
      payload: { message, session_id: sessionId },
    }

    this.ws?.send(JSON.stringify(payload))
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }

  private handleMessage(rawData: string): void {
    try {
      const parsed = JSON.parse(rawData) as IncomingWebSocketMessage

      switch (parsed.type) {
        case 'token':
          this.options.onToken?.(parsed.payload)
          break
        case 'onboarding':
          this.options.onOnboarding?.(parsed.payload)
          break
        case 'onboarding_required':
          this.options.onOnboardingRequired?.(parsed.payload)
          break
        case 'onboarding_complete':
          this.options.onOnboardingComplete?.(parsed.payload)
          break
        case 'end':
          this.options.onEnd?.(parsed.payload)
          break
        case 'error':
          this.options.onServerError?.(parsed.payload)
          break
        default:
          // eslint-disable-next-line no-console
          console.warn('Unknown WebSocket message type:', parsed)
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to parse WebSocket message:', rawData, error)
    }
  }

  private attemptReconnect(): void {
    if (this.intentionallyClosed || this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      return
    }

    this.reconnectAttempts += 1
    const delay = INITIAL_RECONNECT_DELAY_MS * 2 ** (this.reconnectAttempts - 1)

    this.clearReconnectTimer()
    this.reconnectTimer = setTimeout(
      () => {
        this.connect()
      },
      Math.min(delay, 30000),
    )
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }
  }
}
