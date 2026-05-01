import { Message } from '@/lib/types';
import MethodHintBox from './MethodHintBox';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return <div className={`rounded-2xl p-3.5 md:p-4 shadow-sm ${isUser ? 'bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 text-white ml-8 shadow-[0_10px_24px_rgba(74,109,243,0.35)]' : 'bg-white/95 border border-slate-100 mr-8 shadow-[0_8px_20px_rgba(111,125,182,0.08)]'}`}>
    <div className="text-sm whitespace-pre-wrap leading-6">{message.content}</div>
    {!isUser && <div className="mt-3 space-y-2"><div className="flex flex-wrap gap-2 text-xs"><span className="rounded-full px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100">当前阶段</span><span className="rounded-full px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100">方法提示</span><span className="rounded-full px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-100">引导问题</span></div><div className="text-xs text-slate-500">{message.stage || 'intake'}</div><MethodHintBox hint={message.methodHint} />{!!message.suggestedQuestions?.length && <ul className="text-xs list-disc pl-4 text-slate-600 space-y-1">{message.suggestedQuestions.map((q) => <li key={q}>{q}</li>)}</ul>}</div>}
  </div>;
}
