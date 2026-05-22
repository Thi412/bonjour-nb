'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

const CITIES = ['Fredericton', 'Moncton', 'Saint John', 'Dieppe', 'Miramichi', 'Bathurst', 'Edmundston', 'Autre']
const LEVELS = [
  { value: 'A1', label: 'A1 — Débutant', desc: 'Presque rien' },
  { value: 'A2', label: 'A2 — Élémentaire', desc: 'Quelques mots' },
  { value: 'B1', label: 'B1 — Intermédiaire', desc: 'Conversations simples' },
  { value: 'B2', label: 'B2 — Avancé', desc: 'À l\'aise' },
]
const NEEDS = [
  { value: 'government', label: '🏛️ Démarches administratives', desc: 'Santé, SIN, permis...' },
  { value: 'work', label: '💼 Trouver un emploi', desc: 'CV, entretiens...' },
  { value: 'daily', label: '🛒 Vie quotidienne', desc: 'Épicerie, banque...' },
  { value: 'emergency', label: '🆘 Urgences', desc: 'Police, hôpital...' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [city, setCity] = useState('')
  const [level, setLevel] = useState('')
  const [need, setNeed] = useState('')
  const [loading, setLoading] = useState(false)

  async function finish() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      await supabase.from('user_profiles').upsert({
        id: user.id, city, french_level: level, primary_need: need, onboarding_done: true,
      })
    }
    toast.success('Bienvenue au Nouveau-Brunswick! 🍁')
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#C41E3A] to-[#8B1528] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🍁</div>
          <h1 className="text-3xl font-bold text-white">Bonjour NB</h1>
          <p className="text-red-200 mt-1 text-sm">Ứng dụng cho người Việt tại New Brunswick</p>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {[0,1,2].map(i => (
            <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-white' : 'w-2 bg-white/40'}`} />
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-2xl">
          {step === 0 && (
            <>
              <h2 className="text-lg font-bold text-stone-800 mb-1">Bạn ở thành phố nào?</h2>
              <p className="text-sm text-stone-500 mb-4">Để hiển thị thông tin phù hợp với bạn</p>
              <div className="grid grid-cols-2 gap-2">
                {CITIES.map(c => (
                  <button key={c} onClick={() => setCity(c)}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${city === c ? 'border-[#C41E3A] bg-red-50 text-[#C41E3A]' : 'border-stone-200 text-stone-600 hover:border-stone-300'}`}>
                    {c}
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(1)} disabled={!city}
                className="mt-5 w-full btn-red">Tiếp →</button>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="text-lg font-bold text-stone-800 mb-1">Trình độ tiếng Pháp?</h2>
              <p className="text-sm text-stone-500 mb-4">Để tùy chỉnh độ khó phù hợp</p>
              <div className="flex flex-col gap-2">
                {LEVELS.map(l => (
                  <button key={l.value} onClick={() => setLevel(l.value)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${level === l.value ? 'border-[#C41E3A] bg-red-50' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="font-medium text-sm text-stone-800">{l.label}</div>
                    <div className="text-xs text-stone-500">{l.desc}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} disabled={!level}
                className="mt-5 w-full btn-red">Tiếp →</button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-lg font-bold text-stone-800 mb-1">Bạn cần nhất điều gì?</h2>
              <p className="text-sm text-stone-500 mb-4">Để hiển thị nội dung ưu tiên</p>
              <div className="flex flex-col gap-2">
                {NEEDS.map(n => (
                  <button key={n.value} onClick={() => setNeed(n.value)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${need === n.value ? 'border-[#C41E3A] bg-red-50' : 'border-stone-200 hover:border-stone-300'}`}>
                    <div className="font-medium text-sm text-stone-800">{n.label}</div>
                    <div className="text-xs text-stone-500">{n.desc}</div>
                  </button>
                ))}
              </div>
              <button onClick={finish} disabled={!need || loading}
                className="mt-5 w-full btn-red">
                {loading ? 'Đang lưu...' : '🍁 Bắt đầu!'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
