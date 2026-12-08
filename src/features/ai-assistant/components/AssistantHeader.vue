<script setup lang="ts">
import { Bell, Boxes, Command, Lock, Server, Settings, ShieldCheck, User } from '@lucide/vue'
import { SECURITY_BADGES } from '../config/ai-assistant.config'

const iconMap: Record<string, typeof ShieldCheck> = {
  Lock,
  ShieldCheck,
  Server,
  Command,
}
</script>

<template>
  <header
    class="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 lg:px-8"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-700 text-white shadow-sm"
      >
        <Boxes class="h-5 w-5" aria-hidden="true" />
      </div>
      <div class="flex items-center gap-2">
        <span class="text-lg font-bold tracking-tight text-slate-900">Digital Twin</span>
        <span
          class="hidden rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold tracking-wide text-slate-500 sm:inline-block"
        >
          ENTERPRISE V2.4
        </span>
      </div>
    </div>

    <div class="flex items-center gap-2 sm:gap-4">
      <button
        type="button"
        class="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        aria-label="Notifications"
      >
        <Bell class="h-5 w-5" aria-hidden="true" />
        <span
          class="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        aria-label="Settings"
      >
        <Settings class="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        class="flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
      >
        <div class="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600">
          <User class="h-4 w-4" aria-hidden="true" />
        </div>
        <div class="hidden text-left leading-tight sm:block">
          <div class="text-xs font-semibold">David Vance</div>
          <div class="text-[10px] text-slate-400">Enterprise Architect</div>
        </div>
      </button>
    </div>
  </header>
</template>
