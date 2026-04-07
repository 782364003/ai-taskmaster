import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task, TaskStatus, TaskPriority } from "./types";
import { generateId } from "./utils";

interface TaskState {
  tasks: Task[];
  addTask: (task: {
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: string | null;
    isAIGenerated?: boolean;
    parentId?: string | null;
  }) => void;
  addTasks: (
    tasks: {
      title: string;
      description?: string;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: string | null;
      isAIGenerated?: boolean;
      parentId?: string | null;
    }[]
  ) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (activeId: string, overId: string) => void;
  moveTaskToColumn: (taskId: string, newStatus: TaskStatus) => void;
  getTasksByStatus: (status: TaskStatus) => Task[];
}

const INITIAL_TASKS: Task[] = [
  {
    id: generateId(),
    title: "设计产品首页原型",
    description: "使用 Figma 完成首页的高保真设计稿，包含响应式布局方案",
    status: "todo",
    priority: "high",
    dueDate: "2026-04-14",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 0,
  },
  {
    id: generateId(),
    title: "编写 API 接口文档",
    description: "整理所有后端 API 接口，使用 OpenAPI 规范编写文档",
    status: "todo",
    priority: "medium",
    dueDate: "2026-04-18",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 1,
  },
  {
    id: generateId(),
    title: "优化数据库查询性能",
    description: "分析慢查询日志，为热点查询添加合适的索引",
    status: "todo",
    priority: "urgent",
    dueDate: "2026-04-10",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 2,
  },
  {
    id: generateId(),
    title: "实现用户认证模块",
    description: "集成 OAuth 2.0，支持 Google 和 GitHub 登录",
    status: "in-progress",
    priority: "high",
    dueDate: "2026-04-12",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 0,
  },
  {
    id: generateId(),
    title: "重构前端状态管理",
    description: "从 Redux 迁移到 Zustand，简化状态逻辑",
    status: "in-progress",
    priority: "medium",
    dueDate: "2026-04-16",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 1,
  },
  {
    id: generateId(),
    title: "完成单元测试覆盖",
    description: "核心业务逻辑的单元测试覆盖率达到 80% 以上",
    status: "done",
    priority: "medium",
    dueDate: "2026-04-06",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 0,
  },
  {
    id: generateId(),
    title: "部署 CI/CD 流水线",
    description: "配置 GitHub Actions 自动化构建、测试和部署流程",
    status: "done",
    priority: "high",
    dueDate: "2026-04-05",
    createdAt: new Date().toISOString(),
    isAIGenerated: false,
    parentId: null,
    order: 1,
  },
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: INITIAL_TASKS,

      addTask: (taskInput) =>
        set((state) => {
          const status = taskInput.status || "todo";
          const maxOrder = Math.max(
            -1,
            ...state.tasks
              .filter((t) => t.status === status)
              .map((t) => t.order)
          );
          const newTask: Task = {
            id: generateId(),
            title: taskInput.title,
            description: taskInput.description || "",
            status,
            priority: taskInput.priority || "medium",
            dueDate: taskInput.dueDate ?? null,
            createdAt: new Date().toISOString(),
            isAIGenerated: taskInput.isAIGenerated || false,
            parentId: taskInput.parentId ?? null,
            order: maxOrder + 1,
          };
          return { tasks: [...state.tasks, newTask] };
        }),

      addTasks: (taskInputs) =>
        set((state) => {
          const newTasks = [...state.tasks];
          for (const input of taskInputs) {
            const status = input.status || "todo";
            const maxOrder = Math.max(
              -1,
              ...newTasks
                .filter((t) => t.status === status)
                .map((t) => t.order)
            );
            newTasks.push({
              id: generateId(),
              title: input.title,
              description: input.description || "",
              status,
              priority: input.priority || "medium",
              dueDate: input.dueDate ?? null,
              createdAt: new Date().toISOString(),
              isAIGenerated: input.isAIGenerated || false,
              parentId: input.parentId ?? null,
              order: maxOrder + 1,
            });
          }
          return { tasks: newTasks };
        }),

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      reorderTasks: (activeId, overId) =>
        set((state) => {
          const tasks = state.tasks.map((t) => ({ ...t }));
          const activeTask = tasks.find((t) => t.id === activeId);
          const overTask = tasks.find((t) => t.id === overId);
          if (!activeTask || !overTask) return state;

          const columnTasks = tasks
            .filter((t) => t.status === activeTask.status)
            .sort((a, b) => a.order - b.order);

          const activeIdx = columnTasks.findIndex((t) => t.id === activeId);
          const overIdx = columnTasks.findIndex((t) => t.id === overId);
          if (activeIdx === -1 || overIdx === -1) return state;

          columnTasks.splice(activeIdx, 1);
          columnTasks.splice(overIdx, 0, activeTask);
          columnTasks.forEach((t, i) => {
            const original = tasks.find((o) => o.id === t.id);
            if (original) original.order = i;
          });

          return { tasks };
        }),

      moveTaskToColumn: (taskId, newStatus) =>
        set((state) => {
          const tasks = state.tasks.map((t) => ({ ...t }));
          const task = tasks.find((t) => t.id === taskId);
          if (!task || task.status === newStatus) return state;

          task.status = newStatus;
          const columnTasks = tasks
            .filter((t) => t.status === newStatus)
            .sort((a, b) => a.order - b.order);
          task.order = columnTasks.length;

          return { tasks };
        }),

      getTasksByStatus: (status) => {
        return get()
          .tasks.filter((t) => t.status === status)
          .sort((a, b) => a.order - b.order);
      },
    }),
    {
      name: "taskmaster-storage",
    }
  )
);
