import { FormProvider, useForm } from "react-hook-form";
import useProjectStore from "@/store/projects/project.store";
import { CreateProjectInput } from "@/store/projects/type";
import Modal, { ModalCancelButton, ModalPrimaryButton } from "../Modal";
import { useFormDirtyCheck } from "@/hooks/useModalGuards";
import TitleSection from "../FormSections/TitleSection";
import DescSection from "../FormSections/DescSection";
import StatusField from "../FormSections/StatusField";

const defaultStatuses = () =>
  ["To do", "In progress", "Done"].map((text) => ({ id: window.crypto.randomUUID(), text, project_id: "" }));

const CreateProjectModal = () => {
  const createProject = useProjectStore((s) => s.createProject);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);
  const methods = useForm<CreateProjectInput>({
    defaultValues: { title: "", description: "", statuses: defaultStatuses() },
  });
  const isDirty = useFormDirtyCheck(methods);

  return (
    <FormProvider {...methods}>
      <Modal
        title="New project"
        description="Create a board and choose the columns tasks move through."
        size="lg"
        onSubmit={methods.handleSubmit(createProject)}
        isDirty={isDirty}
        busy={loadingProjects}
        testId="create-project-modal"
        footer={
          <>
            <ModalCancelButton />
            <ModalPrimaryButton label="Create project" loading={loadingProjects} testId="confirm-create-project" />
          </>
        }
      >
        <div className="space-y-5">
          <TitleSection
            id="create-project-title"
            label="Name"
            placeholder="e.g. Website redesign"
            message="Name must be between 1-40 characters."
          />
          <DescSection id="create-project-description" />
          <StatusField />
        </div>
      </Modal>
    </FormProvider>
  );
};

export default CreateProjectModal;
