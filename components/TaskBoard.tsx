"use client";

import * as React from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TaskCard } from "@/components/TaskCard";
import { TaskDialog } from "@/components/TaskDialog";
import { useTaskStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { COLUMNS, type Task, type TaskStatus } from "@/lib/types";

function DroppableColumn({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex-1 min-w-[280px] max-w-[400px] flex flex-col rounded-xl border border-border bg-muted/30 transition-colors",
        isOver && "border-primary/40 bg-primary/5"
      )}
    >
      {children}
    </div>
  );
}

export function TaskBoard() {
  const { tasks, updateTask, deleteTask, reorderTasks, moveTaskToColumn } =
    useTaskStore();
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);
  const [editingTask, setEditingTask] = React.useState<Task | null>(null);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [newTaskStatus, setNewTaskStatus] = React.useState<TaskStatus | null>(
    null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor)
  );

  const getColumnTasks = React.useCallback(
    (status: TaskStatus) =>
      tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order),
    [tasks]
  );

  function handleDragStart(event: DragStartEvent) {
    const task = tasks.find((t) => t.id === event.active.id);
    setActiveTask(task || null);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;
    const currentTask = tasks.find((t) => t.id === activeId);
    if (!currentTask) return;

    const columnIds: TaskStatus[] = ["todo", "in-progress", "done"];
    let targetStatus: TaskStatus | null = null;

    if (columnIds.includes(overId as TaskStatus)) {
      targetStatus = overId as TaskStatus;
    } else {
      const overTask = tasks.find((t) => t.id === overId);
      if (overTask) targetStatus = overTask.status;
    }

    if (targetStatus && currentTask.status !== targetStatus) {
      moveTaskToColumn(activeId, targetStatus);
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over || active.id === over.id) return;

    const activeId = active.id as string;
    const overId = over.id as string;
    const aTask = tasks.find((t) => t.id === activeId);
    const oTask = tasks.find((t) => t.id === overId);

    if (aTask && oTask && aTask.status === oTask.status) {
      reorderTasks(activeId, overId);
    }
  }

  const openNewTaskDialog = (status: TaskStatus) => {
    setEditingTask(null);
    setNewTaskStatus(status);
    setDialogOpen(true);
  };

  const openEditDialog = (task: Task) => {
    setEditingTask(task);
    setNewTaskStatus(null);
    setDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingTask(null);
      setNewTaskStatus(null);
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          {COLUMNS.map((column) => {
            const columnTasks = getColumnTasks(column.id);
            return (
              <DroppableColumn key={column.id} id={column.id}>
                <div className="flex items-center justify-between p-3 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn("h-2.5 w-2.5 rounded-full", column.color)}
                    />
                    <h3 className="text-sm font-semibold">{column.title}</h3>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {columnTasks.length}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => openNewTaskDialog(column.id)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <SortableContext
                  items={columnTasks.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="flex flex-col gap-2 px-2 pb-2 min-h-[100px]">
                    {columnTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={openEditDialog}
                        onDelete={deleteTask}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DroppableColumn>
            );
          })}
        </div>

        <DragOverlay dropAnimation={null}>
          {activeTask ? (
            <TaskCard
              task={activeTask}
              onEdit={() => {}}
              onDelete={() => {}}
              isDragOverlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        task={editingTask}
        defaultStatus={newTaskStatus || undefined}
      />
    </>
  );
}
