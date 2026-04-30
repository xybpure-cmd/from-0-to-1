import { ResearchStage } from '@/lib/types';
import { STAGE_ORDER } from '@/lib/stage';
const labels = ['现象描述','问题澄清','概念界定','变量识别','假设形成','验证设计','方案反思','草案生成'];
export default function StageProgress({ stage }: { stage: ResearchStage }) {
  const idx = STAGE_ORDER.indexOf(stage);
  const shown = STAGE_ORDER.slice(0,8);
  return <div className="grid grid-cols-4 md:grid-cols-8 gap-2">{shown.map((s,i)=><div key={s} className={`text-xs text-center py-2 rounded ${i<=idx?'bg-primary text-white':'bg-white border'}`}>{labels[i]}</div>)}</div>;
}
