<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { useChatStore } from '@/stores/chat.store'
import ChatMessage from './ChatMessage.vue'
import OnboardingPanel from './OnboardingPanel.vue'
import type { ChatMessage as ChatMessageType } from '../types/chat-message.types'

const chatStore = useChatStore()
const scrollContainerRef = ref<HTMLElement | null>(null)

const lastMessage = computed(() => chatStore.messages[chatStore.messages.length - 1] ?? null)
const showOnboarding = computed(
  () => lastMessage.value?.meta?.isOnboarding && chatStore.currentOnboardingQuestions.length > 0,
)

const visibleMessages = computed(() => {
  const result: Array<{ message: ChatMessageType; showAvatar: boolean }> = []
  const messages = chatStore.messages as ChatMessageType[]

  for (let i = 0; i < messages.length; i++) {
    const message = messages[i]!
    const previous = i > 0 ? messages[i - 1]! : null
    const showAvatar =
      message.role === 'user' ||
      !previous ||
      previous.role !== 'assistant' ||
      !!previous.meta?.isOnboarding

    result.push({ message, showAvatar })
  }

  return result
})

watch(
  () => chatStore.messages.length,
  async () => {
    await nextTick()
    scrollToBottom()
  },
)

function scrollToBottom() {
  if (scrollContainerRef.value) {
    scrollContainerRef.value.scrollTop = scrollContainerRef.value.scrollHeight
  }
}
</script>

<template>
  <div
    ref="scrollContainerRef"
    class="flex flex-1 flex-col gap-6 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8"
  >
    <ChatMessage
      v-for="{ message, showAvatar } in visibleMessages"
      :key="message.id"
      :message="message"
      :show-avatar="showAvatar"
    />

    <OnboardingPanel
      v-if="showOnboarding"
      :questions="chatStore.currentOnboardingQuestions"
      @submit="chatStore.submitOnboardingAnswers"
    />

    <div v-if="chatStore.isStreaming" class="flex items-center gap-2 pl-13 text-sm text-slate-500">
      <span class="h-2 w-2 animate-pulse rounded-full bg-primary-500" aria-hidden="true" />
      <span>Digital Twin is synthesizing...</span>
    </div>
  </div>
</template>
