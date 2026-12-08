# Session ID Handling Implementation

## Overview

This document describes how the Digital Twin frontend captures and reuses the `session_id` (and `employee_id`) returned by the backend during the first onboarding response.

## Todo Items

- [x] **1. Extend onboarding type definitions**
  - Added `session_id: string` and `employee_id: string` to `WebSocketOnboardingPayload` in [src/features/ai-assistant/types/chat-message.types.ts](src/features/ai-assistant/types/chat-message.types.ts).
  - This ensures TypeScript knows the backend will send these fields on the very first `onboarding` message.

- [x] **2. Capture session and employee identifiers on first onboarding response**
  - Added `employeeId` ref alongside the existing `sessionId` ref in [src/stores/chat.store.ts](src/stores/chat.store.ts).
  - Updated `handleOnboarding` to immediately store `payload.session_id` and `payload.employee_id` when the first onboarding message arrives.
  - This allows the frontend to continue the conversation even if the user refreshes or reconnects before completing all onboarding questions.

- [x] **3. Attach `session_id` to every outgoing chat message**
  - The existing `send(message, sessionId)` method in [src/services/websocket/websocket.service.ts](src/services/websocket/websocket.service.ts) already injects `session_id` into the outgoing payload.
  - Verified that both `sendMessage` and `submitOnboardingAnswers` in [src/stores/chat.store.ts](src/stores/chat.store.ts) pass `sessionId.value ?? undefined`.
  - Result: every subsequent user message includes the session identifier.

- [x] **4. Update session-aware markdown documentation**
  - Created this file to document the implementation.

- [x] **5. Run validation and formatting**
  - Executed `npm run type-check`, `npm run format`, and `npm run build` to ensure correctness.

## Data Flow

1. User sends first message:
   ```json
   { "type": "chat", "payload": { "message": "Hi, my code is DT/EMP/000010" } }
   ```
2. Backend responds with streaming tokens, then an `onboarding` message:
   ```json
   {
     "type": "onboarding",
     "payload": {
       "prompt_text": "...",
       "questions": [...],
       "session_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
       "employee_id": "DT/EMP/000010"
     }
   }
   ```
3. `handleOnboarding` stores `session_id` and `employee_id` in the Pinia store.
4. Every future outgoing chat message now includes the captured `session_id`:
   ```json
   {
     "type": "chat",
     "payload": {
       "message": "My company is Acme...",
       "session_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479"
     }
   }
   ```

## Files Changed

- [src/features/ai-assistant/types/chat-message.types.ts](src/features/ai-assistant/types/chat-message.types.ts)
- [src/stores/chat.store.ts](src/stores/chat.store.ts)

## Validation

- `npm run type-check` ✅
- `npm run format` ✅
- `npm run build` ✅
