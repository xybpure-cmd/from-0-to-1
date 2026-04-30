'use client';
import { useEffect, useState } from 'react';
import ChatPanel from '@/components/ChatPanel';
import StageProgress from '@/components/StageProgress';
import ResearchWorkbench from '@/components/ResearchWorkbench';
import ExportButton from '@/components/ExportButton';
import { exportNotebookMarkdown } from '@/lib/exportMarkdown';
import { ResearchSession } from '@/lib/types';

const initial: ResearchSession = { id: 'local-session', stage: 'intake', updatedAt: new Date().toISOString(), messages: [], notebook: { title: '', phenomenon: '', rawObservation: '', researchQuestion: '', concepts: [], researchObject: '', independentVariables: [], dependentVariables: [], controlVariables: [], confoundingVariables: [], possibleMechanisms: [], hypotheses: [], predictions: [], validationMethods: [], evidenceNeeded: [], risksAndEthics: [], limitations: [], nextSteps: [] } };

export default function Page() {
  const [session, setSession] = useState(initial);
  const [runtime, setRuntime] = useState<{ mode: 'mock' | 'api'; model: string | null } | null>(null);

  useEffect(() => { const raw = localStorage.getItem('smm-session'); if (raw) setSession(JSON.parse(raw)); }, []);
  useEffect(() => { localStorage.setItem('smm-session', JSON.stringify(session)); }, [session]);

  const onExport = () => {
    const md = exportNotebookMarkdown(session.notebook);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'research-draft.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return <main className="max-w-7xl mx-auto p-4 space-y-4"><div className="flex justify-between items-center"><h1 className="text-2xl font-bold text-primary">Scientific Method Mentor</h1><div className="flex gap-2"><button onClick={() => { setSession({ ...initial, id: crypto.randomUUID() }); setRuntime(null); }} className="border rounded-lg px-3 py-2 text-sm">清空会话</button><ExportButton onExport={onExport} /></div></div><div className="bg-white border rounded-lg px-3 py-2 text-sm">{runtime?.mode === 'api' ? <>当前模式：真实模型 ｜ 当前模型：{runtime.model}</> : <>当前模式：Mock 演示模式</>}</div><StageProgress stage={session.stage} /><div className="grid grid-cols-1 lg:grid-cols-2 gap-4"><ChatPanel session={session} setSession={setSession} setRuntime={setRuntime} /><div className="h-[75vh] overflow-auto"><ResearchWorkbench notebook={session.notebook} /></div></div></main>;
}
