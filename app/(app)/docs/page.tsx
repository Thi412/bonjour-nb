'use client'
import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FileText, Loader2, ClipboardCopy, CheckCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import type { DocumentResult } from '@/types'

export default function DocsPage() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<DocumentResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const onDrop = useCallback((files: File[]) => {
    const file = files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => setText(e.target?.result as string)
    reader.readAsText(file, 'utf-8')
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'text/plain': ['.txt'] }, maxFiles: 1,
  })

  async function analyze() {
    if (!text.trim()) { toast.error('Vui lòng nhập nội dung giấy tờ.'); return }
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const data = await res.json()
      setResult(data)
    } catch {
      toast.error('Lỗi phân tích. Thử lại nhé!')
    } finally {
      setLoading(false)
    }
  }

  function copyReply() {
    if (!result?.reply_template) return
    navigator.clipboard.writeText(result.reply_template)
    setCopied(true)
    toast.success('Đã copy mẫu trả lời!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="pt-4 pb-5">
        <h1 className="text-2xl font-bold text-stone-800">Giải thích giấy tờ</h1>
        <p className="text-sm text-stone-500 mt-1">Dán nội dung thư/giấy tờ để Claude giải thích bằng tiếng Việt</p>
      </div>

      {/* Drop zone */}
      <div {...getRootProps()} className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-colors mb-3 ${isDragActive ? 'border-[#C41E3A] bg-red-50' : 'border-stone-300 hover:border-stone-400'}`}>
        <input {...getInputProps()} />
        <FileText className="w-8 h-8 mx-auto text-stone-400 mb-2" />
        <p className="text-sm text-stone-500">{isDragActive ? 'Thả file vào đây...' : 'Kéo thả file .txt hoặc nhập thủ công bên dưới'}</p>
      </div>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Dán nội dung thư / giấy tờ vào đây...&#10;&#10;Ví dụ: thư từ Service NB, Medicare, trường học, chủ nhà..."
        className="w-full h-36 border border-stone-300 rounded-xl p-3 text-sm resize-none focus:outline-none focus:border-[#C41E3A] mb-3"
      />

      <button onClick={analyze} disabled={loading || !text.trim()} className="w-full btn-red mb-6">
        {loading ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Đang phân tích...</span> : '🤖 Phân tích với Claude'}
      </button>

      {/* Results */}
      {result && (
        <div className="flex flex-col gap-4">
          {/* Explanation */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold text-stone-700 mb-2">📄 Giải thích</h3>
            <p className="text-sm text-stone-700 leading-relaxed">{result.vi_explanation}</p>
          </div>

          {/* Todo */}
          {result.todo_items?.length > 0 && (
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-stone-700 mb-2">✅ Việc cần làm</h3>
              {result.todo_items.map((item, i) => (
                <div key={i} className="flex items-start gap-2 mb-2">
                  <span className="w-5 h-5 rounded-full bg-[#C41E3A] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                  <p className="text-sm text-stone-700">{item}</p>
                </div>
              ))}
            </div>
          )}

          {/* Reply template */}
          {result.reply_template && (
            <div className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-stone-700">✉️ Mẫu trả lời (tiếng Pháp)</h3>
                <button onClick={copyReply} className="flex items-center gap-1 text-xs text-[#C41E3A] hover:underline">
                  {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <ClipboardCopy className="w-3.5 h-3.5" />}
                  {copied ? 'Đã copy!' : 'Copy'}
                </button>
              </div>
              <pre className="text-xs text-stone-700 whitespace-pre-wrap font-sans bg-stone-50 rounded-lg p-3">{result.reply_template}</pre>
            </div>
          )}

          {/* Vocab */}
          {result.vocab?.length > 0 && (
            <div className="card p-4">
              <h3 className="text-sm font-semibold text-stone-700 mb-2">📖 Từ vựng trong tài liệu</h3>
              <div className="flex flex-col gap-2">
                {result.vocab.map((v, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="font-medium text-stone-800">{v.fr}</span>
                    <span className="text-stone-500">{v.vi}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
