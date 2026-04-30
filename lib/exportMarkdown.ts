import { ResearchNotebook } from './types';

const list = (v: string[]) => (v.length ? v.map((x) => `- ${x}`).join('\n') : '尚未形成');
export const exportNotebookMarkdown = (n: ResearchNotebook) => `# 研究假设与验证方案草案

## 研究主题
${n.title || '尚未形成'}

## 观察到的现象
${n.phenomenon || n.rawObservation || '尚未形成'}

## 初步研究问题
${n.researchQuestion || '尚未形成'}

## 关键概念
${list(n.concepts)}

## 研究对象
${n.researchObject || '尚未形成'}

## 变量分析
- 自变量：${n.independentVariables.join('，') || '尚未形成'}
- 因变量：${n.dependentVariables.join('，') || '尚未形成'}
- 控制变量：${n.controlVariables.join('，') || '尚未形成'}

## 研究假设
${n.hypotheses.length ? n.hypotheses.map((h) => `- ${h.statement}`).join('\n') : '尚未形成'}

## 可观察预测
${list(n.predictions)}

## 验证方案
${list(n.validationMethods)}

## 所需证据
${list(n.evidenceNeeded)}

## 可能混杂因素
${list(n.confoundingVariables)}

## 伦理与安全
${list(n.risksAndEthics)}

## 局限性
${list(n.limitations)}

## 下一步行动
${list(n.nextSteps)}\n`;
