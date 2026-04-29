import { FieldShell, Select } from '../primitives';
import type { BaseInputProps, SelectOption } from './types';

type SelectFieldProps = BaseInputProps & {
  value?: string;
  options?: SelectOption[];
  onChange: (value: string) => void;
};

export function SelectField({
  label,
  required,
  placeholder,
  value,
  options,
  onChange,
  helperText,
  error,
  disabled,
}: SelectFieldProps) {
  return (
    <FieldShell label={label} required={required} helperText={helperText} error={error}>
      <Select
        placeholder={placeholder}
        value={value ?? ''}
        error={error}
        disabled={disabled}
        options={options ?? []}
        onChange={onChange}
      />
    </FieldShell>
  );
}
