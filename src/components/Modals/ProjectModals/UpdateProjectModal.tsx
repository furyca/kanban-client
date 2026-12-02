import { FormProvider, useForm } from "react-hook-form";
import { useModalProject } from "@/store/projects/project.selectors";
import useProjectStore from "@/store/projects/project.store";
import { UpdateProjectInput } from "@/store/projects/type";
import Modal, { ModalCancelButton, ModalPrimaryButton } from "../Modal";
import { useFormDirtyCheck } from "@/hooks/useModalGuards";
import TitleSection from "../FormSections/TitleSection";
import DescSection from "../FormSections/DescSection";
import StatusField from "../FormSections/StatusField";

const UpdateProjectModal = () => {
  const project = useModalProject();
  const updateProject = useProjectStore((s) => s.updateProject);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);
  const methods = useForm<UpdateProjectInput>({
    defaultValues: {
      title: project?.title ?? "",
      description: project?.description ?? "",
      statuses: project?.statuses ?? [],
    },
  });
  const isDirty = useFormDirtyCheck(methods);

  return (
    <FormProvider {...methods}>
      <Modal
        title="Edit project"
        description="Removing a column also removes the tasks in it."
        size="lg"
        onSubmit={methods.handleSubmit(updateProject)}
        isDirty={isDirty}
        busy={loadingProjects}
        testId="update-project-modal"
        footer={
          <>
            <ModalCancelButton />
            <ModalPrimaryButton label="Save changes" loading={loadingProjects} testId="update-project-confirm" />
          </>
        }
      >
        <div className="space-y-5">
          <TitleSection id="update-project-title" label="Name" message="Name must be between 1-40 characters." />
          <DescSection id="update-project-description" />
          <StatusField />
        </div>
      </Modal>
    </FormProvider>
  );
};

export default UpdateProjectModal;
