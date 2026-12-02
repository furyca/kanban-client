import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Label from "@/components/Modals/FormElements/Label";
import { Button } from "@/components/ui/button";
import { CreateProjectInput, UpdateProjectInput } from "@/store/projects/type";
import StatusInput from "../FormElements/StatusInput";
import { ProjectField } from "./type";

const StatusField = () => {
  const { control } = useFormContext<CreateProjectInput | UpdateProjectInput>();
  const { fields, append, remove } = useFieldArray<CreateProjectInput | UpdateProjectInput>({
    name: "statuses",
    control,
  });

  const handleAppend = () => {
    append({
      id: window.crypto.randomUUID(),
      text: "",
      project_id: "",
    });
  };

  return (
    <section>
      <Label text="Columns" forElement="status" hint={`${fields.length} ${fields.length === 1 ? "column" : "columns"}`} />
      <div id="status" className="space-y-2">
        {fields.map((field: ProjectField, index: number) => (
          <StatusInput key={field.id} index={index} remove={remove} />
        ))}
      </div>
      <Button
        type="button"
        variant="ghost"
        className="mt-2 w-full justify-start border border-dashed border-border text-muted-foreground hover:border-ring/50 hover:text-foreground"
        onClick={handleAppend}
        data-testid="add-status-button"
      >
        <Plus />
        Add column
      </Button>
    </section>
  );
};

export default StatusField;
