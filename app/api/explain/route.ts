import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { text } = await req.json()
  if (!text) return NextResponse.json({ error: 'Missing text' }, { status: 400 })

  const prompt = `You are a helpful assistant for Vietnamese immigrants in New Brunswick, Canada.

The user has received the following document/letter (in French or English):

---
${text}
---

Please analyze this document and return a JSON object with exactly these fields:
{
  "vi_explanation": "Clear explanation in Vietnamese of what this document means, who sent it, what action is required, and any important deadlines",
  "todo_items": ["Array of concrete action items the person needs to do, in Vietnamese"],
  "reply_template": "If a reply is needed, provide a French reply template they can use (or null if no reply needed)",
  "vocab": [{"vi": "Vietnamese term", "fr": "French term", "en": "English term"}]
}

Be practical, clear, and supportive. Highlight any urgent deadlines.`

  const msg = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 2048,
    messages: [{ role: 'user', content: prompt }],
  })

  const raw = (msg.content[0] as { type: string; text: string }).text
  const match = raw.match(/\{[\s\S]*\}/)
  if (!match) return NextResponse.json({ error: 'Failed to parse response' }, { status: 500 })

  return NextResponse.json(JSON.parse(match[0]))
}
