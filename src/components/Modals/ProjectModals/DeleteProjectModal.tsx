import { Trash2 } from "lucide-react";
import { useModalProject } from "@/store/projects/project.selectors";
import useProjectStore from "@/store/projects/project.store";
import Modal, { ModalCancelButton, ModalIcon, ModalPrimaryButton } from "../Modal";

const DeleteProjectModal = () => {
  const project = useModalProject();
  const deleteProject = useProjectStore((s) => s.deleteProject);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);

  return (
    <Modal
      title="Delete project?"
      description={
        <>
          <span className="font-medium text-foreground">{project?.title}</span> and all of its columns and tasks will
          be permanently deleted. This can't be undone.
        </>
      }
      icon={
        <ModalIcon>
          <Trash2 />
        </ModalIcon>
      }
      size="sm"
      busy={loadingProjects}
      testId="delete-project-modal"
      footer={
        <>
          <ModalCancelButton />
          <ModalPrimaryButton
            label="Delete project"
            destructive
            loading={loadingProjects}
            disabled={!project}
            onClick={() => project && deleteProject(project.id)}
            testId="delete-project-confirm"
          />
        </>
      }
    />
  );
};

export default DeleteProjectModal;
