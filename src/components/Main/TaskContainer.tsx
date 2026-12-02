import { Plus, Trash2 } from "lucide-react";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import useModalStore from "@/store/modal/modal.store";
import useTaskStore from "@/store/tasks/task.store";
import { useTasksByStatus } from "@/store/tasks/task.selectors";
import Task from "./Task";
import SkeletonTask from "./SkeletonTask";

const TaskContainer = ({ id, text }: { id: string; text: string }) => {
  const setModal = useModalStore((s) => s.setModal);
  const setCurrentStatusId = useModalStore((s) => s.setCurrentStatusId);
  const tasks = useTasksByStatus(id);
  const loading = useTaskStore((s) => s.loadingTasks);
  const grabbedTaskID = useTaskStore((s) => s.grabbedTaskID);
  const { isOver, setNodeRef } = useDroppable({ id, data: { statusID: id } });
  // Don't highlight the column the card is being dragged out of.
  const isDropTarget = isOver && !tasks.some((t) => t.id === grabbedTaskID);

  const openAddTaskModal = () => {
    setCurrentStatusId(id);
    setModal("create_task");
  };

  const openRemoveStatusModal = () => {
    setCurrentStatusId(id);
    setModal("remove_status");
  };

  return (
    <div
      ref={setNodeRef}
      data-testid={`task-container-${id}`}
      className={cn(
        "flex max-h-full w-72 shrink-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.03] transition-colors",
        isDropTarget && "border-ring/50 bg-primary/[0.07]",
      )}
    >
      <div className="group/header flex items-center gap-2 px-3 pb-2 pt-3" title={text}>
        <h3 className="min-w-0 truncate text-[0.8125rem] font-semibold uppercase tracking-wide text-foreground/80">
          {text}
        </h3>
        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-sm font-medium tabular-nums text-muted-foreground">
          {tasks.length}
        </span>
        <div className="ms-auto flex gap-0.5">
          <button
            type="button"
            onClick={openRemoveStatusModal}
            title="Delete column"
            aria-label="Delete column"
            data-testid={`open-delete-status-modal-${id}`}
            className="rounded-md p-1.5 text-muted-foreground opacity-100 transition hover:bg-destructive/15 hover:text-red-400 md:opacity-0 md:group-hover/header:opacity-100 focus-visible:opacity-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={openAddTaskModal}
            title="Add task"
            aria-label="Add task"
            data-testid={`open-create-task-modal-${id}`}
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="min-h-[3rem] flex-1 space-y-2 overflow-y-auto overflow-x-hidden px-2 pb-1">
        {loading ? <SkeletonTask /> : tasks.map((task) => <Task key={task.id} {...task} />)}
      </div>

      <button
        type="button"
        onClick={openAddTaskModal}
        className="m-2 mt-1 flex items-center gap-1.5 rounded-md px-2 py-1.5 text-base text-muted-foreground transition hover:bg-white/[0.05] hover:text-foreground"
      >
        <Plus className="h-4 w-4" />
        Add task
      </button>
    </div>
  );
};

export default TaskContainer;
