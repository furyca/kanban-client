import { useFormContext } from "react-hook-form";
import Label from "@/components/Modals/FormElements/Label";
import { fieldClass } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useSelectedProject } from "@/store/projects/project.selectors";
import { CreateTaskInput, UpdateTaskInput } from "@/store/tasks/type";

const SelectStatusSection = () => {
  const { register } = useFormContext<CreateTaskInput | UpdateTaskInput>();
  const selectedProject = useSelectedProject();

  return (
    <section>
      <Label text="Status" forElement="task-status" />
      <select id="task-status" className={cn(fieldClass, "h-9 py-0 pe-9")} {...register("statusID")}>
        {selectedProject?.statuses.map((status) => (
          <option key={status.id} value={status.id}>
            {status.text}
          </option>
        ))}
      </select>
    </section>
  );
};

export default SelectStatusSection;
