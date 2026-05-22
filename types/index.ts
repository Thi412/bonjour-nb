export interface VocabItem { vi: string; fr: string; en?: string }
export interface Dialogue { fr: string; vi: string; en?: string }
export interface Scenario {
  id: string; title: string; category: string; icon: string; color: string
  official_source: string; source_url: string
  steps: string[]; required_docs: string[]
  vocabulary: VocabItem[]; dialogues: Dialogue[]
  warnings: string[]; cultural_notes: string[]
}
export interface Milestone {
  id: string; title: string; subtitle: string; icon: string
  phase: 'arrival' | 'settlement' | 'integration' | 'employment'
  completed: boolean; completed_at?: string
}
export interface DocumentResult {
  vi_explanation: string; todo_items: string[]
  reply_template: string | null; vocab: VocabItem[]
}
export interface ScriptResult { fr: string; en: string; vi: string }
export interface EmergencyScenario {
  id: string; title: string; call: string; icon: string; color: string
  phrases: { fr: string; vi: string }[]
}
