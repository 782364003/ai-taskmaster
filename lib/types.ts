export type TaskStatus = "todo" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  isAIGenerated: boolean;
  parentId: string | null;
  order: number;
}

export interface Column {
  id: TaskStatus;
  title: string;
  color: string;
}

export const COLUMNS: Column[] = [
  { id: "todo", title: "待办", color: "bg-blue-500" },
  { id: "in-progress", title: "进行中", color: "bg-amber-500" },
  { id: "done", title: "已完成", color: "bg-emerald-500" },
];

export const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; color: string; dotColor: string }
> = {
  low: { label: "低", color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400", dotColor: "bg-slate-400" },
  medium: { label: "中", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400", dotColor: "bg-blue-500" },
  high: { label: "高", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400", dotColor: "bg-amber-500" },
  urgent: { label: "紧急", color: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400", dotColor: "bg-red-500" },
};
