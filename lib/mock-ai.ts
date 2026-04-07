import type { TaskPriority } from "./types";

interface GeneratedSubtask {
  title: string;
  description: string;
  priority: TaskPriority;
  estimatedDays: number;
}

const TASK_TEMPLATES: Record<string, GeneratedSubtask[]> = {
  汇报: [
    { title: "收集核心业务数据与关键指标", description: "从各部门收集本季度的KPI达成情况、营收数据等", priority: "high", estimatedDays: 3 },
    { title: "分析数据趋势与亮点", description: "对比上季度数据，提炼增长亮点与待改进项", priority: "high", estimatedDays: 2 },
    { title: "制作演示文稿", description: "使用公司模板制作PPT，包含图表和关键结论", priority: "medium", estimatedDays: 3 },
    { title: "准备发言稿与Q&A预案", description: "撰写讲稿要点，预判可能的提问并准备答案", priority: "medium", estimatedDays: 2 },
    { title: "安排预演并收集反馈", description: "与团队进行一次预演，根据反馈优化内容", priority: "low", estimatedDays: 1 },
  ],
  项目: [
    { title: "需求分析与技术评审", description: "梳理需求文档，评估技术可行性和资源需求", priority: "urgent", estimatedDays: 3 },
    { title: "设计系统架构方案", description: "设计整体技术架构，确定技术选型和模块划分", priority: "high", estimatedDays: 4 },
    { title: "实现核心功能模块", description: "按优先级开发核心功能，确保代码质量", priority: "high", estimatedDays: 10 },
    { title: "编写测试与文档", description: "编写单元测试和集成测试，更新技术文档", priority: "medium", estimatedDays: 3 },
    { title: "代码审查与部署上线", description: "完成Code Review，部署到测试/生产环境", priority: "high", estimatedDays: 2 },
  ],
  设计: [
    { title: "用户调研与竞品分析", description: "调研目标用户需求，分析竞品的设计方案", priority: "high", estimatedDays: 3 },
    { title: "制作线框图与交互流程", description: "绘制低保真线框图，梳理用户操作流程", priority: "high", estimatedDays: 3 },
    { title: "输出视觉设计稿", description: "基于设计规范完成高保真视觉稿", priority: "medium", estimatedDays: 5 },
    { title: "制作交互原型", description: "使用Figma制作可交互原型，供团队评审", priority: "medium", estimatedDays: 2 },
    { title: "设计走查与交付", description: "与开发团队进行设计走查，交付切图与标注", priority: "low", estimatedDays: 2 },
  ],
  会议: [
    { title: "确定会议议程与目标", description: "明确会议要讨论的核心议题和期望产出", priority: "high", estimatedDays: 1 },
    { title: "准备会议资料", description: "整理相关文档、数据报告和演示材料", priority: "medium", estimatedDays: 2 },
    { title: "发送会议邀请与预通知", description: "通知参会人员时间、地点和需要准备的内容", priority: "medium", estimatedDays: 1 },
    { title: "主持会议并记录要点", description: "按议程推进讨论，记录决议和行动项", priority: "high", estimatedDays: 1 },
    { title: "整理会议纪要并跟进", description: "发送会议纪要，跟踪行动项执行情况", priority: "medium", estimatedDays: 1 },
  ],
  发布: [
    { title: "版本功能冻结与测试", description: "冻结新功能开发，进行全面回归测试", priority: "urgent", estimatedDays: 3 },
    { title: "修复关键Bug", description: "解决测试中发现的P0/P1级别问题", priority: "urgent", estimatedDays: 3 },
    { title: "编写发布日志与更新文档", description: "整理版本变更内容，更新用户文档", priority: "medium", estimatedDays: 1 },
    { title: "灰度发布与监控", description: "先进行小范围灰度发布，监控核心指标", priority: "high", estimatedDays: 2 },
    { title: "全量发布与公告", description: "确认灰度无问题后全量发布，发送更新公告", priority: "high", estimatedDays: 1 },
  ],
  学习: [
    { title: "制定学习路线图", description: "明确学习目标和阶段性里程碑", priority: "high", estimatedDays: 1 },
    { title: "收集学习资源", description: "整理教程、文档、视频等学习材料", priority: "medium", estimatedDays: 2 },
    { title: "系统学习核心知识", description: "按照路线图逐步学习理论知识", priority: "high", estimatedDays: 7 },
    { title: "动手实践项目", description: "通过实际项目巩固所学知识", priority: "high", estimatedDays: 5 },
    { title: "总结复盘与分享", description: "整理学习笔记，向团队分享所学", priority: "low", estimatedDays: 2 },
  ],
  招聘: [
    { title: "明确岗位需求与JD", description: "与用人部门确认岗位职责和任职要求", priority: "high", estimatedDays: 2 },
    { title: "发布招聘信息", description: "在各招聘平台发布职位信息", priority: "medium", estimatedDays: 1 },
    { title: "筛选简历与初面", description: "筛选匹配简历，安排HR初步面试", priority: "high", estimatedDays: 5 },
    { title: "技术面试与评估", description: "安排技术面试，综合评估候选人能力", priority: "high", estimatedDays: 5 },
    { title: "发放Offer与入职跟进", description: "完成薪资谈判，跟进入职手续", priority: "medium", estimatedDays: 3 },
  ],
};

const DEFAULT_SUBTASKS: GeneratedSubtask[] = [
  { title: "明确目标与范围", description: "确定任务的具体目标、交付物和时间节点", priority: "high", estimatedDays: 1 },
  { title: "制定详细执行计划", description: "分解为可执行的小步骤，分配资源和责任人", priority: "high", estimatedDays: 2 },
  { title: "执行核心工作", description: "按计划推进主要工作内容", priority: "high", estimatedDays: 5 },
  { title: "阶段性检查与调整", description: "定期检查进度，根据实际情况调整计划", priority: "medium", estimatedDays: 1 },
  { title: "验收与总结", description: "完成最终验收，总结经验教训", priority: "medium", estimatedDays: 1 },
];

function findMatchingTemplate(input: string): GeneratedSubtask[] {
  const normalized = input.toLowerCase();
  for (const [keyword, subtasks] of Object.entries(TASK_TEMPLATES)) {
    if (normalized.includes(keyword)) {
      return subtasks;
    }
  }
  return DEFAULT_SUBTASKS;
}

function addDateOffset(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export interface AIGeneratedTask {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
}

export async function breakdownTaskWithAI(
  input: string
): Promise<AIGeneratedTask[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

  const template = findMatchingTemplate(input);
  let dayAccumulator = 1;

  return template.map((subtask) => {
    const dueDate = addDateOffset(dayAccumulator + subtask.estimatedDays);
    dayAccumulator += subtask.estimatedDays;
    return {
      title: subtask.title,
      description: subtask.description,
      priority: subtask.priority,
      dueDate,
    };
  });
}
