"use client";

import * as React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  CheckCircle2,
  Clock,
  ListTodo,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTaskStore } from "@/lib/store";
import { isOverdue } from "@/lib/utils";
import type { TaskPriority } from "@/lib/types";

const PIE_COLORS = ["#3b82f6", "#f59e0b", "#10b981"];
const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: "#94a3b8",
  medium: "#3b82f6",
  high: "#f59e0b",
  urgent: "#ef4444",
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: { fill: string } }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-lg">
      <p className="text-sm">
        <span className="font-medium">{payload[0].name}</span>:{" "}
        {payload[0].value} 个
      </p>
    </div>
  );
}

export function Dashboard() {
  const tasks = useTaskStore((s) => s.tasks);

  const stats = React.useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const overdue = tasks.filter(
      (t) => t.status !== "done" && isOverdue(t.dueDate)
    ).length;
    const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, inProgress, overdue, completionRate };
  }, [tasks]);

  const pieData = React.useMemo(
    () => [
      { name: "待办", value: tasks.filter((t) => t.status === "todo").length },
      {
        name: "进行中",
        value: tasks.filter((t) => t.status === "in-progress").length,
      },
      { name: "已完成", value: tasks.filter((t) => t.status === "done").length },
    ],
    [tasks]
  );

  const barData = React.useMemo(
    () => [
      {
        name: "低",
        count: tasks.filter((t) => t.priority === "low").length,
        fill: PRIORITY_COLORS.low,
      },
      {
        name: "中",
        count: tasks.filter((t) => t.priority === "medium").length,
        fill: PRIORITY_COLORS.medium,
      },
      {
        name: "高",
        count: tasks.filter((t) => t.priority === "high").length,
        fill: PRIORITY_COLORS.high,
      },
      {
        name: "紧急",
        count: tasks.filter((t) => t.priority === "urgent").length,
        fill: PRIORITY_COLORS.urgent,
      },
    ],
    [tasks]
  );

  const statCards = [
    {
      label: "总任务",
      value: stats.total,
      icon: ListTodo,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "已完成",
      value: stats.done,
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      label: "进行中",
      value: stats.inProgress,
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      label: "已逾期",
      value: stats.overdue,
      icon: AlertTriangle,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card) => (
          <Card key={card.label} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`rounded-lg p-2.5 ${card.bg}`}>
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-2">完成进度</p>
            <div className="flex items-center gap-3">
              <Progress
                value={stats.completionRate}
                className="flex-1"
                indicatorClassName="bg-gradient-to-r from-primary to-secondary"
              />
              <span className="text-sm font-bold text-primary min-w-[3ch]">
                {stats.completionRate}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-3">任务状态分布</p>
            <div className="h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={55}
                    paddingAngle={4}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    iconSize={8}
                    wrapperStyle={{ fontSize: "12px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-3">优先级分布</p>
            <div className="h-[140px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} barCategoryGap="25%">
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                    width={20}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
