'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Volume2, CheckCircle2, Circle } from 'lucide-react'

const PHRASE = {
  fr: '« Je voudrais échanger mon permis de conduire. »',
  en: 'I would like to exchange my driving licence.',
  vi: 'Tôi muốn đổi bằng lái xe.',
}

const CARDS = [
  { id:'housing',     label:'Housing',        icon:'🏠', bg:'bg-red-50',    href:'/learn/housing' },
  { id:'health',      label:'Healthcare',     icon:'🩺', bg:'bg-green-50',  href:'/learn/health' },
  { id:'driving',     label:'Driver licence', icon:'🚗', bg:'bg-blue-50',   href:'/learn/driving' },
  { id:'immigration', label:'Immigration',    icon:'📄', bg:'bg-amber-50',  href:'/learn/immigration' },
  { id:'work',        label:'Work',           icon:'💼', bg:'bg-purple-50', href:'/learn/work' },
  { id:'emergency',   label:'Emergency',      icon:'🚨', bg:'bg-red-100',   href:'/emergency' },
]

const CHECKLIST = [
  { id:'sin',       label:'Apply for SIN (Service Canada)' },
  { id:'medicare',  label:'Apply for Medicare card (SNB)' },
  { id:'bank',      label:'Open bank account' },
  { id:'licence',   label:'Exchange your driver licence within 90 days' },
  { id:'school',    label:'Register children at local school' },
  { id:'insurance', label:'Get temporary private health insurance' },
]

export default function HomePage() {
  const router = useRouter()
  const [checked, setChecked] = useState<Set<string>>(new Set(['bank']))

  const toggle = (id: string) => setChecked(p => {
    const n = new Set(p)
    n.has(id) ? n.delete(id) : n.add(id)
    return n
  })

  const play = async () => {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: PHRASE.fr }),
    })
    if (res.status !== 204) new Audio(URL.createObjectURL(await res.blob())).play()
  }

  return (
    <div className="p-4 space-y-5">
      <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
        className="bg-[#C41E3A] rounded-2xl p-4 text-white">
        <p className="text-xs text-red-200 mb-2 uppercase tracking-wider">Phrase of the day</p>
        <p className="text-lg font-medium leading-snug mb-1">{PHRASE.fr}</p>
        <p className="text-xs text-red-200 mb-0.5">{PHRASE.en}</p>
        <p className="text-sm text-red-100">{PHRASE.vi}</p>
        <button onClick={play}
          className="mt-3 flex items-center gap-2 bg-white/20 hover:bg-white/30 rounded-full px-3 py-1.5 text-xs">
          <Volume2 size={13} /> Listen (Acadian)
        </button>
      </motion.div>

      <div>
        <p className="text-base font-medium mb-3">Bạn đang cần hỗ trợ gì hôm nay?</p>
        <div className="grid grid-cols-2 gap-2.5">
          {CARDS.map((c, i) => (
            <motion.button key={c.id}
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay: i * 0.05 }}
              onClick={() => router.push(c.href)}
              className={`${c.bg} border border-stone-100 rounded-2xl p-3.5 text-left hover:shadow-sm transition-all active:scale-95`}>
              <span className="text-2xl block mb-2">{c.icon}</span>
              <p className="text-sm font-medium text-stone-800">{c.label}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-2.5">
          Newcomer checklist — first 90 days
        </p>
        <div className="card divide-y divide-stone-50">
          {CHECKLIST.map(item => (
            <button key={item.id} onClick={() => toggle(item.id)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-stone-50 transition-colors text-left">
              {checked.has(item.id)
                ? <CheckCircle2 size={18} className="text-[#C41E3A] shrink-0" />
                : <Circle size={18} className="text-stone-300 shrink-0" />}
              <span className={`text-sm ${checked.has(item.id) ? 'line-through text-stone-400' : 'text-stone-700'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {[
          { icon:'⚠️', bg:'bg-amber-50 border-amber-100', text:'You can drive with a foreign licence for ~90 days after becoming an NB resident. After that, apply at Service NB.' },
          { icon:'❤️', bg:'bg-red-50 border-red-100',     text:'Apply for Medicare immediately on arrival. Processing takes weeks — get private insurance in the meantime.' },
          { icon:'❄️', bg:'bg-blue-50 border-blue-100',   text:'NB winter tip: temperatures reach -20°C in January. Winter tires are mandatory by November 1.' },
        ].map((t, i) => (
          <div key={i} className={`${t.bg} border rounded-xl px-3.5 py-3 flex gap-3`}>
            <span className="text-lg shrink-0 mt-0.5">{t.icon}</span>
            <p className="text-sm text-stone-700 leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
