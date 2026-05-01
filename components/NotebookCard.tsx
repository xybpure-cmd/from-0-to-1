export default function NotebookCard({ title, value }: { title: string; value: string | string[] }) {
  const empty = Array.isArray(value) ? value.length === 0 : !value;
  return <div className="rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-[0_6px_18px_rgba(100,122,198,0.1)]"><h4 className="font-semibold text-sm text-slate-700 flex items-center gap-2"><span className="inline-block w-1.5 h-5 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500" />{title}</h4><div className={`text-sm mt-2 leading-6 ${empty ? 'text-slate-400' : 'text-slate-700 bg-indigo-50/55 rounded-lg px-2.5 py-1.5'}`}>{empty ? '尚未形成' : Array.isArray(value) ? value.join('；') : value}</div></div>;
}
