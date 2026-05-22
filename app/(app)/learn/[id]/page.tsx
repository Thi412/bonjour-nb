'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { SCENARIOS } from '@/lib/scenarios'
import { ChevronLeft, Volume2, Loader2, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'

type Tab = 'steps' | 'vocab' | 'dialogues' | 'script'

export default function ScenarioPage() {
  const { id } = useParams()
  const router = useRouter()
  const scenario = SCENARIOS.find(s => s.id === id)
  const [tab, setTab] = useState<Tab>('steps')
  const [script, setScript] = useState<{ fr: string; en: string; vi: string } | null>(null)
  const [loadingScript, setLoadingScript] = useState(false)
  const [playingIdx, setPlayingIdx] = useState<number | null>(null)

  if (!scenario) return (
    <div className="p-6 text-center">
      <p className="text-stone-500">Không tìm thấy kịch bản.</p>
      <button onClick={() => router.back()} className="mt-4 btn-red">← Quay lại</button>
    </div>
  )

  async function speak(text: string, idx: number) {
    setPlayingIdx(idx)
    try {
      const res = await fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) })
      if (!res.ok) {
        // fallback to browser TTS
        const utter = new SpeechSynthesisUtterance(text)
        utter.lang = 'fr-FR'
        utter.onend = () => setPlayingIdx(null)
        speechSynthesis.speak(utter)
        return
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const audio = new Audio(url)
      audio.onended = () => setPlayingIdx(null)
      audio.play()
    } catch {
      toast.error('Không thể phát âm thanh.')
      setPlayingIdx(null)
    }
  }

  async function generateScript() {
    setLoadingScript(true)
    setTab('script')
    try {
      const res = await fetch('/api/script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario, userLevel: 'A2' }),
      })
      const data = await res.json()
      setScript(data)
    } catch {
      toast.error('Lỗi tạo kịch bản.')
    } finally {
      setLoadingScript(false)
    }
  }

  const TABS: { key: Tab; label: string }[] = [
    { key: 'steps', label: '📋 Các bước' },
    { key: 'vocab', label: '📖 Từ vựng' },
    { key: 'dialogues', label: '💬 Hội thoại' },
    { key: 'script', label: '🤖 AI Script' },
  ]

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className={`p-4 pt-6 ${scenario.color.split(' ')[0]}`}>
        <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-stone-600 mb-3 hover:text-stone-800">
          <ChevronLeft className="w-4 h-4" /> Quay lại
        </button>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{scenario.icon}</span>
          <div>
            <h1 className="text-xl font-bold text-stone-800">{scenario.title}</h1>
            <a href={scenario.source_url} target="_blank" rel="noopener noreferrer"
              className="text-xs text-stone-500 hover:text-[#C41E3A] flex items-center gap-1">
              {scenario.official_source} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Warnings */}
      {scenario.warnings.length > 0 && (
        <div className="mx-4 mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3">
          {scenario.warnings.map((w, i) => <p key={i} className="text-xs text-amber-800">{w}</p>)}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 px-4 mt-4 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button key={t.key} onClick={() => t.key === 'script' ? generateScript() : setTab(t.key)}
            className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-all ${tab === t.key ? 'bg-[#C41E3A] text-white' : 'bg-white border border-stone-200 text-stone-600'}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* Steps tab */}
        {tab === 'steps' && (
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">Giấy tờ cần mang</h3>
              {scenario.required_docs.map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-stone-700 mb-1">
                  <span className="text-green-500 mt-0.5">✓</span> {d}
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">Các bước thực hiện</h3>
              {scenario.steps.map((s, i) => (
                <div key={i} className="flex gap-3 mb-3">
                  <div className="w-6 h-6 rounded-full bg-[#C41E3A] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</div>
                  <p className="text-sm text-stone-700">{s}</p>
                </div>
              ))}
            </div>
            {scenario.cultural_notes.length > 0 && (
              <div className="bg-blue-50 rounded-xl p-3">
                <h3 className="text-xs font-semibold text-blue-700 mb-2">🍁 Ghi chú văn hóa</h3>
                {scenario.cultural_notes.map((n, i) => <p key={i} className="text-xs text-blue-800 mb-1">{n}</p>)}
              </div>
            )}
          </div>
        )}

        {/* Vocab tab */}
        {tab === 'vocab' && (
          <div className="flex flex-col gap-2">
            {scenario.vocabulary.map((v, i) => (
              <div key={i} className="card p-3 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-stone-800 text-sm">{v.fr}</div>
                  <div className="text-xs text-stone-500">{v.vi}</div>
                  {v.en && <div className="text-xs text-stone-400">{v.en}</div>}
                </div>
                <button onClick={() => speak(v.fr, i)}
                  className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center hover:bg-red-100">
                  {playingIdx === i ? <Loader2 className="w-4 h-4 text-[#C41E3A] animate-spin" /> : <Volume2 className="w-4 h-4 text-[#C41E3A]" />}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Dialogues tab */}
        {tab === 'dialogues' && (
          <div className="flex flex-col gap-3">
            {scenario.dialogues.map((d, i) => (
              <div key={i} className="card p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-medium text-stone-800 text-sm mb-1">{d.fr}</p>
                    <p className="text-xs text-stone-500">{d.vi}</p>
                    {d.en && <p className="text-xs text-stone-400 italic">{d.en}</p>}
                  </div>
                  <button onClick={() => speak(d.fr, i + 100)}
                    className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                    {playingIdx === i + 100 ? <Loader2 className="w-3.5 h-3.5 text-[#C41E3A] animate-spin" /> : <Volume2 className="w-3.5 h-3.5 text-[#C41E3A]" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI Script tab */}
        {tab === 'script' && (
          <div>
            {loadingScript ? (
              <div className="flex flex-col items-center py-10 gap-3">
                <Loader2 className="w-8 h-8 text-[#C41E3A] animate-spin" />
                <p className="text-sm text-stone-500">Claude đang tạo kịch bản...</p>
              </div>
            ) : script ? (
              <div className="flex flex-col gap-4">
                <div className="card p-4">
                  <div className="chip chip-blue mb-2">🇫🇷 Tiếng Pháp</div>
                  <pre className="text-sm text-stone-800 whitespace-pre-wrap font-sans">{script.fr}</pre>
                </div>
                <div className="card p-4">
                  <div className="chip chip-green mb-2">🇻🇳 Tiếng Việt</div>
                  <pre className="text-sm text-stone-700 whitespace-pre-wrap font-sans">{script.vi}</pre>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  )
}
