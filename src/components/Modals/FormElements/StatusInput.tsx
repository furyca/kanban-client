import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CreateProjectInput, UpdateProjectInput } from "@/store/projects/type";
import { statusRules } from "../formRules";

const StatusInput = ({ index, remove }: { index: number; remove: (index: number) => void }) => {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<CreateProjectInput | UpdateProjectInput>();
  const [length, setLength] = useState<number>(() => (getValues(`statuses.${index}.text`) ?? "").length);
  const field = register(`statuses.${index}.text`, statusRules);
  const error = errors.statuses?.[index];

  return (
    <div>
      <div className="flex items-center gap-2">
        <Input
          placeholder="Column name"
          autoComplete="off"
          maxLength={(statusRules.maxLength as number) + 1}
          data-testid={`create-project-status${index}`}
          aria-invalid={!!error}
          {...field}
          onChange={(e) => {
            field.onChange(e);
            setLength(e.target.value.length);
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
          onClick={() => remove(index)}
          title="Remove column"
          aria-label="Remove column"
        >
          <Trash2 />
        </Button>
      </div>
      {error && (
        <p className="mt-1 text-sm text-destructive" role="alert">
          {length === 0 ? "Column name cannot be empty." : "Column name must be at most 255 characters."}
        </p>
      )}
    </div>
  );
};

export default StatusInput;
