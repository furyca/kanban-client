import { ChangeEvent, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { Trash2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CreateTaskInput, UpdateTaskInput } from "@/store/tasks/type";

type SubtaskInputProps = {
  index: number;
  text: string;
  form_type: string;
  remove: (index: number) => void;
};

const MAX_LENGTH = 255;

const SubtaskInput = ({ index, text, form_type, remove }: SubtaskInputProps) => {
  const {
    formState: { errors },
    register,
    setValue,
    getValues,
    watch,
  } = useFormContext<CreateTaskInput | UpdateTaskInput>();
  const initialInput = useRef(text);
  const initialCompleted = useRef(!!getValues(`subtasks.${index}.completed`));
  const isRemoved = watch(`subtasks.${index}._delete`);
  const isNew = watch(`subtasks.${index}._new`);
  const error = errors.subtasks?.[index];
  const textField = register(`subtasks.${index}.text`, {
    maxLength: MAX_LENGTH,
    validate: (value: string) => isRemoved || value.trim().length > 0,
  });

  // New subtasks are simply removed; existing ones are marked for deletion so
  // the change can be undone until the form is saved.
  const handleRemove = () => {
    if (form_type === "create_task" || isNew) {
      remove(index);
    } else {
      setValue(`subtasks.${index}._delete`, true);
    }
  };

  const handleUndo = () => {
    setValue(`subtasks.${index}._delete`, false);
  };

  const completedField = register(`subtasks.${index}.completed`);

  // Existing subtasks are only sent to the server when flagged as dirty, so
  // both text and completion changes must set the flag.
  const updateDirtyFlag = () => {
    if (isNew) return;
    const current = getValues(`subtasks.${index}`);
    setValue(
      `subtasks.${index}._dirty`,
      current.text !== initialInput.current || !!current.completed !== initialCompleted.current,
    );
  };

  const handleChange = async (e: ChangeEvent<HTMLInputElement>) => {
    await textField.onChange(e);
    updateDirtyFlag();
  };

  const handleCompletedChange = async (e: ChangeEvent<HTMLInputElement>) => {
    await completedField.onChange(e);
    updateDirtyFlag();
  };

  return (
    <div>
      <div className={cn("group flex items-center gap-2", isRemoved && "opacity-50")}>
        <input
          type="checkbox"
          title="Mark as done"
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-input bg-transparent text-primary focus:ring-ring/40 focus:ring-offset-0 disabled:cursor-not-allowed"
          {...completedField}
          onChange={handleCompletedChange}
          disabled={isRemoved}
        />
        <Input
          placeholder="Subtask"
          autoComplete="off"
          className={cn("h-8", isRemoved && "line-through")}
          aria-invalid={!!error}
          {...textField}
          onChange={handleChange}
          disabled={isRemoved}
        />
        {isRemoved ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
            onClick={handleUndo}
            title="Undo remove"
            aria-label="Undo remove"
          >
            <Undo2 />
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-destructive/15 hover:text-destructive"
            onClick={handleRemove}
            title="Remove subtask"
            aria-label="Remove subtask"
          >
            <Trash2 />
          </Button>
        )}
      </div>
      {error && (
        <p className="ms-6 mt-1 text-sm text-destructive" role="alert">
          Subtasks must be between 1-255 characters.
        </p>
      )}
    </div>
  );
};

export default SubtaskInput;
