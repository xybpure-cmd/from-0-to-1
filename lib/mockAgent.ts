import { AgentResponse, ResearchNotebook, ResearchStage } from './types';
import { inferStage } from './stage';

const uniq = (arr: string[]) => [...new Set(arr)];

function seatTopic(userMessage: string, notebook: ResearchNotebook): AgentResponse {
  const patch: Partial<ResearchNotebook> = {
    researchObject: /我们班|本班/.test(userMessage) ? '我们班上的同学' : notebook.researchObject,
    phenomenon: '班级中坐前排的学生成绩似乎更好',
    researchQuestion: '座位位置是否与学生成绩存在关系，学习动机是否可能影响这种关系',
    independentVariables: uniq([...(notebook.independentVariables || []), '座位位置']),
    dependentVariables: uniq([...(notebook.dependentVariables || []), '学生成绩']),
    confoundingVariables: uniq([...(notebook.confoundingVariables || []), '原有成绩基础', '学习动机', '教师关注', '座位是否自主选择']),
    limitations: uniq([...(notebook.limitations || []), '样本范围较小，结论主要适用于本班，不能直接推广到所有学生']),
    risksAndEthics: uniq([...(notebook.risksAndEthics || []), '涉及同学成绩和问卷信息，需要匿名处理，避免公开个人成绩'])
  };

  return {
    stage: 'concept_clarification',
    methodHint: '先把概念“可测量化”：前排定义、成绩指标、动机量表，再决定收集哪些数据。',
    reply:
      '很好，你已经把研究对象收窄到班级同学，这让研究更可执行。需要提醒的是，“前排成绩更好”目前只是相关现象，不一定是座位导致成绩提高；也可能是高动机学生主动坐前排，或教师更关注前排。建议你先界定三个概念：前排的空间定义（如前三排/距讲台距离）、成绩指标（单次/多次平均）、学习动机指标（课堂参与、作业投入、学习价值认同）。之后可做一个小型班级研究：记录座位与最近几次成绩，并用简短问卷测量学习动机。这样你就能初步判断相关关系，并评估学习动机的作用。这个方向非常好，已经接近可实施方案。',
    suggestedQuestions: ['你准备聚焦哪一门学科的成绩？', '你们班座位是自由选择还是老师安排？', '学习动机你打算用哪些可观察指标衡量？'],
    nextActions: ['先写出“前排、成绩、学习动机”三个操作性定义，并列出可采集的数据字段。'],
    notebookPatch: patch
  };
}

function lightInsectTopic(userMessage: string, notebook: ResearchNotebook): AgentResponse {
  return {
    stage: 'variable_identification',
    methodHint: '优先考虑“可比较”设计：同时间段不同光照点位，记录昆虫数量并控制天气。',
    reply:
      '你提出的是很典型的生态行为研究主题。关键科学问题是：光照强度与昆虫聚集是相关还是因果？除了亮度，还可能受温度、湿度、植被和灯光色温影响。建议把研究范围缩小到固定小区、固定时段（如20:00-22:00），并明确“昆虫聚集”的测量方式（每10分钟计数、诱虫板数量等）。你已经抓住了一个可检验的问题，下一步只要把变量定义清楚就能进入验证设计。',
    suggestedQuestions: ['你打算如何量化“灯光越亮”？照度计还是分级评分？', '昆虫数量准备按什么单位记录（每10分钟/每盏灯）？', '你是否能同步记录温湿度或天气作为控制变量？'],
    nextActions: ['制作一张观测表：点位、时间、照度、昆虫计数、天气/温湿度。'],
    notebookPatch: {
      phenomenon: '夜间小区灯光较亮区域昆虫聚集似乎更多',
      researchQuestion: '光照强度是否影响昆虫聚集数量',
      independentVariables: uniq([...(notebook.independentVariables || []), '光照强度']),
      dependentVariables: uniq([...(notebook.dependentVariables || []), '昆虫聚集数量']),
      confoundingVariables: uniq([...(notebook.confoundingVariables || []), '温度', '湿度', '天气', '植被分布', '灯光色温'])
    }
  };
}

function aiWritingTopic(userMessage: string, notebook: ResearchNotebook): AgentResponse {
  return {
    stage: 'hypothesis_generation',
    methodHint: '把“写作能力”拆成可评分维度，再比较不同AI使用强度组别。',
    reply:
      '这是一个非常现实且有教育价值的研究问题。需要注意，“使用AI”不是单一行为，可能包括构思、改写、润色等不同方式；“写作能力”也应拆成结构、论证、语言准确性和原创表达等维度。科学上要避免先入为主，先提出可证伪假设，例如“高频依赖AI润色的学生，在限时无工具写作中的原创表达得分更低”。你可以采用分组比较或前后测设计，并加入伦理提醒：不收集可识别个人信息，不把成绩用于公开排名。这个题目非常适合做一个规范的小型教育研究。',
    suggestedQuestions: ['你研究的是哪类文本（议论文、说明文、英文写作）？', '如何定义AI使用强度（每周次数/每次用途）？', '无AI条件下的写作评分标准由谁制定和盲评？'],
    nextActions: ['先拟定“AI使用行为分类表”和“写作能力评分rubric”草案。'],
    notebookPatch: {
      researchQuestion: 'AI写作工具使用强度是否会影响学生在无工具条件下的写作能力',
      independentVariables: uniq([...(notebook.independentVariables || []), 'AI写作工具使用强度']),
      dependentVariables: uniq([...(notebook.dependentVariables || []), '无AI条件下写作能力得分']),
      confoundingVariables: uniq([...(notebook.confoundingVariables || []), '原有写作基础', '阅读量', '教师反馈频率']),
      risksAndEthics: uniq([...(notebook.risksAndEthics || []), '避免收集可识别个人信息，作业与评分数据应匿名化'])
    }
  };
}

export function mockAgent(userMessage: string, notebook: ResearchNotebook, stage: ResearchStage): AgentResponse {
  const t = userMessage.toLowerCase();
  if (/前排|座位|成绩|学习动机|我们班|本班/.test(userMessage)) return seatTopic(userMessage, notebook);
  if (/灯光|昆虫|小区|光照/.test(userMessage)) return lightInsectTopic(userMessage, notebook);
  if (/ai|写作|学生写作|作文|大模型/.test(t + userMessage)) return aiWritingTopic(userMessage, notebook);

  const nextStage = inferStage(userMessage, stage);
  return {
    stage: nextStage,
    reply: '你的主题有研究潜力。下一步请先把研究对象、场景边界和可测量指标写清楚，再进入假设与验证设计。',
    methodHint: '把抽象观点改写为“在某对象与条件下，X变化是否伴随Y变化”。',
    suggestedQuestions: ['你的研究对象具体是谁？', '你要测量的结果变量是什么？', '是否存在可能干扰结果的第三因素？'],
    nextActions: ['补充时间、地点、对象与测量方式四项信息。'],
    notebookPatch: { rawObservation: userMessage, phenomenon: notebook.phenomenon || userMessage }
  };
}
