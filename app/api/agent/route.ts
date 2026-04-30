import { z } from 'zod';
import { NextResponse } from 'next/server';
import { AGENT_SYSTEM_PROMPT } from '@/lib/agentPrompt';
import { mockAgent } from '@/lib/mockAgent';
import { AgentResponse, ResearchStage } from '@/lib/types';

const notebookSchema = z.object({
  title: z.string(), phenomenon: z.string(), rawObservation: z.string(), researchQuestion: z.string(), concepts: z.array(z.string()), researchObject: z.string(),
  independentVariables: z.array(z.string()), dependentVariables: z.array(z.string()), controlVariables: z.array(z.string()), confoundingVariables: z.array(z.string()),
  possibleMechanisms: z.array(z.string()), hypotheses: z.array(z.object({ statement: z.string(), falsifiable: z.boolean(), mechanism: z.string().optional() })),
  predictions: z.array(z.string()), validationMethods: z.array(z.string()), evidenceNeeded: z.array(z.string()), risksAndEthics: z.array(z.string()), limitations: z.array(z.string()), nextSteps: z.array(z.string())
});

const schema = z.object({ session: z.any(), userMessage: z.string().min(1), notebook: notebookSchema, stage: z.string() });
const outSchema = z.object({ reply: z.string(), stage: z.string(), notebookPatch: z.record(z.any()), suggestedQuestions: z.array(z.string()).min(2).max(3), nextActions: z.array(z.string()).min(1), methodHint: z.string(), mode: z.enum(['mock', 'api']), model: z.string().nullable() });

export async function POST(req: Request) {
  try {
    const data = schema.parse(await req.json());
    const useMock = process.env.NEXT_PUBLIC_MOCK_MODE === 'true' || !process.env.OPENAI_API_KEY;
    let output: AgentResponse;

    if (useMock) {
      output = { ...mockAgent(data.userMessage, data.notebook, data.stage as ResearchStage), mode: 'mock', model: null };
    } else {
      const base = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const r = await fetch(`${base}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        body: JSON.stringify({ model, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: AGENT_SYSTEM_PROMPT }, { role: 'user', content: JSON.stringify(data) }] })
      });
      if (!r.ok) throw new Error(`Model API failed: ${r.status}`);
      const j = await r.json();
      const parsedContent = JSON.parse(j.choices?.[0]?.message?.content || '{}');
      output = { ...parsedContent, mode: 'api', model };
    }

    return NextResponse.json(outSchema.parse(output));
  } catch {
    return NextResponse.json({ error: 'Invalid request or agent failure' }, { status: 400 });
  }
}
