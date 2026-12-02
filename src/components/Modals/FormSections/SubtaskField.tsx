import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Label from "@/components/Modals/FormElements/Label";
import { Button } from "@/components/ui/button";
import { CreateTaskInput, UpdateTaskInput } from "@/store/tasks/type";
import SubtaskInput from "../FormElements/SubtaskInput";

const SubtaskField = ({ form_type }: { form_type: string }) => {
  const { control, watch } = useFormContext<CreateTaskInput | UpdateTaskInput>();
  const { fields, append, remove } = useFieldArray<CreateTaskInput | UpdateTaskInput>({ name: "subtasks", control });
  const subtasks = (watch("subtasks") || []).filter((s) => !s._delete);
  const done = subtasks.filter((s) => s.completed).length;

  const handleAppend = () => {
    append({
      id: window.crypto.randomUUID(),
      text: "",
      task_id: "",
      completed: false,
      _new: true,
    });
  };

  return (
    <section>
      <Label
        text="Subtasks"
        forElement="subtasks"
        hint={subtasks.length ? `${done} of ${subtasks.length} done` : undefined}
      />
      {fields.length > 0 && (
        <div id="subtasks" className="space-y-1.5">
          {fields.map((field, index: number) => (
            <SubtaskInput key={field.id} index={index} text={field.text} form_type={form_type} remove={remove} />
          ))}
        </div>
      )}
      <Button
        type="button"
        variant="ghost"
        className="mt-2 w-full justify-start border border-dashed border-border text-muted-foreground hover:border-ring/50 hover:text-foreground"
        onClick={handleAppend}
        data-testid="add-subtasks-button"
      >
        <Plus />
        Add subtask
      </Button>
    </section>
  );
};

export default SubtaskField;
