# Session-Aware WebSocket Chat Implementation

This document captures the implementation of session management for the WebSocket-backed AI assistant chat screen in the Digital Twin Vue 3 application.

## Project Context

- **Framework:** Vue 3 (Composition API + `<script setup>`) with TypeScript
- **Build Tool:** Vite 8
- **State Management:** Pinia 4
- **Routing:** Vue Router 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Vue (`@lucide/vue`)
- **Real-time Communication:** Native WebSocket API

## Implementation Goals

1. Recognize the `onboarding_complete` WebSocket message type.
2. Extract and persist the `session_id` returned after onboarding is complete.
3. Include the persisted `session_id` in every subsequent outgoing chat message.
4. Maintain production-level architecture and clean code.
5. Support environment-based configuration for dev/prod WebSocket URLs.

---

## Todo Items

- [x] Add `onboarding_complete` to `WebSocketMessageType`
- [x] Create `WebSocketOnboardingCompletePayload` type
- [x] Add `session_id` to outgoing `WebSocketChatPayload`
- [x] Add `onOnboardingComplete` callback to `WebSocketServiceOptions`
- [x] Route `onboarding_complete` messages in `WebSocketService`
- [x] Update `WebSocketService.send()` to accept an optional `sessionId`
- [x] Store `session_id` in the chat store when onboarding completes
- [x] Send `session_id` with every outgoing chat message
- [x] Create implementation markdown with todo items
- [x] Validate type-check, build, formatting, and Docker build

---

## Step 1: Extend WebSocket Types

Updated `src/features/ai-assistant/types/chat-message.types.ts`:

- Added `onboarding_complete` to `WebSocketMessageType`.
- Added `WebSocketOnboardingCompletePayload` with:
  - `answer_id`
  - `answers`
  - `session_id`
- Made `session_id` optional on outgoing `WebSocketChatPayload`.

## Step 2: Update WebSocket Service

Updated `src/services/websocket/websocket.service.ts`:

- Added `onOnboardingComplete` callback to `WebSocketServiceOptions`.
- Added a `case 'onboarding_complete'` branch in `handleMessage`.
- Updated `send(message, sessionId?)` to include `session_id` in the outgoing payload when available.

## Step 3: Update Chat Store

Updated `src/stores/chat.store.ts`:

- Added a reactive `sessionId` ref.
- Registered `onOnboardingComplete` in the `WebSocketService` constructor options.
- Added `handleOnboardingComplete` function:
  - Persists `payload.session_id` in the store.
  - Clears `currentOnboardingQuestions`.
  - Does **not** push a duplicate confirmation message; the existing `token`/`end` flow already renders the confirmation text once.
- Updated `sendMessage` to pass `sessionId.value` to `service.send()`.

## Duplicate Confirmation Fix

The backend sends the confirmation text in three places during onboarding completion:

1. `token` message with the confirmation text.
2. `end` message with the same confirmation text.
3. `onboarding_complete` message with metadata but no additional text.

Previously, the store pushed a hard-coded confirmation message inside `handleOnboardingComplete`, causing the confirmation to appear twice. The fix removes that extra message. Now:

- `onToken` appends the confirmation text to the streaming assistant message.
- `onEnd` finalizes that message with the same text.
- `onOnboardingComplete` only persists `session_id` and clears onboarding state.

This keeps the UI showing a single confirmation message while still capturing the session for follow-up messages.

## Step 4: Outgoing Message Format

When a session exists, outgoing messages are sent as:

```json
{
  "type": "chat",
  "payload": {
    "message": "What can you tell me about my company?",
    "session_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
  }
}
```

Before onboarding completes, `session_id` is omitted.

## Step 5: Validation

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

- Persist `session_id` across page reloads (e.g., localStorage or URL query param).
- Allow users to start a new session explicitly.
- Display session context in the UI for enterprise audit trails.
