import { Input, Textarea, Select, SelectItem } from "@heroui/react";

const common = {
  isRequired: true,
  variant: "flat",
  radius: "sm",
  color: "default",
  labelPlacement: "outside",
  validationBehavior: "native",
  classNames: { inputWrapper: "school-field-wrapper" },
};
export function FormInput(props) {
  return <Input {...common} {...props} />;
}
export function FormTextarea(props) {
  return <Textarea {...common} minRows={3} {...props} />;
}

export function FormSelect({
  name,
  label,
  placeholder,
  options,
  error,
  className = "",
  ...props
}) {
  return (
    <Select
      name={name}
      label={label}
      placeholder={placeholder}
      className={className}
      isRequired
      variant="flat"
      labelPlacement="outside"
      isInvalid={Boolean(error)}
      errorMessage={error}
      isDisabled={props.disabled}
      selectedKeys={
        props.value === undefined ? undefined : props.value ? [props.value] : []
      }
      onChange={props.onChange}
      classNames={{
        trigger: "school-field-wrapper school-select-trigger",
        popoverContent: "school-select-popover",
        value: "school-select-value",
      }}
    >
      {options.map(({ key, label: optionLabel }) => (
        <SelectItem key={key} textValue={optionLabel}>
          {optionLabel}
        </SelectItem>
      ))}
    </Select>
  );
}
