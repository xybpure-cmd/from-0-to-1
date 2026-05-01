const examples = [
  { icon: '🔬', title: '观察现象', desc: '我最近观察到一个反复出现的现象，想知道背后原因。', text: '我最近观察到一个反复出现的现象，想知道背后原因。' },
  { icon: '🧠', title: '提出问题', desc: '我有一个直觉判断，想把它变成可验证的问题。', text: '我有一个直觉判断，想把它变成可验证的问题。' },
  { icon: '🧪', title: '设计验证', desc: '我想对一个观点做小型验证，看看是否成立。', text: '我想对一个观点做小型验证，看看是否成立。' }
];

export default function StarterExamples({ onPick }: { onPick: (v: string) => void }) {
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">{examples.map((e)=><button key={e.title} onClick={()=>onPick(e.text)} className="text-left rounded-xl border border-white/75 bg-white/90 p-3 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition"><div className="text-base">{e.icon}</div><div className="mt-1 text-xs font-semibold text-slate-700">{e.title}</div><div className="mt-1 text-xs text-slate-500 leading-5">{e.desc}</div></button>)}</div>;
}
