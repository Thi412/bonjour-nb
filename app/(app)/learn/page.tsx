'use client'
import Link from 'next/link'
import { SCENARIOS } from '@/lib/scenarios'

const CATEGORIES = ['All', 'Health', 'Government', 'Finance', 'Transport', 'Education', 'Employment', 'Housing']

export default function LearnPage() {
  return (
    <div className="p-4 max-w-lg mx-auto">
      <div className="pt-4 pb-5">
        <h1 className="text-2xl font-bold text-stone-800">Học tiếng Pháp</h1>
        <p className="text-sm text-stone-500 mt-1">Kịch bản thực tế cho cuộc sống ở NB</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-4 px-4">
        {CATEGORIES.map(cat => (
          <button key={cat}
            className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-stone-200 text-stone-600 hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors">
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {SCENARIOS.map(s => (
          <Link key={s.id} href={`/learn/${s.id}`}
            className="card p-4 hover:shadow-md transition-shadow active:scale-95 block">
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${s.color.replace('text-', 'bg-').split(' ')[0]}`}>
                {s.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-stone-800 text-sm">{s.title}</h3>
                  <span className={`chip text-xs ${s.color}`}>{s.category}</span>
                </div>
                <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                  {s.vocabulary.slice(0, 3).map(v => v.fr).join(' · ')}
                </p>
                <div className="flex gap-3 mt-2 text-xs text-stone-400">
                  <span>📝 {s.steps.length} bước</span>
                  <span>🗣 {s.dialogues.length} hội thoại</span>
                  <span>📖 {s.vocabulary.length} từ vựng</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
