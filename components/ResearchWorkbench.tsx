import { ResearchNotebook } from '@/lib/types';
import NotebookCard from './NotebookCard';

export default function ResearchWorkbench({ notebook }: { notebook: ResearchNotebook }) { return <div className="grid grid-cols-1 gap-3"> 
<NotebookCard title='研究主题' value={notebook.title} /><NotebookCard title='观察到的现象' value={notebook.phenomenon} /><NotebookCard title='初步问题' value={notebook.researchQuestion} /><NotebookCard title='关键概念' value={notebook.concepts} /><NotebookCard title='研究对象' value={notebook.researchObject} /><NotebookCard title='自变量' value={notebook.independentVariables} /><NotebookCard title='因变量' value={notebook.dependentVariables} /><NotebookCard title='可能机制' value={notebook.possibleMechanisms} /><NotebookCard title='研究假设' value={notebook.hypotheses.map(h=>h.statement)} /><NotebookCard title='可观察预测' value={notebook.predictions} /><NotebookCard title='验证方法' value={notebook.validationMethods} /><NotebookCard title='所需证据' value={notebook.evidenceNeeded} /><NotebookCard title='可能混杂因素' value={notebook.confoundingVariables} /><NotebookCard title='伦理与安全提醒' value={notebook.risksAndEthics} /><NotebookCard title='下一步行动' value={notebook.nextSteps} />
</div>; }
