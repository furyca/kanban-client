interface LabelProps {
  text: string;
  forElement: string;
  required?: boolean;
  hint?: string;
}

const Label = ({ text, forElement, required, hint }: LabelProps) => {
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-2">
      <label htmlFor={forElement} className="text-[0.8125rem] font-medium text-foreground/90">
        {text}
        {required && <span className="ms-0.5 text-destructive">*</span>}
      </label>
      {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
    </div>
  );
};

export default Label;
