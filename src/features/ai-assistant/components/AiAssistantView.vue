<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useChatStore } from '@/stores/chat.store'
import AssistantHeader from './AssistantHeader.vue'
import LandingHero from './LandingHero.vue'
import ChatContainer from './ChatContainer.vue'
import ChatInput from './ChatInput.vue'

const chatStore = useChatStore()
const wsUrl = import.meta.env.VITE_WS_URL

onMounted(() => {
  if (wsUrl) {
    chatStore.connect(wsUrl)
  }
})

onUnmounted(() => {
  chatStore.disconnect()
})
</script>

<template>
  <div class="flex h-screen flex-col overflow-hidden bg-slate-50">
    <AssistantHeader />

    <LandingHero v-if="!chatStore.hasMessages" class="flex-1" />
    <ChatContainer v-else />

    <ChatInput v-if="chatStore.hasMessages" />
  </div>
</template>
