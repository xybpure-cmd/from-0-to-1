import { ResearchStage } from '@/lib/types';
import { STAGE_ORDER } from '@/lib/stage';
const labels = ['现象描述','问题澄清','概念界定','变量识别','假设形成','验证设计','方案反思','草案生成'];
export default function StageProgress({ stage }: { stage: ResearchStage }) {
  const idx = STAGE_ORDER.indexOf(stage);
  const shown = STAGE_ORDER.slice(0,8);
  return <div className="rounded-2xl border border-white/65 bg-white/65 backdrop-blur-sm p-4 shadow-[0_8px_24px_rgba(105,116,193,0.12)]"><div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">{shown.map((s,i)=>{const active=i<=idx; return <div key={s} className='relative flex flex-col items-center text-center'><div className={`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center border ${active?'bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white border-transparent shadow-[0_6px_14px_rgba(84,108,246,0.35)]':'bg-slate-100 text-slate-400 border-slate-200'}`}>{i+1}</div>{i<shown.length-1&&<span className={`hidden lg:block absolute top-4 left-[60%] w-[80%] h-[2px] ${i<idx?'bg-gradient-to-r from-indigo-400 to-cyan-400':'bg-slate-200'}`} />}<span className={`mt-2 text-[11px] leading-4 px-2 py-1 rounded-full ${active?'bg-indigo-50 text-indigo-700':'bg-slate-100 text-slate-500'}`}>{labels[i]}</span></div>;})}</div></div>;
}
