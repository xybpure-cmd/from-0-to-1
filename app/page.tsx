'use client';
import { useEffect, useState } from 'react';
import ChatPanel from '@/components/ChatPanel';
import StageProgress from '@/components/StageProgress';
import ResearchWorkbench from '@/components/ResearchWorkbench';
import ExportButton from '@/components/ExportButton';
import { exportNotebookMarkdown } from '@/lib/exportMarkdown';
import { ResearchSession } from '@/lib/types';

const initial: ResearchSession = { id: 'local-session', stage: 'intake', updatedAt: new Date().toISOString(), messages: [], notebook: { title:'',phenomenon:'',rawObservation:'',researchQuestion:'',concepts:[],researchObject:'',independentVariables:[],dependentVariables:[],controlVariables:[],confoundingVariables:[],possibleMechanisms:[],hypotheses:[],predictions:[],validationMethods:[],evidenceNeeded:[],risksAndEthics:[],limitations:[],nextSteps:[] } };

export default function Page(){ const [session,setSession]=useState(initial);
useEffect(()=>{const raw=localStorage.getItem('smm-session'); if(raw) setSession(JSON.parse(raw));},[]);
useEffect(()=>{localStorage.setItem('smm-session',JSON.stringify(session));},[session]);
const onExport=()=>{const md=exportNotebookMarkdown(session.notebook); const blob=new Blob([md],{type:'text/markdown;charset=utf-8'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='research-draft.md'; a.click(); URL.revokeObjectURL(url);};
return <main className="max-w-7xl mx-auto px-4 py-6 md:px-6 lg:px-8 space-y-5"><div className='rounded-2xl border border-white/60 bg-white/65 backdrop-blur-sm shadow-[0_8px_30px_rgba(95,131,199,0.15)] p-5 md:p-6'><div className='flex flex-col gap-4 md:flex-row md:justify-between md:items-start'><div><h1 className='text-2xl md:text-3xl font-bold text-slate-800 tracking-tight'>Scientific Method Mentor</h1><p className='text-sm md:text-base text-slate-600 mt-2'>从生活现象出发，像科学家一样提出假设与验证方案。</p></div><div className='flex gap-2 self-start'><button onClick={()=>setSession({...initial,id:crypto.randomUUID()})} className='rounded-xl border border-sky-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-sky-50'>清空会话</button><ExportButton onExport={onExport} /></div></div></div><StageProgress stage={session.stage} /><div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5"><ChatPanel session={session} setSession={setSession} /><div className="h-[75vh] overflow-auto rounded-2xl border border-white/70 bg-white/55 backdrop-blur-sm p-3 md:p-4 shadow-[0_8px_30px_rgba(96,106,194,0.12)]"><ResearchWorkbench notebook={session.notebook} /></div></div></main>; }
