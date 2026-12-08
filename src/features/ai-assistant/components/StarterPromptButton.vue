<script setup lang="ts">
import { AppWindow, Command, FileText, Lock, Server, ShieldCheck, TrendingUp } from '@lucide/vue'
import type { StarterPrompt } from '../types/ai-assistant.types'

interface Props {
  prompt: StarterPrompt
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'select', promptId: string): void
}>()

const iconMap: Record<string, typeof ShieldCheck> = {
  ShieldCheck,
  FileText,
  TrendingUp,
  Lock,
  Server,
  AppWindow,
  Command,
}

function handleClick() {
  emit('select', props.prompt.id)
}
</script>

<template>
  <button
    type="button"
    class="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 active:scale-[0.98]"
    @click="handleClick"
  >
    <component
      :is="iconMap[prompt.icon] ?? Command"
      class="h-4 w-4 text-slate-400 transition-colors group-hover:text-primary-600"
      aria-hidden="true"
    />
    <span>{{ prompt.label }}</span>
  </button>
</template>
