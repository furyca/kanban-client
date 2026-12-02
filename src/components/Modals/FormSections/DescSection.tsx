import { useState } from "react";
import { useFormContext } from "react-hook-form";
import Label from "@/components/Modals/FormElements/Label";
import { Textarea } from "@/components/ui/input";
import { CreateProjectInput, UpdateProjectInput } from "@/store/projects/type";
import { descRules } from "../formRules";
import InputInfo from "../FormElements/InputInfo";
import { DescSectionProps } from "./type";

const DescSection = ({ id }: DescSectionProps) => {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<CreateProjectInput | UpdateProjectInput>();
  const [length, setLength] = useState<number>(() => (getValues("description") ?? "").length);
  const field = register("description", descRules);

  return (
    <section>
      <Label text="Description" forElement={id} hint="Optional" />
      <Textarea
        id={id}
        rows={3}
        placeholder="What is this project about?"
        data-testid={id}
        aria-invalid={!!errors?.description}
        {...field}
        onChange={(e) => {
          field.onChange(e);
          setLength(e.target.value.length);
        }}
      />
      <InputInfo
        error={errors?.description}
        currentLength={length}
        maxLength={descRules.maxLength as number}
        message="Description cannot be longer than 255 characters."
      />
    </section>
  );
};

export default DescSection;
