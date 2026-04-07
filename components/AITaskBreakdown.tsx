"use client";

import * as React from "react";
import { Sparkles, Loader2, Plus, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTaskStore } from "@/lib/store";
import { breakdownTaskWithAI, type AIGeneratedTask } from "@/lib/mock-ai";
import { cn } from "@/lib/utils";

export function AITaskBreakdown() {
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [generatedTasks, setGeneratedTasks] = React.useState<
    AIGeneratedTask[]
  >([]);
  const [showResults, setShowResults] = React.useState(false);
  const addTasks = useTaskStore((s) => s.addTasks);

  const handleBreakdown = async () => {
    if (!input.trim() || isLoading) return;
    setIsLoading(true);
    setGeneratedTasks([]);
    setShowResults(true);

    try {
      const tasks = await breakdownTaskWithAI(input.trim());
      setGeneratedTasks(tasks);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAll = () => {
    addTasks(
      generatedTasks.map((t) => ({
        title: t.title,
        description: t.description,
        priority: t.priority,
        dueDate: t.dueDate,
        isAIGenerated: true,
      }))
    );
    setInput("");
    setGeneratedTasks([]);
    setShowResults(false);
  };

  const handleAddSingle = (task: AIGeneratedTask) => {
    addTasks([
      {
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate,
        isAIGenerated: true,
      },
    ]);
    setGeneratedTasks((prev) => prev.filter((t) => t !== task));
    if (generatedTasks.length <= 1) {
      setShowResults(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleBreakdown();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入任务描述，AI 帮你智能拆解... 例如：准备 Q3 汇报"
            className={cn(
              "w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-card text-sm",
              "placeholder:text-muted-foreground",
              "focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary",
              "transition-all duration-200"
            )}
          />
        </div>
        <Button
          onClick={handleBreakdown}
          disabled={!input.trim() || isLoading}
          variant="secondary"
          className="h-11 px-5 shrink-0"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">AI 拆解</span>
        </Button>
      </div>

      {showResults && (
        <div className="rounded-xl border border-secondary/30 bg-secondary/5 p-4 animate-slide-up">
          {isLoading ? (
            <div className="flex items-center gap-3 py-4 justify-center text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-secondary" />
              <span>AI 正在分析并拆解任务...</span>
            </div>
          ) : generatedTasks.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-secondary">
                  已生成 {generatedTasks.length} 个子任务
                </p>
                <Button size="sm" variant="secondary" onClick={handleAddAll}>
                  <Plus className="h-3.5 w-3.5" />
                  全部添加
                </Button>
              </div>
              <div className="space-y-2">
                {generatedTasks.map((task, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-border bg-card p-3 transition-all hover:shadow-sm"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                        {task.description}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="shrink-0 h-7 w-7 p-0"
                      onClick={() => handleAddSingle(task)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
