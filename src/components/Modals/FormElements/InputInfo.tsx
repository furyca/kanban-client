import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import { cn } from "@/lib/utils";

interface InputInfoProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined;
  currentLength: number;
  maxLength: number;
  message: string;
}

/** Error message (left) and character counter (right) under a field. */
const InputInfo = ({ currentLength, maxLength, message, error }: InputInfoProps) => {
  const nearLimit = currentLength > maxLength * 0.9;

  return (
    <div className="mt-1 flex min-h-[1rem] w-full items-start justify-between gap-3 text-sm">
      <p className="text-destructive" role={error ? "alert" : undefined}>
        {error && message}
      </p>
      <p
        className={cn(
          "shrink-0 tabular-nums text-muted-foreground/70",
          nearLimit && "text-amber-400",
          currentLength > maxLength && "text-destructive",
        )}
      >
        {currentLength}/{maxLength}
      </p>
    </div>
  );
};

export default InputInfo;
