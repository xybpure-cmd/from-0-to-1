import { ResearchStage } from './types';

export const STAGE_LABELS: Record<ResearchStage, string> = {
  intake: '现象描述', phenomenon_refinement: '问题澄清', question_framing: '概念界定', concept_clarification: '变量识别',
  variable_identification: '假设形成', hypothesis_generation: '验证设计', prediction_generation: '方案反思', validation_design: '草案生成', critique_revision: '方案反思', draft_generation: '草案生成'
};

export const STAGE_ORDER: ResearchStage[] = ['intake','phenomenon_refinement','question_framing','concept_clarification','variable_identification','hypothesis_generation','prediction_generation','validation_design','critique_revision','draft_generation'];

export const inferStage = (text: string, current: ResearchStage): ResearchStage => {
  if (/假设/.test(text)) return 'hypothesis_generation';
  if (/影响|导致|提高|降低/.test(text)) return 'variable_identification';
  if (/验证|实验|样本|对照|调查/.test(text)) return 'validation_design';
  if (current === 'intake') return 'phenomenon_refinement';
  return current;
};
