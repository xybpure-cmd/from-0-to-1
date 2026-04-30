'use client';
import { useState } from 'react';
import { Message, ResearchSession } from '@/lib/types';
import MessageBubble from './MessageBubble';
import StarterExamples from './StarterExamples';

export default function ChatPanel({ session, setSession, setRuntime }: { session: ResearchSession; setSession: (s: ResearchSession) => void; setRuntime: (m: { mode: 'mock' | 'api'; model: string | null } | null) => void }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const send = async () => {
    if (!input.trim()) return;
    setError('');
    setLoading(true);
    const user: Message = { id: crypto.randomUUID(), role: 'user', content: input };
    const newSession = { ...session, messages: [...session.messages, user] };
    setSession(newSession);
    setInput('');

    try {
      const res = await fetch('/api/agent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session: newSession, userMessage: user.content, notebook: newSession.notebook, stage: newSession.stage }) });
      if (!res.ok) throw new Error('请求失败');
      const data = await res.json();
      setRuntime({ mode: data.mode, model: data.model });
      const assistant: Message = { id: crypto.randomUUID(), role: 'assistant', content: data.reply, stage: data.stage, methodHint: data.methodHint, suggestedQuestions: data.suggestedQuestions };
      setSession({ ...newSession, messages: [...newSession.messages, assistant], stage: data.stage, notebook: { ...newSession.notebook, ...data.notebookPatch, nextSteps: data.nextActions || newSession.notebook.nextSteps }, updatedAt: new Date().toISOString() });
    } catch {
      setError('模型调用失败：请检查 API 配置，或切换到 Mock 演示模式。');
    } finally {
      setLoading(false);
    }
  };

  return <div className="bg-soft border rounded-xl p-4 flex flex-col h-[75vh]"><StarterExamples onPick={setInput} /><div className="flex-1 overflow-auto mt-3 space-y-3">{session.messages.length === 0 ? <div className="text-sm text-slate-500">从一个生活现象开始吧。</div> : session.messages.map((m) => <MessageBubble key={m.id} message={m} />)}</div>{error && <div className="text-red-600 text-xs">{error}</div>}<div className="mt-3 flex gap-2"><input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 border rounded-lg px-3 py-2 text-sm" placeholder="输入你的观察、观点或问题" /><button onClick={send} disabled={loading} className="bg-primary text-white rounded-lg px-4">{loading ? '思考中...' : '发送'}</button></div></div>;
}
