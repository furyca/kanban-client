import { KeyboardEvent, MouseEvent, useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { formatDistanceToNowStrict } from "date-fns";
import { CheckCircle2, ChevronDown, Circle, ListChecks, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import useModalStore from "@/store/modal/modal.store";
import { TaskProps } from "@/store/tasks/type";

interface TaskCardProps {
  task: TaskProps;
  /** Rendered inside the DragOverlay (the copy that follows the pointer). */
  overlay?: boolean;
  /** The original card while its copy is being dragged. */
  placeholder?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

/** Purely visual task card, shared by the board and the drag overlay. */
export const TaskCard = ({ task, overlay, placeholder, onEdit, onDelete }: TaskCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const subtasks = task.subtasks ?? [];
  const done = subtasks.filter((s) => s.completed).length;
  const allDone = subtasks.length > 0 && done === subtasks.length;

  const stop = (handler?: () => void) => (e: MouseEvent) => {
    e.stopPropagation();
    handler?.();
  };

  return (
    <div
      className={cn(
        "group relative rounded-lg border border-border/80 bg-card p-3 shadow-sm transition-[border-color,box-shadow,opacity]",
        "hover:border-ring/40 hover:shadow-md",
        overlay && "rotate-[1.5deg] cursor-grabbing border-ring/60 shadow-2xl shadow-black/50 ring-1 ring-ring/30",
        placeholder && "border-dashed border-ring/40 bg-card/40 opacity-40 shadow-none",
      )}
    >
      <div className="flex items-start gap-2">
        <h3 className="min-w-0 flex-1 break-words text-base font-medium leading-snug text-foreground">{task.title}</h3>

        {!overlay && (
          <div className="-mr-1 -mt-1 flex shrink-0 gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <button
              type="button"
              onClick={stop(onEdit)}
              onPointerDown={(e) => e.stopPropagation()}
              title="Edit task"
              aria-label="Edit task"
              data-testid={`open-update-task-modal-${task.id}`}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={stop(onDelete)}
              onPointerDown={(e) => e.stopPropagation()}
              title="Delete task"
              aria-label="Delete task"
              data-testid={`open-delete-task-modal-${task.id}`}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/15 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-sm text-muted-foreground">
        {subtasks.length > 0 ? (
          <button
            type="button"
            onClick={stop(() => setExpanded((p) => !p))}
            onPointerDown={(e) => e.stopPropagation()}
            title={expanded ? "Hide subtasks" : "Show subtasks"}
            aria-expanded={expanded}
            className={cn(
              "-ml-1 inline-flex items-center gap-1 rounded-md px-1 py-0.5 hover:bg-accent hover:text-foreground",
              allDone && "text-emerald-400",
            )}
          >
            <ListChecks className="h-3.5 w-3.5" />
            <span className="tabular-nums">
              {done}/{subtasks.length}
            </span>
            <ChevronDown className={cn("h-3 w-3 transition-transform", expanded && "rotate-180")} />
          </button>
        ) : (
          <span />
        )}
        <span title={`Updated ${new Date(task.updated_at).toLocaleString()}`}>
          {formatDistanceToNowStrict(new Date(task.updated_at), { addSuffix: true })}
        </span>
      </div>

      {subtasks.length > 0 && (
        <div className={cn("grid transition-[grid-template-rows] duration-200", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <ul className="overflow-hidden">
            <li className="h-2" aria-hidden />
            {subtasks.map(({ id, text, completed }) => (
              <li key={id} className="flex items-start gap-2 py-0.5 text-sm">
                {completed ? (
                  <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="mt-px h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                )}
                <span className={cn("break-words", completed ? "text-muted-foreground line-through" : "text-foreground/90")}>
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/** Draggable task on the board. Clicking (without dragging) opens the editor. */
const Task = (task: TaskProps) => {
  const setModal = useModalStore((s) => s.setModal);
  const setCurrentTaskId = useModalStore((s) => s.setCurrentTaskId);
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: task.id });

  const open = (modal: "update_task" | "delete_task") => {
    setCurrentTaskId(task.id);
    setModal(modal);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && e.target === e.currentTarget) open("update_task");
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={() => open("update_task")}
      onKeyDown={handleKeyDown}
      data-testid="task"
      className="cursor-grab select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 active:cursor-grabbing"
    >
      <TaskCard
        task={task}
        placeholder={isDragging}
        onEdit={() => open("update_task")}
        onDelete={() => open("delete_task")}
      />
    </div>
  );
};

export default Task;
