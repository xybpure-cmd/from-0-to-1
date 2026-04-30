import { z } from 'zod';
import { NextResponse } from 'next/server';
import { AGENT_SYSTEM_PROMPT } from '@/lib/agentPrompt';
import { mockAgent } from '@/lib/mockAgent';
import { AgentResponse, ResearchStage } from '@/lib/types';

const schema = z.object({ session: z.any(), userMessage: z.string().min(1), notebook: z.any(), stage: z.string() });
const outSchema = z.object({ reply: z.string(), stage: z.string(), notebookPatch: z.record(z.any()), suggestedQuestions: z.array(z.string()), nextActions: z.array(z.string()), methodHint: z.string() });

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());
    const mockMode = process.env.NEXT_PUBLIC_MOCK_MODE === 'true' || !process.env.OPENAI_API_KEY;
    let output: AgentResponse;
    if (mockMode) output = mockAgent(data.userMessage, data.notebook, data.stage as ResearchStage);
    else {
      const base = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const r = await fetch(`${base}/chat/completions`, { method: 'POST', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, body: JSON.stringify({ model, response_format: { type: 'json_object' }, messages: [{ role:'system', content: AGENT_SYSTEM_PROMPT }, { role:'user', content: JSON.stringify(data) }] }) });
      const j = await r.json();
      output = JSON.parse(j.choices?.[0]?.message?.content || '{}');
    }
    const parsed = outSchema.parse(output);
    return NextResponse.json(parsed);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request or agent failure' }, { status: 400 });
  }
}
