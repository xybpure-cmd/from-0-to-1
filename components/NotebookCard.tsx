type CardTint = 'indigo' | 'cyan' | 'violet';

const tintMap: Record<CardTint, { line: string; card: string }> = {
  indigo: { line: 'from-indigo-400 to-blue-500', card: 'bg-indigo-50/45' },
  cyan: { line: 'from-cyan-400 to-sky-500', card: 'bg-cyan-50/45' },
  violet: { line: 'from-violet-400 to-indigo-500', card: 'bg-violet-50/45' }
};

export default function NotebookCard({ title, value, tint }: { title: string; value: string | string[]; tint?: CardTint }) {
  const empty = Array.isArray(value) ? value.length === 0 : !value;
  const tone = tint ? tintMap[tint] : { line: 'from-slate-300 to-slate-400', card: 'bg-white/90' };
  return <div className={`rounded-2xl border border-white/80 p-3.5 shadow-[0_6px_18px_rgba(100,122,198,0.1)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(100,122,198,0.14)] ${tone.card}`}><h4 className="font-semibold text-sm text-slate-700 flex items-center gap-2"><span className={`inline-block w-1.5 h-5 rounded-full bg-gradient-to-b ${tone.line}`} />{title}</h4><div className={`text-sm mt-2 leading-6 ${empty ? 'text-slate-300' : 'text-slate-700'}`}>{empty ? '尚未形成' : Array.isArray(value) ? value.join('；') : value}</div></div>;
}
