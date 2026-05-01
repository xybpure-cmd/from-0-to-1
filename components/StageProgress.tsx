import { ResearchStage } from '@/lib/types';
import { STAGE_ORDER } from '@/lib/stage';
const labels = ['现象描述','问题澄清','概念界定','变量识别','假设形成','验证设计','方案反思','草案生成'];
export default function StageProgress({ stage }: { stage: ResearchStage }) {
  const idx = STAGE_ORDER.indexOf(stage);
  const shown = STAGE_ORDER.slice(0,8);
  return <div className="rounded-2xl border border-white/70 bg-white/65 backdrop-blur-sm shadow-[0_8px_24px_rgba(105,116,193,0.12)] p-3"><div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">{shown.map((s,i)=><div key={s} className={`text-xs text-center py-2.5 rounded-full border transition ${i<=idx?'bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 text-white border-transparent shadow-[0_8px_16px_rgba(84,108,246,0.3)]':'bg-sky-50/70 text-slate-500 border-sky-100'}`}>{labels[i]}</div>)}</div></div>;
}
