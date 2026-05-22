'use client'
import { useState } from 'react'
import { EMERGENCY_SCENARIOS, IMPORTANT_NUMBERS } from '@/lib/emergency'
import { Phone, Volume2 } from 'lucide-react'
import type { EmergencyScenario } from '@/types'

export default function EmergencyPage() {
  const [selected, setSelected] = useState<EmergencyScenario | null>(null)

  function speak(text: string) {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'fr-FR'
    utter.rate = 0.85
    speechSynthesis.speak(utter)
  }

  if (selected) {
    return (
      <div className="max-w-lg mx-auto p-4">
        <button onClick={() => setSelected(null)} className="text-sm text-stone-500 mb-4 flex items-center gap-1">← Quay lại</button>
        <div className={`${selected.color} rounded-2xl p-4 mb-5`}>
          <div className="text-4xl mb-2">{selected.icon}</div>
          <h1 className="text-xl font-bold text-white">{selected.title}</h1>
          <a href={`tel:${selected.call.split(' ')[0]}`}
            className="mt-2 flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2 w-fit hover:bg-white/30">
            <Phone className="w-4 h-4 text-white" />
            <span className="text-white font-bold">{selected.call}</span>
          </a>
        </div>
        <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">Câu cần nói</h2>
        <div className="flex flex-col gap-2">
          {selected.phrases.map((p, i) => (
            <div key={i} className="card p-4 flex items-start gap-3">
              <div className="flex-1">
                <p className="font-semibold text-stone-800 text-sm leading-snug">{p.fr}</p>
                <p className="text-xs text-stone-500 mt-1">{p.vi}</p>
              </div>
              <button onClick={() => speak(p.fr)}
                className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0 hover:bg-red-100">
                <Volume2 className="w-4 h-4 text-[#C41E3A]" />
              </button>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="pt-4 pb-2">
        <h1 className="text-2xl font-bold text-stone-800">🆘 Khẩn cấp</h1>
        <p className="text-sm text-stone-500 mt-1">Chọn tình huống để xem câu cần nói</p>
      </div>

      {/* 911 banner */}
      <a href="tel:911" className="block w-full bg-[#C41E3A] rounded-2xl p-4 mb-5 hover:bg-[#a31830] transition-colors active:scale-95">
        <div className="flex items-center gap-3">
          <Phone className="w-8 h-8 text-white" />
          <div>
            <div className="text-white font-bold text-xl">Gọi 911</div>
            <div className="text-red-200 text-sm">Police • Ambulance • Pompiers</div>
          </div>
        </div>
      </a>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {EMERGENCY_SCENARIOS.map(s => (
          <button key={s.id} onClick={() => setSelected(s)}
            className={`card p-4 text-left hover:shadow-md transition-shadow active:scale-95`}>
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="font-semibold text-sm text-stone-800 leading-tight">{s.title}</div>
            <div className={`text-xs font-bold mt-1 ${s.color.replace('bg-', 'text-')}`}>{s.call}</div>
          </button>
        ))}
      </div>

      <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">Số điện thoại quan trọng</h2>
      <div className="flex flex-col gap-2">
        {IMPORTANT_NUMBERS.map(n => (
          <a key={n.number} href={`tel:${n.number.replace(/[^0-9+]/g,'')}`}
            className="card p-3 flex items-center gap-3 hover:shadow-md transition-shadow">
            <span className="text-xl">{n.icon}</span>
            <div className="flex-1">
              <div className="text-sm font-medium text-stone-800">{n.label}</div>
            </div>
            <div className="font-bold text-[#C41E3A] text-sm">{n.number}</div>
          </a>
        ))}
      </div>
    </div>
  )
}
