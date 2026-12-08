import { ref, computed } from 'vue'
import { STARTER_PROMPTS } from '../config/ai-assistant.config'

export function useAiAssistant() {
  const query = ref('')
  const isSubmitting = ref(false)

  const hasQuery = computed(() => query.value.trim().length > 0)
  const canSubmit = computed(() => hasQuery.value && !isSubmitting.value)

  function setQuery(value: string) {
    query.value = value
  }

  function applyStarterPrompt(promptId: string) {
    const prompt = STARTER_PROMPTS.find((p) => p.id === promptId)
    if (prompt) {
      query.value = prompt.prompt
    }
  }

  async function submitQuery() {
    if (!canSubmit.value) return

    isSubmitting.value = true

    try {
      // TODO: Wire up to the AI assistant service when backend is ready.
      await new Promise((resolve) => setTimeout(resolve, 800))
      // eslint-disable-next-line no-console
      console.log('Submitted query:', query.value)
      query.value = ''
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    query,
    isSubmitting,
    hasQuery,
    canSubmit,
    setQuery,
    applyStarterPrompt,
    submitQuery,
  }
}
