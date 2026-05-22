'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Mic, AlertTriangle, FileText, Map } from 'lucide-react'

const NAV = [
  { href: '/learn',     icon: BookOpen,      label: 'Học' },
  { href: '/say',       icon: Mic,           label: 'Nói' },
  { href: '/emergency', icon: AlertTriangle,  label: 'Khẩn' },
  { href: '/docs',      icon: FileText,       label: 'Giấy tờ' },
  { href: '/journey',   icon: Map,            label: 'Hành trình' },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      <main className="flex-1 pb-20 overflow-y-auto">{children}</main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-100 safe-bottom">
        <div className="flex">
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = path === href || path.startsWith(href + '/')
            return (
              <Link key={href} href={href}
                className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-[10px] font-medium transition-colors ${
                  active ? 'text-[#C41E3A]' : 'text-stone-400 hover:text-stone-600'
                }`}>
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5px]' : ''}`} />
                {label}
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
