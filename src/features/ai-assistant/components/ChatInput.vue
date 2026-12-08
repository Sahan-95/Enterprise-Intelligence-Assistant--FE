<script setup lang="ts">
import { computed, ref } from 'vue'
import { FileUp, Loader2, Send, Sparkles } from '@lucide/vue'
import { useChatStore } from '@/stores/chat.store'

const chatStore = useChatStore()
const query = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const placeholder = 'Ask a follow-up question or specify an audit report...'
const canSubmit = computed(() => query.value.trim().length > 0 && !chatStore.isStreaming)

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  query.value = target.value
  autoResize(target)
}

function autoResize(target: HTMLTextAreaElement) {
  target.style.height = 'auto'
  target.style.height = `${Math.min(target.scrollHeight, 160)}px`
}

function handleSubmit() {
  if (!canSubmit.value) return
  chatStore.sendMessage(query.value.trim())
  query.value = ''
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
  <div class="border-t border-slate-200 bg-white px-4 py-4 sm:px-6">
    <div class="mx-auto w-full max-w-3xl">
      <div
        class="relative rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-2 focus-within:ring-primary-500/20"
      >
        <div class="flex items-start gap-3 px-4 pt-4">
          <Sparkles class="mt-1 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
          <textarea
            ref="textareaRef"
            v-model="query"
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
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              aria-label="Upload files"
            >
              <FileUp class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div class="flex items-center gap-3">
            <span class="hidden text-xs text-slate-400 sm:inline">
              Press
              <kbd class="rounded border border-slate-200 bg-slate-50 px-1 py-0.5 font-mono"
                >Enter</kbd
              >
              to submit
            </span>
            <button
              type="submit"
              :disabled="!canSubmit"
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              aria-label="Send message"
              @click="handleSubmit"
            >
              <Loader2
                v-if="chatStore.isStreaming"
                class="h-5 w-5 animate-spin"
                aria-hidden="true"
              />
              <Send v-else class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div class="mt-2 flex items-center justify-between text-xs text-slate-400">
        <span>Active Knowledge: Compliance-Corpus-2024.4</span>
        <span v-if="chatStore.errorMessage" class="text-red-500">{{ chatStore.errorMessage }}</span>
        <span v-else-if="chatStore.isConnected" class="flex items-center gap-1 text-emerald-600">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          Connected
        </span>
        <span v-else class="flex items-center gap-1 text-amber-600">
          <span class="h-1.5 w-1.5 rounded-full bg-amber-500" aria-hidden="true" />
          {{ chatStore.status === 'connecting' ? 'Connecting...' : 'Disconnected' }}
        </span>
      </div>
    </div>
  </div>
</template>
