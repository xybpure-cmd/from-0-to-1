import { AgentResponse, ResearchNotebook, ResearchStage } from './types';
import { inferStage } from './stage';

export function mockAgent(userMessage: string, notebook: ResearchNotebook, stage: ResearchStage): AgentResponse {
  const nextStage = inferStage(userMessage, stage);
  const patch: Partial<ResearchNotebook> = { rawObservation: userMessage, phenomenon: notebook.phenomenon || userMessage };
  let reply = '你已经提出了一个可研究的现象。我们先不要急着解释原因，而是把现象描述得更清楚。';
  let methodHint = '先描述“谁、在什么条件下、发生了什么变化”。';
  const suggestedQuestions = ['这个现象在什么时间和场景最明显？', '你观察到的对象是谁？', '有没有相反或例外情况？'];
  if (/我觉得|我认为/.test(userMessage)) {
    reply = '这是一个观点，我们需要把它转化为可以观察或测量的事实问题。';
    patch.researchQuestion = notebook.researchQuestion || '在特定条件下，X 是否与 Y 变化相关？';
  }
  if (/影响|导致|提高|降低/.test(userMessage)) {
    reply = '你在讨论可能的因果关系，下一步是识别变量并定义测量方式。';
    methodHint = '区分自变量（可能原因）和因变量（结果），并设定可测量指标。';
    patch.independentVariables = [...new Set([...(notebook.independentVariables || []), '待定义自变量'])];
    patch.dependentVariables = [...new Set([...(notebook.dependentVariables || []), '待定义因变量'])];
  }
  if (/假设/.test(userMessage)) {
    reply = '很好，你开始提出假设了。请检查它是否具体、可检验、可证伪。';
    patch.hypotheses = [...notebook.hypotheses, { statement: userMessage, falsifiable: true }];
  }

  return { reply, stage: nextStage, notebookPatch: patch, suggestedQuestions: suggestedQuestions.slice(0,3), nextActions: ['补充场景细节', '明确变量定义', '提出可观察预测'], methodHint };
}
