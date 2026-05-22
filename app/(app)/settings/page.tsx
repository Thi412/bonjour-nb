'use client'
import { useState } from 'react'
import { User, Globe, Key, Info, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

const CITIES = ['Fredericton', 'Moncton', 'Saint John', 'Dieppe', 'Miramichi', 'Bathurst', 'Edmundston', 'Autre']
const LEVELS = ['A1', 'A2', 'B1', 'B2']

export default function SettingsPage() {
  const [city, setCity] = useState('Fredericton')
  const [level, setLevel] = useState('A2')
  const [apiKey, setApiKey] = useState('')

  function save() {
    toast.success('Đã lưu cài đặt!')
  }

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="pt-4 pb-5">
        <h1 className="text-2xl font-bold text-stone-800">Cài đặt</h1>
      </div>

      <div className="flex flex-col gap-4">
        {/* Profile */}
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-4 h-4 text-stone-500" />
            <h2 className="text-sm font-semibold text-stone-700">Hồ sơ của bạn</h2>
          </div>
          <div className="mb-3">
            <label className="text-xs text-stone-500 block mb-1">Thành phố</label>
            <select value={city} onChange={e => setCity(e.target.value)}
              className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#C41E3A]">
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-stone-500 block mb-1">Trình độ tiếng Pháp</label>
            <div className="flex gap-2">
              {LEVELS.map(l => (
                <button key={l} onClick={() => setLevel(l)}
                  className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-all ${level === l ? 'bg-[#C41E3A] text-white border-[#C41E3A]' : 'border-stone-300 text-stone-600'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* API Key */}
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="text-sm font-semibold text-stone-700">API Key tùy chỉnh</h2>
          </div>
          <p className="text-xs text-stone-500 mb-2">Nếu bạn có API key riêng (Anthropic, ElevenLabs...)</p>
          <input
            type="password" value={apiKey} onChange={e => setApiKey(e.target.value)}
            placeholder="sk-ant-..."
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#C41E3A]"
          />
        </div>

        {/* About */}
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-stone-500" />
            <h2 className="text-sm font-semibold text-stone-700">Về ứng dụng</h2>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { label: 'Phiên bản', value: '1.0.0' },
              { label: 'Được tạo bởi', value: 'Cộng đồng Việt NB 🍁' },
              { label: 'Dữ liệu nguồn', value: 'gnb.ca / canada.ca' },
            ].map(item => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-stone-500">{item.label}</span>
                <span className="text-stone-800 font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <button onClick={save} className="w-full btn-red">Lưu cài đặt</button>

        <p className="text-xs text-center text-stone-400">
          🍁 Bonjour NB — Dành cho cộng đồng người Việt tại New Brunswick, Canada
        </p>
      </div>
    </div>
  )
}
