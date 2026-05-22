'use client'
import Link from 'next/link'
import { AlertTriangle, BookOpen, FileText, Map, Mic, Settings } from 'lucide-react'

const QUICK_LINKS = [
  { href: '/learn',     icon: BookOpen,     label: 'Học tiếng Pháp', desc: 'Kịch bản thực tế', color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { href: '/say',       icon: Mic,          label: 'Luyện nói',      desc: 'Phát âm & hội thoại', color: 'bg-purple-50', iconColor: 'text-purple-600' },
  { href: '/docs',      icon: FileText,     label: 'Giải thích giấy tờ', desc: 'Dịch & phân tích', color: 'bg-green-50', iconColor: 'text-green-600' },
  { href: '/journey',   icon: Map,          label: 'Hành trình định cư', desc: 'Cột mốc quan trọng', color: 'bg-amber-50', iconColor: 'text-amber-600' },
]

export default function HomePage() {
  return (
    <div className="p-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between pt-4 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍁</span>
            <h1 className="text-xl font-bold text-stone-800">Bonjour NB</h1>
          </div>
          <p className="text-sm text-stone-500 mt-0.5">Chào mừng đến New Brunswick!</p>
        </div>
        <Link href="/settings" className="w-9 h-9 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200">
          <Settings className="w-4 h-4 text-stone-600" />
        </Link>
      </div>

      {/* Emergency Banner */}
      <Link href="/emergency"
        className="block w-full bg-[#C41E3A] text-white rounded-2xl p-4 mb-5 hover:bg-[#a31830] transition-colors active:scale-95">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-7 h-7 flex-shrink-0" />
          <div>
            <div className="font-bold text-base">Tình huống khẩn cấp</div>
            <div className="text-red-200 text-sm">Câu cần nói ngay — 911 / 811</div>
          </div>
          <div className="ml-auto text-2xl">→</div>
        </div>
      </Link>

      {/* Quick links */}
      <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">Tính năng chính</h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {QUICK_LINKS.map(({ href, icon: Icon, label, desc, color, iconColor }) => (
          <Link key={href} href={href}
            className={`card p-4 hover:shadow-md transition-shadow active:scale-95 block ${color}`}>
            <Icon className={`w-6 h-6 mb-2 ${iconColor}`} />
            <div className="font-semibold text-sm text-stone-800 leading-tight">{label}</div>
            <div className="text-xs text-stone-500 mt-0.5">{desc}</div>
          </Link>
        ))}
      </div>

      {/* Tip of the day */}
      <div className="card p-4 border-l-4 border-[#C41E3A]">
        <div className="text-xs font-semibold text-[#C41E3A] uppercase tracking-wider mb-1">Mẹo hôm nay</div>
        <p className="text-sm text-stone-700">
          Tại NB bạn có quyền được phục vụ bằng tiếng Pháp ở tất cả dịch vụ chính phủ liên bang.
          Hãy nói <strong>«&nbsp;En français, s'il vous plaît.&nbsp;»</strong> nếu cần!
        </p>
      </div>
    </div>
  )
}
