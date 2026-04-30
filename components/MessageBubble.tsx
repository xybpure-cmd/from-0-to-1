import { Message } from '@/lib/types';
import MethodHintBox from './MethodHintBox';

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return <div className={`rounded-xl p-3 ${isUser ? 'bg-primary text-white ml-8' : 'bg-white border mr-8'}`}>
    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
    {!isUser && <div className="mt-2 space-y-2"><div className="text-xs text-slate-500">当前阶段：{message.stage}</div><MethodHintBox hint={message.methodHint} />{!!message.suggestedQuestions?.length && <ul className="text-xs list-disc pl-4">{message.suggestedQuestions.map((q) => <li key={q}>{q}</li>)}</ul>}</div>}
  </div>;
}
