import { useState } from "react";
import { FieldValues, RegisterOptions, useFormContext } from "react-hook-form";
import Label from "@/components/Modals/FormElements/Label";
import { Input } from "@/components/ui/input";
import { titleRules } from "../formRules";
import InputInfo from "../FormElements/InputInfo";
import { TitleInputProps } from "./type";

const TitleSection = ({ id, label, message, placeholder = "Title" }: TitleInputProps) => {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext();
  const [titleLength, setTitleLength] = useState<number>(() => (getValues("title") ?? "").length);
  const field = register("title", titleRules as RegisterOptions<FieldValues, "title">);

  return (
    <section>
      <Label text={label} forElement={id} required />
      <Input
        id={id}
        placeholder={placeholder}
        autoComplete="off"
        autoFocus
        data-testid={id}
        aria-invalid={!!errors?.title}
        {...field}
        onChange={(e) => {
          field.onChange(e);
          setTitleLength(e.target.value.length);
        }}
      />
      <InputInfo
        error={errors?.title}
        currentLength={titleLength}
        maxLength={titleRules.maxLength as number}
        message={message}
      />
    </section>
  );
};

export default TitleSection;
