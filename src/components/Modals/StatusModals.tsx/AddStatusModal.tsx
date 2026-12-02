import { FormProvider, useForm } from "react-hook-form";
import useProjectStore from "@/store/projects/project.store";
import { useSelectedProject } from "@/store/projects/project.selectors";
import { CreateStatusInput } from "@/store/projects/type";
import Modal, { ModalCancelButton, ModalPrimaryButton } from "../Modal";
import { useFormDirtyCheck } from "@/hooks/useModalGuards";
import StatusField from "../FormSections/StatusField";

const AddStatusModal = () => {
  const selectedProject = useSelectedProject();
  const addStatus = useProjectStore((s) => s.addStatus);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);
  const methods = useForm<CreateStatusInput>({
    defaultValues: { statuses: [{ id: window.crypto.randomUUID(), text: "", project_id: "" }] },
  });
  const isDirty = useFormDirtyCheck(methods);

  return (
    <FormProvider {...methods}>
      <Modal
        title="Add columns"
        description={selectedProject?.title}
        onSubmit={methods.handleSubmit(addStatus)}
        isDirty={isDirty}
        busy={loadingProjects}
        testId="add-status-modal"
        footer={
          <>
            <ModalCancelButton />
            <ModalPrimaryButton label="Add columns" loading={loadingProjects} testId="add-status-confirm" />
          </>
        }
      >
        <StatusField />
      </Modal>
    </FormProvider>
  );
};

export default AddStatusModal;
