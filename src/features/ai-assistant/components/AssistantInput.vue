<script setup lang="ts">
import { computed, ref } from 'vue'
import { Database, FileUp, FolderOpen, Loader2, Plus, Send, Sparkles } from '@lucide/vue'
import { useAiAssistant } from '../composables/useAiAssistant'

const { query, isSubmitting, canSubmit, setQuery, submitQuery } = useAiAssistant()

const textareaRef = ref<HTMLTextAreaElement | null>(null)
const placeholder =
  'Ask Digital Twin anything or drop corporate files (PDF, DOCX, XLSX, CSV, PPTX)...'

const buttonDisabled = computed(() => !canSubmit.value)

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  setQuery(target.value)
  autoResize(target)
}

function autoResize(target: HTMLTextAreaElement) {
  target.style.height = 'auto'
  target.style.height = `${Math.min(target.scrollHeight, 200)}px`
}

function handleSubmit() {
  submitQuery()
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
  <div
    class="relative w-full rounded-2xl border border-slate-200 bg-white shadow-lg transition-shadow focus-within:shadow-xl focus-within:ring-2 focus-within:ring-primary-500/20"
  >
    <div class="flex items-start gap-3 px-4 pt-4">
      <Sparkles class="mt-1 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
      <textarea
        ref="textareaRef"
        :value="query"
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
          :disabled="buttonDisabled"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm transition-all hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
          aria-label="Send message"
          @click="handleSubmit"
        >
          <Loader2 v-if="isSubmitting" class="h-5 w-5 animate-spin" aria-hidden="true" />
          <Send v-else class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>
