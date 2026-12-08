<script setup lang="ts">
import { Boxes, Database, FileUp, FolderOpen, Plus, Send, Sparkles } from '@lucide/vue'
import { ref } from 'vue'
import { useChatStore } from '@/stores/chat.store'

const chatStore = useChatStore()
const landingQuery = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const placeholder =
  'Ask Digital Twin anything or drop corporate files (PDF, DOCX, XLSX, CSV, PPTX)...'

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  landingQuery.value = target.value
  autoResize(target)
}

function autoResize(target: HTMLTextAreaElement) {
  target.style.height = 'auto'
  target.style.height = `${Math.min(target.scrollHeight, 200)}px`
}

function handleSubmit() {
  const text = landingQuery.value.trim()
  if (!text) return
  chatStore.sendMessage(text)
  landingQuery.value = ''
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto'
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    handleSubmit()
  }
}
</script>

<template>
  <main class="flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
    <div class="flex w-full max-w-3xl flex-col items-center text-center">
      <div
        class="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-slate-200"
      >
        <Boxes class="h-8 w-8 text-primary-600" aria-hidden="true" />
      </div>

      <div
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-widest text-primary-600 uppercase"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-primary-500" aria-hidden="true" />
        <span>Enterprise Intelligence Engine</span>
      </div>

      <h1 class="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        How can Digital Twin help you today?
      </h1>

      <p class="mb-10 max-w-xl text-base leading-relaxed text-slate-500 sm:text-lg">
        Ask complex queries, analyze classified organizational data, or synthesize operational
        telemetry in strict isolation.
      </p>

      <div class="mb-8 w-full">
        <div
          class="relative w-full rounded-2xl border border-slate-200 bg-white shadow-lg transition-shadow focus-within:shadow-xl focus-within:ring-2 focus-within:ring-primary-500/20"
        >
          <div class="flex items-start gap-3 px-4 pt-4">
            <Sparkles class="mt-1 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
            <textarea
              ref="textareaRef"
              :value="landingQuery"
              :placeholder="placeholder"
              rows="1"
              class="w-full resize-none bg-transparent py-1 text-base leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none"
              @input="handleInput"
              @keydown="handleKeydown"
            />
          </div>

          <div class="flex items-center justify-between px-3 pb-3 pt-3">
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <Plus class="h-4 w-4" aria-hidden="true" />
                <span class="hidden sm:inline">New</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <Database class="h-4 w-4" aria-hidden="true" />
                <span class="hidden sm:inline">Knowledge Graph</span>
                <span class="sm:hidden">Graph</span>
              </button>

              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <FolderOpen class="h-4 w-4" aria-hidden="true" />
                <span class="hidden sm:inline">SQL Sandbox</span>
                <span class="sm:hidden">SQL</span>
              </button>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                aria-label="Upload files"
              >
                <FileUp class="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="submit"
                :disabled="!landingQuery.trim()"
                class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                aria-label="Send message"
                @click="handleSubmit"
              >
                <Send class="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
