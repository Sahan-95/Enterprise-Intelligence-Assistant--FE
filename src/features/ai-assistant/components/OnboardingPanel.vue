<script setup lang="ts">
import { reactive, computed } from 'vue'
import { Boxes, Send } from '@lucide/vue'
import type { OnboardingQuestion } from '../types/chat-message.types'

interface Props {
  questions: OnboardingQuestion[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'submit', answers: Record<string, string>): void
}>()

const answers = reactive<Record<string, string>>({})

const groupedQuestions = computed(() => {
  const groups: Record<string, OnboardingQuestion[]> = {}
  for (const question of props.questions) {
    const category = question.category
    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push(question)
  }
  return groups
})

const isComplete = computed(() => {
  return props.questions.every((q) => {
    const answer = answers[q.question_key]
    return answer !== undefined && answer.trim().length > 0
  })
})

function handleSubmit() {
  if (!isComplete.value) return
  emit('submit', { ...answers })
}
</script>

<template>
  <div class="flex w-full gap-4">
    <div
      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-700 text-white"
    >
      <Boxes class="h-5 w-5" aria-hidden="true" />
    </div>

    <div class="flex min-w-0 max-w-[85%] flex-col gap-2 sm:max-w-[75%]">
      <div class="flex items-center gap-2 text-xs text-slate-500">
        <span class="font-semibold">Digital Twin</span>
      </div>

      <div class="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="mb-4 flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
          <h3 class="text-sm font-semibold uppercase tracking-wider text-slate-700">
            Onboarding Questions
          </h3>
        </div>

        <form class="space-y-6" @submit.prevent="handleSubmit">
          <div
            v-for="(groupQuestions, category) in groupedQuestions"
            :key="category"
            class="space-y-3"
          >
            <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {{ category }}
            </h4>

            <div v-for="question in groupQuestions" :key="question.question_key" class="space-y-1">
              <label :for="question.question_key" class="block text-sm font-medium text-slate-700">
                {{ question.display_order }}. {{ question.question_text }}
              </label>
              <input
                :id="question.question_key"
                v-model="answers[question.question_key]"
                type="text"
                class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                :placeholder="`Enter ${question.question_text.toLowerCase()}`"
              />
            </div>
          </div>

          <button
            type="submit"
            :disabled="!isComplete"
            class="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send class="h-4 w-4" aria-hidden="true" />
            <span>Submit Answers</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
