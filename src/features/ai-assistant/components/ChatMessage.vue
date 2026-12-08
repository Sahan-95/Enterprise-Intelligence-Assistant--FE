<script setup lang="ts">
import { Boxes, User } from '@lucide/vue'
import type { ChatMessage } from '../types/chat-message.types'

interface Props {
  message: ChatMessage
  showAvatar?: boolean
}

withDefaults(defineProps<Props>(), {
  showAvatar: true,
})
</script>

<template>
  <div :class="['flex w-full gap-4', message.role === 'user' ? 'flex-row-reverse' : 'flex-row']">
    <div
      v-if="showAvatar"
      :class="[
        'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
        message.role === 'user' ? 'bg-slate-900 text-white' : 'bg-primary-700 text-white',
      ]"
    >
      <User v-if="message.role === 'user'" class="h-5 w-5" aria-hidden="true" />
      <Boxes v-else class="h-5 w-5" aria-hidden="true" />
    </div>

    <div v-else class="h-9 w-9 shrink-0" aria-hidden="true" />

    <div
      :class="[
        'flex max-w-[85%] flex-col gap-2 sm:max-w-[75%]',
        message.role === 'user' ? 'items-end' : 'items-start',
      ]"
    >
      <div v-if="showAvatar" class="flex items-center gap-2 text-xs text-slate-500">
        <span class="font-semibold">{{
          message.role === 'user' ? 'David Vance' : 'Digital Twin'
        }}</span>
        <span v-if="message.meta?.synthesisTime" class="text-slate-400">
          {{ message.meta.synthesisTime }} synthesis
        </span>
        <span v-if="message.meta?.engineVersion" class="text-slate-400">
          {{ message.meta.engineVersion }}
        </span>
      </div>

      <div
        :class="[
          'rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm',
          message.role === 'user'
            ? 'bg-primary-600 text-white'
            : 'border border-slate-200 bg-white text-slate-800',
        ]"
      >
        <pre v-if="message.meta?.isOnboarding" class="whitespace-pre-wrap font-sans text-sm">{{
          message.content
        }}</pre>
        <p v-else class="whitespace-pre-wrap">{{ message.content }}</p>
      </div>

      <div
        v-if="message.meta?.verifiedSources && message.meta.verifiedSources.length > 0"
        class="flex flex-wrap items-center gap-2 text-xs text-slate-500"
      >
        <span class="font-semibold uppercase tracking-wider">Verified sources:</span>
        <span
          v-for="source in message.meta.verifiedSources"
          :key="source"
          class="rounded bg-slate-100 px-2 py-0.5 font-mono text-slate-600"
        >
          {{ source }}
        </span>
      </div>
    </div>
  </div>
</template>
