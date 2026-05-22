'use client'
import { useState, useRef } from 'react'
import { Mic, MicOff, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface SpeechInputProps {
  onTranscript: (text: string) => void
  label?: string
}

export default function SpeechInput({ onTranscript, label = 'Nhấn để nói' }: SpeechInputProps) {
  const [recording, setRecording] = useState(false)
  const [loading, setLoading] = useState(false)
  const mediaRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream, { mimeType: 'audio/webm' })
      chunksRef.current = []
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data) }
      mr.onstop = async () => {
        stream.getTracks().forEach(t => t.stop())
        setLoading(true)
        try {
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
          const fd = new FormData()
          fd.append('audio', blob, 'recording.webm')
          const res = await fetch('/api/transcribe', { method: 'POST', body: fd })
          const data = await res.json()
          if (data.text) onTranscript(data.text)
          else toast.error('Không nhận ra giọng nói. Thử lại nhé!')
        } catch {
          toast.error('Lỗi khi xử lý âm thanh.')
        } finally {
          setLoading(false)
        }
      }
      mr.start()
      mediaRef.current = mr
      setRecording(true)
    } catch {
      toast.error('Không thể truy cập microphone. Kiểm tra quyền trình duyệt.')
    }
  }

  function stopRecording() {
    mediaRef.current?.stop()
    setRecording(false)
  }

  function toggle() {
    if (recording) stopRecording()
    else startRecording()
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={toggle}
        disabled={loading}
        className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95 ${
          recording ? 'bg-red-500 animate-pulse' : 'bg-[#C41E3A] hover:bg-[#a31830]'
        } disabled:opacity-50`}
      >
        {loading ? (
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        ) : recording ? (
          <MicOff className="w-8 h-8 text-white" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
      </button>
      <p className="text-sm text-stone-500">
        {loading ? 'Đang xử lý...' : recording ? 'Đang ghi âm — nhấn để dừng' : label}
      </p>
    </div>
  )
}
