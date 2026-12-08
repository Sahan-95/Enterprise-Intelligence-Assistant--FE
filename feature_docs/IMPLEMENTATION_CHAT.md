# AI Assistant WebSocket Chat Implementation

This document captures the implementation of the WebSocket-backed AI assistant chat screen for the Digital Twin Vue 3 application.

## Project Context

- **Framework:** Vue 3 (Composition API + `<script setup>`) with TypeScript
- **Build Tool:** Vite 8
- **State Management:** Pinia 4
- **Routing:** Vue Router 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Vue (`@lucide/vue`)
- **Real-time Communication:** Native WebSocket API

## Implementation Goals

1. Connect to a WebSocket backend at `ws://localhost:8000/ws/chat` in development.
2. Send user messages in the required JSON format.
3. Receive and render streaming `token`, `onboarding`, and `end` message types.
4. Display the chat UI similar to the uploaded reference image.
5. Handle onboarding questions as a structured form when received.
6. Maintain production-level architecture and clean code.
7. Support environment-based configuration for dev/prod WebSocket URLs.

---

## Todo Items

- [x] Explore existing AI assistant feature structure
- [x] Create environment files and WebSocket config
- [x] Implement WebSocket service with message types
- [x] Implement chat store with streaming state
- [x] Build chat message UI components
- [x] Build onboarding question UI components
- [x] Update AI assistant view to chat layout
- [x] Implement responsive chat design
- [x] Create implementation markdown with todos
- [x] Validate build and formatting

---

## Step 1: Environment Configuration

Created environment files:

- `.env.development` — `VITE_WS_URL=ws://localhost:8000/ws/chat`
- `.env.production` — `VITE_WS_URL=wss://api.digitaltwin.example.com/ws/chat`
- `.env.example` — documented template for new developers

Accessed in code via `import.meta.env.VITE_WS_URL`.

## Step 2: WebSocket Service

Created `src/services/websocket/websocket.service.ts`:

- Wraps the native `WebSocket` API.
- Manages connection lifecycle: `connect`, `disconnect`, `send`.
- Parses incoming JSON messages and routes them by type.
- Emits typed events via callbacks: `onToken`, `onOnboarding`, `onEnd`, `onError`, `onOpen`, `onClose`.
- Includes reconnection logic with exponential backoff.
- Validates message shape with runtime type guards.

## Step 3: Message Types

Created `src/features/ai-assistant/types/chat-message.types.ts`:

- `ChatMessage` — user or assistant message in the UI.
- `ChatMessageRole` — `'user' | 'assistant'`.
- `WebSocketMessageType` — `'chat' | 'token' | 'onboarding' | 'end' | 'onboarding_required'`.
- `WebSocketChatPayload` — outgoing message payload.
- `WebSocketTokenPayload` — streaming token chunk.
- `WebSocketOnboardingPayload` — onboarding prompt and questions.
- `WebSocketEndPayload` — final assembled response text.
- `WebSocketOnboardingRequiredPayload` — onboarding reminder message and answered/missing questions.
- `OnboardingQuestion` — individual onboarding question.

## Step 4: Chat Store

Created `src/stores/chat.store.ts`:

- Holds the message history as reactive state.
- Tracks connection status, streaming state, and onboarding state.
- Sends user messages via the WebSocket service.
- Appends token chunks to the current assistant message.
- Replaces the streaming message with onboarding questions when received.
- Persists onboarding answers locally until submission.

## Step 5: Chat UI Components

### `ChatContainer.vue`

- Scrollable message list.
- Auto-scrolls to the bottom as new tokens arrive.
- Groups messages by role and timestamp.

### `ChatMessage.vue`

- Renders user and assistant messages.
- User messages: right-aligned with avatar.
- Assistant messages: left-aligned with Digital Twin branding, synthesis metadata, and structured content cards.
- Supports markdown-like rendering for plain text.

### `AssistantResponseCard.vue`

- Renders structured comparison cards (e.g., SOC 2 vs ISO 27001).
- Supports bullet lists, headers, and verified sources.

### `ActionItemsCard.vue`

- Renders checklist-style action items.
- Supports checked/unchecked states.

### `OnboardingPanel.vue`

- Renders onboarding questions as a form.
- Validates required fields.
- Submits answers back into the chat as a user message.

### `ChatInput.vue`

- Replaces the landing-page input.
- Fixed at the bottom of the chat view.
- Shows connection status and active knowledge context.

## Step 6: View Updates

### `AiAssistantView.vue`

- Now conditionally renders the landing hero or the active chat.
- When the user sends the first message, switches to the chat layout.
- Keeps the enterprise header and uses the chat input/footer.

### `HomeView.vue`

- Initializes the WebSocket connection on mount.
- Provides the chat store to child components.

## Step 7: Responsive Design

- Chat container fills available viewport height.
- Message bubbles adapt width on mobile vs desktop.
- Input bar stays fixed at the bottom.
- Structured cards stack vertically on small screens.

## Step 8: Validation

Run the following commands:

```bash
npm install
npm run format
npm run type-check
npm run build
npm run preview
```

For Docker:

```bash
docker compose up --build
```

---

## Future Enhancements

- Add file upload support via WebSocket binary messages.
- Implement conversation history persistence.
- Add typing indicators and error retry UI.
- Support multiple concurrent assistant responses.

## Handling Partial Onboarding Responses (`onboarding_required`)

### Problem

When a user answers onboarding questions outside the form (e.g., by typing answers directly into the chat input), the backend may respond with:

- `onboarding_required` — some questions were answered, but others are still missing.
- `end` — a plain-text reminder that the user must finish onboarding.

The UI must:

1. Recognize the `onboarding_required` message type.
2. Show only the missing questions in the onboarding form.
3. Include the `answer_id` from the backend when submitting the remaining answers so the backend can merge them with previously provided answers.
4. Avoid showing duplicate onboarding prompts or stale question lists.

### Solution

#### 1. Extend WebSocket Types

Added `onboarding_required` to `WebSocketMessageType` and created `WebSocketOnboardingRequiredPayload` in `src/features/ai-assistant/types/chat-message.types.ts`.

The payload includes:

- `prompt_text` — the assistant's reminder message.
- `answered_keys` — keys already answered by the user.
- `missing_questions` — questions still needing answers.
- `answer_id` — identifier used to correlate partial answers on the backend.
- `is_complete` — whether onboarding is fully complete.

#### 2. Route the New Message Type

Updated `src/services/websocket/websocket.service.ts`:

- Added `onOnboardingRequired` callback to `WebSocketServiceOptions`.
- Added a `case 'onboarding_required'` branch in `handleMessage`.

#### 3. Update Chat Store

Updated `src/stores/chat.store.ts`:

- Imported `WebSocketOnboardingRequiredPayload`.
- Registered `onOnboardingRequired` in the `WebSocketService` constructor options.
- Added `handleOnboardingRequired` function:
  - Sets `currentOnboardingQuestions` to `missing_questions` only.
  - Stores the onboarding message with `onboardingAnswerId` and `onboardingIsComplete` in meta.
  - Trims leading whitespace from `prompt_text`.
- Updated `submitOnboardingAnswers`:
  - Reads `answer_id` from the last onboarding message meta.
  - Prepends `Answer ID: <id>` to the submitted answer text so the backend can merge partial responses.
  - Clears `currentOnboardingQuestions` after submission.

#### 4. UI Behavior

`ChatContainer.vue` already renders `OnboardingPanel` whenever the last assistant message is flagged as onboarding and `currentOnboardingQuestions` is non-empty. Because `handleOnboardingRequired` sets only the missing questions, the form automatically shows the remaining questions.

`OnboardingPanel.vue` groups and validates only the questions it receives, so no changes were needed there beyond the existing left-alignment fix.

### Todo Items

- [x] Add `onboarding_required` to `WebSocketMessageType`
- [x] Create `WebSocketOnboardingRequiredPayload` type
- [x] Add `onOnboardingRequired` callback to `WebSocketServiceOptions`
- [x] Route `onboarding_required` messages in `WebSocketService`
- [x] Implement `handleOnboardingRequired` in chat store
- [x] Preserve `answer_id` and include it in submitted answers
- [x] Trim leading whitespace from onboarding prompt text
- [x] Validate type-check, build, and formatting
- [x] Update implementation markdown with todo items

### Validation

Run the same validation commands:

```bash
npm run format
npm run type-check
npm run build
npm run preview
```

For Docker:

```bash
docker compose up --build
```

---

## Future Enhancements

- Add file upload support via WebSocket binary messages.
- Implement conversation history persistence.
- Add typing indicators and error retry UI.
- Support multiple concurrent assistant responses.
