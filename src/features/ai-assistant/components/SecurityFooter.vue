<script setup lang="ts">
import { Lock, Server, ShieldCheck } from '@lucide/vue'
import { SECURITY_BADGES } from '../config/ai-assistant.config'

const iconMap: Record<string, typeof ShieldCheck> = {
  Lock,
  ShieldCheck,
  Server,
}
</script>

<template>
  <footer class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
    <div
      v-for="(badge, index) in SECURITY_BADGES"
      :key="badge.id"
      class="flex items-center gap-1.5"
    >
      <component :is="iconMap[badge.icon] ?? ShieldCheck" class="h-3.5 w-3.5" aria-hidden="true" />
      <span class="font-mono tracking-wide">{{ badge.label }}</span>
      <span
        v-if="index < SECURITY_BADGES.length - 1"
        class="ml-2 text-slate-300"
        aria-hidden="true"
      >
        •
      </span>
    </div>
  </footer>
</template>
