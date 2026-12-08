import type { StarterPrompt, SecurityBadge, EnterpriseContext } from '../types/ai-assistant.types'

export const ENTERPRISE_CONTEXT: EnterpriseContext = {
  organization: 'Acme Corp',
  certification: 'SOC2 Type II',
}

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: 'summarize-vendor-compliance',
    label: 'Summarize vendor compliance audit',
    icon: 'ShieldCheck',
    prompt: 'Summarize the latest vendor compliance audit findings.',
  },
  {
    id: 'draft-architecture-rfc',
    label: 'Draft internal architecture review RFC',
    icon: 'FileText',
    prompt: 'Draft an internal architecture review RFC for the proposed platform migration.',
  },
  {
    id: 'analyze-sla-trends',
    label: 'Analyze quarterly SLA exposure trends',
    icon: 'TrendingUp',
    prompt: 'Analyze quarterly SLA exposure trends and highlight top risk areas.',
  },
  {
    id: 'review-security-exceptions',
    label: 'Review security policy exceptions',
    icon: 'Lock',
    prompt: 'Review current security policy exceptions and recommend remediation steps.',
  },
]

export const SECURITY_BADGES: SecurityBadge[] = [
  { id: 'encryption', label: 'AES-256 encrypted', icon: 'Lock' },
  { id: 'certification', label: 'SOC 2 Type II Certified', icon: 'ShieldCheck' },
  { id: 'isolation', label: 'Data is completely air-gapped and non-persisted', icon: 'Server' },
]

export const SUPPORTED_FILE_TYPES = ['PDF', 'DOCX', 'XLSX', 'CSV', 'PPTX'] as const
