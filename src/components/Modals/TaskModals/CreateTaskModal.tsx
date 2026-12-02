import { FormProvider, useForm } from "react-hook-form";
import useModalStore from "@/store/modal/modal.store";
import { useSelectedProject } from "@/store/projects/project.selectors";
import useTaskStore from "@/store/tasks/task.store";
import { CreateTaskInput } from "@/store/tasks/type";
import Modal, { ModalCancelButton, ModalPrimaryButton } from "../Modal";
import { useFormDirtyCheck } from "@/hooks/useModalGuards";
import TitleSection from "../FormSections/TitleSection";
import SubtaskField from "../FormSections/SubtaskField";
import SelectStatusSection from "../FormSections/SelectStatusSection";

const CreateTaskModal = () => {
  const createTask = useTaskStore((s) => s.createTask);
  const loadingTasks = useTaskStore((s) => s.loadingTasks);
  const currentStatusId = useModalStore((s) => s.currentStatusId);
  const selectedProject = useSelectedProject();
  const methods = useForm<CreateTaskInput>({
    defaultValues: {
      title: "",
      subtasks: [],
      statusID: currentStatusId ?? selectedProject?.statuses[0]?.id,
    },
  });
  const isDirty = useFormDirtyCheck(methods);

  return (
    <FormProvider {...methods}>
      <Modal
        title="New task"
        description={selectedProject?.title}
        onSubmit={methods.handleSubmit(createTask)}
        isDirty={isDirty}
        busy={loadingTasks}
        testId="create-task-modal"
        footer={
          <>
            <ModalCancelButton />
            <ModalPrimaryButton label="Create task" loading={loadingTasks} testId="confirm-create-task" />
          </>
        }
      >
        <div className="space-y-5">
          <TitleSection
            id="create-task-title"
            label="Title"
            placeholder="What needs to be done?"
            message="Title must be between 1-40 characters."
          />
          <SelectStatusSection />
          <SubtaskField form_type="create_task" />
        </div>
      </Modal>
    </FormProvider>
  );
};

export default CreateTaskModal;
