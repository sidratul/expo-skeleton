import { FieldShell, Textarea } from '../primitives';
import type { BaseInputProps } from './types';

type TextAreaFieldProps = BaseInputProps & {
  value?: string;
  onChange: (value: string) => void;
  numberOfLines?: number;
};

export function TextAreaField({
  label,
  required,
  placeholder,
  value,
  onChange,
  helperText,
  error,
  numberOfLines = 4,
  disabled,
}: TextAreaFieldProps) {
  return (
    <FieldShell label={label} required={required} helperText={helperText} error={error}>
      <Textarea
        placeholder={placeholder}
        value={value ?? ''}
        error={error}
        disabled={disabled}
        numberOfLines={numberOfLines}
        onChangeText={onChange}
      />
    </FieldShell>
  );
}
