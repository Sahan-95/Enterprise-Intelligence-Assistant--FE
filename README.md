# Digital Twin — Enterprise Intelligence Frontend

A Vue 3 + TypeScript + Vite application for the Digital Twin enterprise intelligence platform.

## Tech Stack

- **Framework:** Vue 3 (Composition API, `<script setup>`)
- **Language:** TypeScript
- **Build Tool:** Vite 8
- **State Management:** Pinia 4
- **Routing:** Vue Router 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Vue (`@lucide/vue`)
- **Containerization:** Docker + Docker Compose + Nginx

## Project Structure

```
digital_twin_fe/
├── public/                     # Static assets
├── src/
│   ├── assets/styles/          # Global styles (Tailwind entry)
│   ├── components/             # Shared UI components
│   │   ├── layout/             # Layout components
│   │   └── ui/                 # Reusable UI primitives
│   ├── features/               # Feature-based modules
│   │   └── ai-assistant/
│   │       ├── components/     # Feature components
│   │       ├── composables/    # Feature logic
│   │       ├── config/         # Static configuration
│   │       └── types/          # TypeScript types
│   ├── layouts/                # Page layouts
│   ├── router/                 # Vue Router configuration
│   ├── services/               # API services
│   ├── stores/                 # Pinia stores
│   ├── views/                  # Route-level views
│   ├── App.vue                 # Root component
│   └── main.ts                 # Application entry point
├── Dockerfile                  # Production Docker image
├── docker-compose.yml          # Docker Compose orchestration
├── nginx.conf                  # Nginx configuration
├── IMPLEMENTATION.md           # Detailed implementation notes
└── README.md                   # This file
```

## Prerequisites

- [Node.js](https://nodejs.org/) `^22.18.0 || >=24.12.0`
- [npm](https://www.npmjs.com/) (comes with Node.js)
- (Optional) [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/)

## Getting Started

Follow these steps to run the project locally for the first time.

### 1. Install dependencies

```sh
npm install
```

### 2. Start the development server

```sh
npm run dev
```

The application will be available at `http://localhost:5173` by default.

### 3. Build for production

```sh
npm run build
```

The built files will be output to the `dist/` directory.

### 4. Preview the production build

```sh
npm run preview
```

## Available Scripts

| Script               | Description                                |
| -------------------- | ------------------------------------------ |
| `npm run dev`        | Start the Vite development server with HMR |
| `npm run build`      | Type-check and build for production        |
| `npm run build-only` | Build for production without type-checking |
| `npm run type-check` | Run `vue-tsc` type checking                |
| `npm run preview`    | Preview the production build locally       |
| `npm run format`     | Format source files with Prettier          |

## Running with Docker

To run the application on another machine without installing Node.js locally, use Docker Compose.

### 1. Build and start the container

```sh
docker compose up --build
```

### 2. Open the application

Navigate to `http://localhost:8080` in your browser.

### 3. Stop the container

Press `Ctrl+C` in the terminal, or run:

```sh
docker compose down
```

## Current Feature

The first screen implemented is the **AI Assistant landing page**, matching the provided design. It includes:

- Enterprise header with navigation and user profile
- Centered hero section with headline and subheadline
- Interactive assistant input with starter actions
- Responsive starter prompt chips
- Security and compliance footer badges

Backend integration is intentionally stubbed and marked with `TODO` comments in the composables.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize Configuration

See [Vite Configuration Reference](https://vite.dev/config/).
