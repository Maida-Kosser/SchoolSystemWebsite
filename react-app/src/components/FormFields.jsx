import { Input, Textarea } from '@heroui/react';

const common = { isRequired: true, variant: 'flat', radius: 'sm', color: 'default', labelPlacement: 'outside', validationBehavior: 'native', classNames: { inputWrapper: 'school-field-wrapper' } };
export function FormInput(props) { return <Input {...common} {...props} />; }
export function FormTextarea(props) { return <Textarea {...common} minRows={3} {...props} />; }

export function FormSelect({ name, label, placeholder, options, error, className = '', ...props }) {
  const errorId = `${name}-error`;
  return <div className={`form-select ${className}`}>
    <label htmlFor={name}>{label} <span aria-hidden="true">*</span></label>
    <select id={name} name={name} required aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...props}>
      <option value="">{placeholder}</option>
      {options.map(({ key, label: optionLabel }) => <option key={key} value={key}>{optionLabel}</option>)}
    </select>
    {error && <p id={errorId} className="field-error">{error}</p>}
  </div>;
}
