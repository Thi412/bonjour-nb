import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { scenario, userLevel, situation } = await req.json()
  if (!scenario) return NextResponse.json({ error: 'Missing scenario' }, { status: 400 })

  const prompt = `You are a French language coach helping a Vietnamese immigrant in New Brunswick, Canada.

Generate a realistic, practical conversation script for the following situation:
- Scenario: ${scenario.title}
- User's French level: ${userLevel || 'A2'}
- Specific situation: ${situation || 'general interaction'}

Return a JSON object with exactly these fields:
{
  "fr": "Full conversation script in French (both roles clearly labeled as Agent: and Moi:)",
  "en": "Complete English translation of the script",
  "vi": "Complete Vietnamese translation of the script"
}

Keep French simple and appropriate for ${userLevel || 'A2'} level. Make it realistic and useful for daily NB life.`

  const msg = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  })

  const raw = (msg.content[0] as { type: string; text: string }).text
  const match = raw.match(/\{[\s\S]*\}/)
  if (!match) return NextResponse.json({ error: 'Failed to parse script' }, { status: 500 })

  return NextResponse.json(JSON.parse(match[0]))
}
