import type { ReactNode } from 'react';
import type { ZodType } from 'zod';

export type FormInputComponentProps<TValue> = {
  value?: TValue;
  onChange: (value: TValue) => void;
  label?: string;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
};

export type FormInputComponent = (props: any) => ReactNode;

export type DynamicField<T extends Record<string, unknown>, TValue = unknown> = {
  input: FormInputComponent;
  label: string;
  labelOptional?: boolean;
  placeholder?: string;
  helperText?: string;
  hide?: boolean | ((values: T) => boolean);
  props?: Record<string, unknown> | ((values: T) => Record<string, unknown>);
};

export type DynamicFields<T extends Record<string, unknown>> = {
  [K in keyof T]: DynamicField<T, T[K]>;
};

export type FieldRenderProps<T extends Record<string, unknown>, TValue = unknown> = {
  name: keyof T & string;
  field: DynamicField<T, TValue>;
  value?: TValue;
  error?: string;
  props?: Record<string, unknown>;
};

export type DynamicFormRenderLayoutProps<T extends Record<string, unknown>> = {
  values: T;
  fields: Record<keyof T, FieldRenderProps<T>>;
  renderField: (name: keyof T) => ReactNode;
};

export type DynamicFormProps<T extends Record<string, unknown>> = {
  schema?: ZodType<T>;
  fields: DynamicFields<T>;
  initialValues: T;
  submitLabel?: string;
  hideButton?: boolean;
  loading?: boolean;
  onSubmit: (values: T) => Promise<void> | void;
  renderLayout?: (props: DynamicFormRenderLayoutProps<T>) => ReactNode;
};
