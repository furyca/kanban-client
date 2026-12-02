import { FormProvider, useForm } from "react-hook-form";
import { format } from "date-fns";
import { useActiveTask } from "@/store/tasks/task.selectors";
import useTaskStore from "@/store/tasks/task.store";
import { UpdateTaskInput } from "@/store/tasks/type";
import Modal, { ModalCancelButton, ModalPrimaryButton } from "../Modal";
import { useFormDirtyCheck } from "@/hooks/useModalGuards";
import TitleSection from "../FormSections/TitleSection";
import SubtaskField from "../FormSections/SubtaskField";
import SelectStatusSection from "../FormSections/SelectStatusSection";

const formatDate = (value?: string) => (value ? format(new Date(value), "d MMM yyyy, HH:mm") : "—");

const UpdateTaskModal = () => {
  const activeTask = useActiveTask();
  const updateTask = useTaskStore((s) => s.updateTask);
  const loadingTasks = useTaskStore((s) => s.loadingTasks);
  const methods = useForm<UpdateTaskInput>({
    defaultValues: {
      title: activeTask?.title ?? "",
      statusID: activeTask?.statusID,
      subtasks: activeTask?.subtasks || [],
    },
  });
  const isDirty = useFormDirtyCheck(methods);

  return (
    <FormProvider {...methods}>
      <Modal
        title="Edit task"
        description={`Created ${formatDate(activeTask?.created_at)} · Updated ${formatDate(activeTask?.updated_at)}`}
        onSubmit={methods.handleSubmit(updateTask)}
        isDirty={isDirty}
        busy={loadingTasks}
        testId="update-task-modal"
        footer={
          <>
            <ModalCancelButton />
            <ModalPrimaryButton label="Save changes" loading={loadingTasks} testId="update-task-confirm" />
          </>
        }
      >
        <div className="space-y-5">
          <TitleSection id="update-task-title" label="Title" message="Title must be between 1-40 characters." />
          <SelectStatusSection />
          <SubtaskField form_type="update_task" />
        </div>
      </Modal>
    </FormProvider>
  );
};

export default UpdateTaskModal;
