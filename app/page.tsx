"use client";

import * as React from "react";
import {
  LayoutDashboard,
  Moon,
  Sun,
  Zap,
  Plus,
} from "lucide-react";
import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { Dashboard } from "@/components/Dashboard";
import { TaskBoard } from "@/components/TaskBoard";
import { AITaskBreakdown } from "@/components/AITaskBreakdown";
import { Button } from "@/components/ui/button";
import { TaskDialog } from "@/components/TaskDialog";
import { useTaskStore } from "@/lib/store";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-9 w-9">
      {theme === "dark" ? (
        <Sun className="h-[18px] w-[18px]" />
      ) : (
        <Moon className="h-[18px] w-[18px]" />
      )}
    </Button>
  );
}

function AppContent() {
  const [showDashboard, setShowDashboard] = React.useState(true);
  const [newDialogOpen, setNewDialogOpen] = React.useState(false);
  const tasks = useTaskStore((s) => s.tasks);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Zap className="h-5 w-5 animate-pulse text-primary" />
          <span>加载中...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Zap className="h-4.5 w-4.5 text-white" />
              </div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  AI TaskMaster
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={showDashboard ? "default" : "ghost"}
                size="sm"
                className="h-8 text-xs"
                onClick={() => setShowDashboard(!showDashboard)}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">仪表盘</span>
              </Button>
              <Button
                size="sm"
                className="h-8 text-xs"
                onClick={() => setNewDialogOpen(true)}
              >
                <Plus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">新建任务</span>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-6">
        <section>
          <AITaskBreakdown />
        </section>

        {showDashboard && tasks.length > 0 && (
          <section className="animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <LayoutDashboard className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-base font-semibold">数据概览</h2>
            </div>
            <Dashboard />
          </section>
        )}

        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-4.5 w-4.5 rounded bg-gradient-to-br from-primary to-secondary" />
            <h2 className="text-base font-semibold">任务看板</h2>
          </div>
          <TaskBoard />
        </section>
      </main>

      <TaskDialog
        open={newDialogOpen}
        onOpenChange={setNewDialogOpen}
        task={null}
      />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
