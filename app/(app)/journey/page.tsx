'use client'
import { useState } from 'react'
import { DEFAULT_MILESTONES } from '@/lib/milestones'
import type { Milestone } from '@/types'
import { CheckCircle2, Circle } from 'lucide-react'

const PHASE_LABELS: Record<string, string> = {
  arrival: '✈️ Vừa đến',
  settlement: '🏠 Ổn định',
  integration: '🤝 Hòa nhập',
  employment: '💼 Việc làm',
}

export default function JourneyPage() {
  const [milestones, setMilestones] = useState<Milestone[]>(DEFAULT_MILESTONES)

  function toggle(id: string) {
    setMilestones(prev => prev.map(m =>
      m.id === id ? { ...m, completed: !m.completed, completed_at: !m.completed ? new Date().toISOString() : undefined } : m
    ))
  }

  const phases = ['arrival', 'settlement', 'integration', 'employment'] as const
  const total = milestones.length
  const done = milestones.filter(m => m.completed).length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="pt-4 pb-5">
        <h1 className="text-2xl font-bold text-stone-800">Hành trình định cư</h1>
        <p className="text-sm text-stone-500 mt-1">Theo dõi các cột mốc quan trọng</p>
      </div>

      {/* Progress */}
      <div className="card p-4 mb-6">
        <div className="flex justify-between items-end mb-2">
          <div>
            <div className="text-2xl font-bold text-stone-800">{pct}%</div>
            <div className="text-sm text-stone-500">hoàn thành ({done}/{total} cột mốc)</div>
          </div>
          <div className="text-3xl">{pct >= 100 ? '🎉' : pct >= 50 ? '🚀' : '🌱'}</div>
        </div>
        <div className="w-full bg-stone-100 rounded-full h-3">
          <div className="bg-[#C41E3A] h-3 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        {pct >= 100 && (
          <p className="text-sm text-green-700 font-medium mt-2">🍁 Chúc mừng! Bạn đã hoàn thành tất cả cột mốc!</p>
        )}
      </div>

      {/* Phases */}
      {phases.map(phase => {
        const items = milestones.filter(m => m.phase === phase)
        const phaseDone = items.filter(m => m.completed).length
        return (
          <div key={phase} className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-stone-600">{PHASE_LABELS[phase]}</h2>
              <span className="text-xs text-stone-400">{phaseDone}/{items.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {items.map(m => (
                <button key={m.id} onClick={() => toggle(m.id)}
                  className={`card p-3 flex items-center gap-3 text-left hover:shadow-md transition-all active:scale-95 w-full ${m.completed ? 'bg-green-50 border-green-200' : ''}`}>
                  {m.completed
                    ? <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                    : <Circle className="w-6 h-6 text-stone-300 flex-shrink-0" />
                  }
                  <div className="flex-1">
                    <div className={`text-sm font-semibold ${m.completed ? 'text-green-800 line-through' : 'text-stone-800'}`}>
                      {m.icon} {m.title}
                    </div>
                    <div className="text-xs text-stone-500">{m.subtitle}</div>
                    {m.completed && m.completed_at && (
                      <div className="text-xs text-green-600 mt-0.5">✓ {new Date(m.completed_at).toLocaleDateString('vi-VN')}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
