export type ResearchStage =
  | 'intake'
  | 'phenomenon_refinement'
  | 'question_framing'
  | 'concept_clarification'
  | 'variable_identification'
  | 'hypothesis_generation'
  | 'prediction_generation'
  | 'validation_design'
  | 'critique_revision'
  | 'draft_generation';

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  stage?: ResearchStage;
  methodHint?: string;
  suggestedQuestions?: string[];
};

export type Hypothesis = { statement: string; falsifiable: boolean; mechanism?: string };
export type VariableSet = { independent: string[]; dependent: string[]; control: string[]; confounding: string[] };
export type ValidationPlan = { methods: string[]; sampleIdea?: string; measurementIdea?: string; ethics?: string };

export type ResearchNotebook = {
  title: string;
  phenomenon: string;
  rawObservation: string;
  researchQuestion: string;
  concepts: string[];
  researchObject: string;
  independentVariables: string[];
  dependentVariables: string[];
  controlVariables: string[];
  confoundingVariables: string[];
  possibleMechanisms: string[];
  hypotheses: Hypothesis[];
  predictions: string[];
  validationMethods: string[];
  evidenceNeeded: string[];
  risksAndEthics: string[];
  limitations: string[];
  nextSteps: string[];
};

export type ResearchSession = { id: string; messages: Message[]; notebook: ResearchNotebook; stage: ResearchStage; updatedAt: string };

export type AgentResponse = {
  reply: string;
  stage: ResearchStage;
  notebookPatch: Partial<ResearchNotebook>;
  suggestedQuestions: string[];
  nextActions: string[];
  methodHint: string;
  mode: 'mock' | 'api';
  model: string | null;
};
