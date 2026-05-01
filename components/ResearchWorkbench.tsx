import { ResearchNotebook } from '@/lib/types';
import NotebookCard from './NotebookCard';

export default function ResearchWorkbench({ notebook }: { notebook: ResearchNotebook }) {
  return <div className="grid grid-cols-1 gap-3">
    <NotebookCard title='研究主题' value={notebook.title} tint='indigo' />
    <NotebookCard title='观察到的现象' value={notebook.phenomenon} tint='cyan' />
    <NotebookCard title='初步问题' value={notebook.researchQuestion} tint='violet' />
    <NotebookCard title='关键概念' value={notebook.concepts} />
    <NotebookCard title='研究对象' value={notebook.researchObject} />
    <NotebookCard title='自变量' value={notebook.independentVariables} tint='cyan' />
    <NotebookCard title='因变量' value={notebook.dependentVariables} tint='indigo' />
    <NotebookCard title='可能机制' value={notebook.possibleMechanisms} />
    <NotebookCard title='研究假设' value={notebook.hypotheses.map(h=>h.statement)} tint='violet' />
    <NotebookCard title='可观察预测' value={notebook.predictions} />
    <NotebookCard title='验证方法' value={notebook.validationMethods} tint='cyan' />
    <NotebookCard title='所需证据' value={notebook.evidenceNeeded} />
    <NotebookCard title='可能混杂因素' value={notebook.confoundingVariables} />
    <NotebookCard title='伦理与安全提醒' value={notebook.risksAndEthics} />
    <NotebookCard title='下一步行动' value={notebook.nextSteps} tint='indigo' />
  </div>;
}
