import type { PrimitiveSelectOption } from '../primitives';

export type SelectOption = PrimitiveSelectOption;

export type BaseInputProps = {
  label?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  disabled?: boolean;
};
