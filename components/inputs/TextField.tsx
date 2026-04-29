import { FieldShell, Input } from '../primitives';
import type { BaseInputProps } from './types';

type TextFieldProps = BaseInputProps & {
  value?: string;
  onChange: (value: string) => void;
  secureTextEntry?: boolean;
};

export function TextField({
  label,
  required,
  placeholder,
  value,
  onChange,
  helperText,
  error,
  secureTextEntry,
  disabled,
}: TextFieldProps) {
  return (
    <FieldShell label={label} required={required} helperText={helperText} error={error}>
      <Input
        placeholder={placeholder}
        value={value ?? ''}
        error={error}
        secureTextEntry={secureTextEntry}
        disabled={disabled}
        onChangeText={onChange}
      />
    </FieldShell>
  );
}
