import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { useModalTaskId } from "@/store/modal/modal.selectors";
import useTaskStore from "@/store/tasks/task.store";
import { useActiveTask } from "@/store/tasks/task.selectors";
import Modal, { ModalCancelButton, ModalIcon, ModalPrimaryButton } from "../Modal";

const DeleteTaskModal = () => {
  const currentTaskId = useModalTaskId();
  const activeTask = useActiveTask();
  const loadingTasks = useTaskStore((s) => s.loadingTasks);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const subtasks = activeTask?.subtasks ?? [];

  return (
    <Modal
      title="Delete task?"
      description={
        <>
          <span className="font-medium text-foreground">{activeTask?.title}</span>
          {subtasks.length > 0
            ? ` and its ${subtasks.length} ${subtasks.length === 1 ? "subtask" : "subtasks"} will be permanently deleted.`
            : " will be permanently deleted."}
        </>
      }
      icon={
        <ModalIcon>
          <Trash2 />
        </ModalIcon>
      }
      size="sm"
      busy={loadingTasks}
      testId="delete-task-modal"
      footer={
        <>
          <ModalCancelButton />
          <ModalPrimaryButton
            label="Delete task"
            destructive
            loading={loadingTasks}
            onClick={() => deleteTask(currentTaskId!)}
            testId="delete-task-confirm"
          />
        </>
      }
    >
      {subtasks.length > 0 && (
        <ul className="max-h-48 space-y-1 overflow-y-auto rounded-md border border-border bg-background/40 p-2">
          {subtasks.map((subtask) => (
            <li
              key={subtask.id}
              className="flex items-center gap-2 rounded px-1.5 py-1 text-base text-muted-foreground"
              data-testid="subtask-text"
            >
              {subtask.completed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <Circle className="h-4 w-4 shrink-0" />
              )}
              <span className={subtask.completed ? "line-through" : ""}>{subtask.text}</span>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
};

export default DeleteTaskModal;
