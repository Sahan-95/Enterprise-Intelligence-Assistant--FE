# AI Assistant Screen Implementation

This document captures the step-by-step implementation of the AI assistant landing screen for the Digital Twin Vue 3 application.

## Project Context

- **Framework:** Vue 3 (Composition API + `<script setup>`) with TypeScript
- **Build Tool:** Vite 8
- **State Management:** Pinia 4
- **Routing:** Vue Router 5
- **Styling:** Tailwind CSS v4 with the official Vite plugin
- **Icons:** Lucide Vue (`@lucide/vue`)

## Implementation Goals

1. Reproduce the uploaded AI assistant landing screen as closely as possible.
2. Use production-level folder architecture and clean code practices.
3. Make the UI fully responsive across mobile, tablet, and desktop.
4. Keep the implementation UI-only; backend wiring is stubbed and marked with TODOs.
5. Provide a Docker Compose setup so the app can run on another machine without errors.
6. Document run instructions in `README.md`.

---

## Todo Items

- [x] Explore current project structure and dependencies
- [x] Set up Tailwind CSS and required dependencies
- [x] Create production-level folder architecture
- [x] Implement AI assistant screen UI components
- [x] Implement responsive design and layout
- [ ] Create Docker compose configuration
- [ ] Create implementation markdown with steps and todos
- [ ] Update README with run instructions
- [ ] Validate build and formatting

---

## Step 1: Dependency Setup

Installed the following packages:

```bash
npm install -D tailwindcss@4 @tailwindcss/vite@4
npm install @lucide/vue
```

- Tailwind CSS v4 uses CSS-first configuration via `@import 'tailwindcss'`.
- The `@tailwindcss/vite` plugin is registered in `vite.config.ts`.

## Step 2: Tailwind Configuration

Created `src/assets/styles/main.css`:

- Imports Tailwind CSS.
- Defines a custom theme with brand colors (`primary-*`) and slate neutrals.
- Configures `Inter` and `JetBrains Mono` font stacks.
- Adds global focus-visible rings for accessibility.

Imported the stylesheet in `src/main.ts`.

## Step 3: Folder Architecture

```
src/
  assets/styles/main.css          # Global Tailwind styles
  components/
    layout/                       # Shared layout components (future)
    ui/                           # Shared UI primitives (future)
  features/
    ai-assistant/
      components/                 # Feature-specific components
        AiAssistantView.vue       # Main landing view
        AssistantHeader.vue       # Top navigation bar
        AssistantInput.vue        # Chat input with actions
        StarterPromptButton.vue   # Reusable starter chip
        SecurityFooter.vue        # Trust badges footer
      composables/
        useAiAssistant.ts         # Assistant state & submit logic
      config/
        ai-assistant.config.ts    # Static content & prompts
      types/
        ai-assistant.types.ts     # TypeScript interfaces
  layouts/                        # Page layouts (future)
  router/index.ts                 # Route definitions
  views/HomeView.vue              # Route-level view
  App.vue                         # Root component
```

## Step 4: Component Breakdown

### `AssistantHeader.vue`

- Sticky top navigation with backdrop blur.
- Logo, product name, enterprise badge, org selector, notifications, settings, and user profile.
- Responsive: org selector and user details collapse on small screens.

### `AiAssistantView.vue`

- Centers the hero content vertically and horizontally.
- Includes the logo mark, eyebrow text, headline, subheadline, input, starter prompts, and security footer.
- Uses a max-width container (`max-w-3xl`) for readability.

### `AssistantInput.vue`

- Auto-resizing textarea with placeholder.
- Action buttons: New, Knowledge Graph, SQL Sandbox, file upload, and send.
- Keyboard support: `Enter` submits, `Shift+Enter` adds a new line.
- Loading state handled by `useAiAssistant`.

### `StarterPromptButton.vue`

- Pill-shaped button for each starter prompt.
- Maps icon names to Lucide components dynamically.
- Emits `select` event to populate the input.

### `SecurityFooter.vue`

- Displays AES-256, SOC 2, and air-gapped badges.
- Uses a mono font for a technical/security feel.

## Step 5: Responsive Design

- Mobile-first Tailwind classes.
- Input action labels hide on small screens (`hidden sm:inline`).
- Starter prompts wrap and remain tappable.
- Header collapses non-essential elements on mobile.
- Font sizes and spacing scale with `sm:`, `lg:` breakpoints.

## Step 6: Accessibility

- All interactive elements are real `<button>` elements.
- Icons are hidden from screen readers with `aria-hidden`.
- Buttons include `aria-label` where text is hidden.
- Focus-visible rings are visible for keyboard navigation.

## Step 7: Docker Compose

Created `docker-compose.yml` and `Dockerfile` (see files for details).

- Multi-stage build for a small production image.
- Nginx serves the built static files.
- `docker compose up --build` runs the app on port `8080`.

## Step 8: Validation

Run the following commands to verify the implementation:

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

## Future Backend Wiring

Search for `TODO` comments in:

- `src/features/ai-assistant/composables/useAiAssistant.ts`

Replace the simulated delay with a real service call once the API is available.
