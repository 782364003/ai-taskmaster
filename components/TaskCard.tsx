"use client";

import * as React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Calendar,
  Pencil,
  Trash2,
  Sparkles,
} from "lucide-react";
import { cn, formatDate, isOverdue, getDaysUntilDue } from "@/lib/utils";
import { PRIORITY_CONFIG } from "@/lib/types";
import type { Task } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  isDragOverlay?: boolean;
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  isDragOverlay,
}: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: { type: "task", task },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityCfg = PRIORITY_CONFIG[task.priority];
  const overdue = task.status !== "done" && isOverdue(task.dueDate);
  const daysLeft = getDaysUntilDue(task.dueDate);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative rounded-lg border border-border bg-card p-3 transition-all duration-200",
        "hover:shadow-md hover:border-primary/30",
        isDragging && "opacity-40 scale-[0.98]",
        isDragOverlay && "shadow-xl rotate-2 scale-105 border-primary/50"
      )}
    >
      <div className="flex items-start gap-2">
        <button
          {...attributes}
          {...listeners}
          className="mt-0.5 shrink-0 cursor-grab rounded p-0.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-foreground active:cursor-grabbing"
          tabIndex={-1}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <p className="text-sm font-medium leading-snug flex-1 min-w-0 break-words">
              {task.title}
            </p>
            {task.isAIGenerated && (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-secondary mt-0.5" />
            )}
          </div>

          {task.description && (
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-2.5 flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
                priorityCfg.color
              )}
            >
              <span
                className={cn("h-1.5 w-1.5 rounded-full", priorityCfg.dotColor)}
              />
              {priorityCfg.label}
            </span>

            {task.dueDate && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-[11px]",
                  overdue
                    ? "text-destructive font-medium"
                    : daysLeft !== null && daysLeft <= 2
                      ? "text-amber-500"
                      : "text-muted-foreground"
                )}
              >
                <Calendar className="h-3 w-3" />
                {formatDate(task.dueDate)}
                {overdue && " (逾期)"}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="rounded p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
