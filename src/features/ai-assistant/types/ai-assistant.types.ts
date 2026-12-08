/**
 * Starter prompt suggestions displayed below the AI assistant input.
 */
export interface StarterPrompt {
  id: string
  label: string
  icon: string
  prompt: string
}

/**
 * Supported attachment/file types for the assistant input.
 */
export type SupportedFileType = 'PDF' | 'DOCX' | 'XLSX' | 'CSV' | 'PPTX'

/**
 * Enterprise context shown in the top navigation.
 */
export interface EnterpriseContext {
  organization: string
  certification: string
}

/**
 * Security badge metadata shown in the assistant footer.
 */
export interface SecurityBadge {
  id: string
  label: string
  icon: string
}
