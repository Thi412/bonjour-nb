import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const audio = formData.get('audio') as File
  if (!audio) return NextResponse.json({ error: 'No audio file' }, { status: 400 })

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'OpenAI not configured' }, { status: 503 })

  const fd = new FormData()
  fd.append('file', audio, 'audio.webm')
  fd.append('model', 'whisper-1')
  fd.append('language', 'fr') // Transcribe French

  const res = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}` },
    body: fd,
  })

  if (!res.ok) return NextResponse.json({ error: 'Transcription failed' }, { status: 500 })

  const data = await res.json()
  return NextResponse.json({ text: data.text })
}
