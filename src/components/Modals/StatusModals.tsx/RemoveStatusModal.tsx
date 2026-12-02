import { Trash2 } from "lucide-react";
import { useModalStatusId } from "@/store/modal/modal.selectors";
import { useSelectedProject } from "@/store/projects/project.selectors";
import useProjectStore from "@/store/projects/project.store";
import { useTasksByStatus } from "@/store/tasks/task.selectors";
import Modal, { ModalCancelButton, ModalIcon, ModalPrimaryButton } from "../Modal";

const RemoveStatusModal = () => {
  const currentStatusID = useModalStatusId();
  const selectedProject = useSelectedProject();
  const currentStatus = selectedProject?.statuses.find((s) => s.id === currentStatusID);
  const taskCount = useTasksByStatus(currentStatusID ?? "").length;
  const deleteStatus = useProjectStore((s) => s.deleteStatus);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);

  return (
    <Modal
      title="Delete column?"
      description={
        <>
          The <span className="font-medium text-foreground">{currentStatus?.text}</span> column
          {taskCount > 0
            ? ` and its ${taskCount} ${taskCount === 1 ? "task" : "tasks"} will be permanently deleted.`
            : " will be permanently deleted."}
        </>
      }
      icon={
        <ModalIcon>
          <Trash2 />
        </ModalIcon>
      }
      size="sm"
      busy={loadingProjects}
      testId="remove-status-modal"
      footer={
        <>
          <ModalCancelButton />
          <ModalPrimaryButton
            label="Delete column"
            destructive
            loading={loadingProjects}
            onClick={() => deleteStatus(currentStatusID!, selectedProject!.id)}
            testId="remove-status-confirm"
          />
        </>
      }
    />
  );
};

export default RemoveStatusModal;
