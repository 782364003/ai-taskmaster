# AI TaskMaster - 智能任务管理系统

基于 Next.js + TypeScript + Tailwind CSS 构建的现代化 AI 智能任务管理系统。

## 功能特性

- **AI 智能拆解** — 输入自然语言描述，AI 自动拆解为可执行的子任务
- **拖拽看板** — 基于 @dnd-kit 的任务看板，支持拖拽排序和跨列移动
- **数据仪表盘** — Recharts 可视化图表展示完成率、优先级分布等
- **暗黑模式** — 深蓝+紫色主题，支持亮/暗模式切换
- **响应式设计** — 完美适配桌面端和移动端
- **数据持久化** — localStorage 自动保存（可替换为 Supabase）

## 技术栈

| 技术 | 用途 |
|------|------|
| Next.js 16 (App Router) | 前端框架 |
| React 19 | UI 库 |
| TypeScript | 类型安全 |
| Tailwind CSS v4 | 样式系统 |
| shadcn/ui 风格组件 | UI 组件 |
| Zustand | 全局状态管理 |
| @dnd-kit | 拖拽交互 |
| Recharts | 数据可视化 |
| Lucide React | 图标 |

## 项目结构

```
├── app/
│   ├── globals.css          # 全局样式与主题变量
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 主页面（仪表盘 + 看板）
├── components/
│   ├── ui/                  # shadcn/ui 风格基础组件
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── badge.tsx
│   │   ├── dialog.tsx
│   │   └── progress.tsx
│   ├── AITaskBreakdown.tsx  # AI 智能拆解组件
│   ├── Dashboard.tsx        # 数据仪表盘
│   ├── TaskBoard.tsx        # 任务看板（拖拽）
│   ├── TaskCard.tsx         # 任务卡片
│   ├── TaskDialog.tsx       # 任务编辑弹窗
│   └── ThemeProvider.tsx    # 主题管理
└── lib/
    ├── types.ts             # 类型定义
    ├── utils.ts             # 工具函数
    ├── store.ts             # Zustand 状态管理
    └── mock-ai.ts           # 模拟 AI API
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 使用说明

1. **AI 拆解任务**：在顶部输入框输入任务描述（如"准备 Q3 汇报"），点击"AI 拆解"
2. **管理任务**：在看板中拖拽任务卡片进行排序或移动到其他列
3. **编辑任务**：悬停任务卡片，点击编辑图标修改详情
4. **查看数据**：仪表盘展示任务完成率和优先级分布
5. **切换主题**：点击右上角的太阳/月亮图标切换亮暗模式
