'use client'
import { useState } from 'react'
import { SCENARIOS } from '@/lib/scenarios'
import SpeechInput from '@/components/SpeechInput'
import { Volume2, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SayPage() {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0])
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [result, setResult] = useState<'good' | 'ok' | 'retry' | null>(null)

  const currentPhrase = selectedScenario.dialogues[phraseIdx]

  function speak(text: string) {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'fr-FR'
    utter.rate = 0.8
    speechSynthesis.speak(utter)
  }

  function handleTranscript(text: string) {
    setTranscript(text)
    // Simple similarity check
    const clean = (s: string) => s.toLowerCase().replace(/[^a-zàâçéèêëîïôùûü\s]/g, '').trim()
    const target = clean(currentPhrase.fr)
    const said = clean(text)
    const words = target.split(' ')
    const matched = words.filter(w => said.includes(w)).length
    const ratio = matched / words.length
    if (ratio >= 0.8) setResult('good')
    else if (ratio >= 0.5) setResult('ok')
    else setResult('retry')
  }

  function next() {
    const nextIdx = (phraseIdx + 1) % selectedScenario.dialogues.length
    setPhraseIdx(nextIdx)
    setTranscript('')
    setResult(null)
  }

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="pt-4 pb-5">
        <h1 className="text-2xl font-bold text-stone-800">Luyện nói tiếng Pháp</h1>
        <p className="text-sm text-stone-500 mt-1">Nghe → Nhắc lại → Nhận phản hồi</p>
      </div>

      {/* Scenario selector */}
      <div className="mb-4">
        <label className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Chọn chủ đề</label>
        <div className="flex gap-2 overflow-x-auto py-2">
          {SCENARIOS.map(s => (
            <button key={s.id} onClick={() => { setSelectedScenario(s); setPhraseIdx(0); setTranscript(''); setResult(null) }}
              className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${
                selectedScenario.id === s.id ? 'bg-[#C41E3A] text-white border-[#C41E3A]' : 'bg-white border-stone-200 text-stone-600'
              }`}>
              {s.icon} {s.title}
            </button>
          ))}
        </div>
      </div>

      {/* Target phrase */}
      <div className="card p-5 mb-5">
        <div className="text-xs font-semibold text-stone-400 uppercase mb-2">Câu cần nói ({phraseIdx + 1}/{selectedScenario.dialogues.length})</div>
        <p className="text-lg font-semibold text-stone-800 leading-snug mb-1">{currentPhrase.fr}</p>
        <p className="text-sm text-stone-500 mb-3">{currentPhrase.vi}</p>
        <button onClick={() => speak(currentPhrase.fr)}
          className="flex items-center gap-2 text-sm text-[#C41E3A] font-medium hover:underline">
          <Volume2 className="w-4 h-4" /> Nghe mẫu
        </button>
      </div>

      {/* Result feedback */}
      {result && (
        <div className={`rounded-2xl p-4 mb-5 ${result === 'good' ? 'bg-green-50 border border-green-200' : result === 'ok' ? 'bg-amber-50 border border-amber-200' : 'bg-red-50 border border-red-200'}`}>
          <div className="flex items-center gap-2 mb-1">
            {result === 'good' ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : result === 'ok' ? <CheckCircle2 className="w-5 h-5 text-amber-600" /> : <XCircle className="w-5 h-5 text-red-600" />}
            <span className="font-semibold text-sm">
              {result === 'good' ? '🎉 Xuất sắc!' : result === 'ok' ? '👍 Khá tốt!' : '🔄 Thử lại nhé!'}
            </span>
          </div>
          <p className="text-xs text-stone-600">Bạn nói: <em>{transcript}</em></p>
          {result !== 'retry' && (
            <button onClick={next} className="mt-3 btn-red text-xs py-1.5">Câu tiếp →</button>
          )}
        </div>
      )}

      {/* Mic */}
      <div className="flex flex-col items-center py-4">
        <SpeechInput onTranscript={handleTranscript} label="Nhấn và nói câu tiếng Pháp" />
      </div>
    </div>
  )
}
