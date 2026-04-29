import type { ReactNode } from 'react';

import type { DynamicField, DynamicFields } from './types';

export function FieldRenderer<T extends Record<string, unknown>>({
  field,
  name,
  values,
  value,
  error,
  onChange,
}: {
  field: DynamicField<T>;
  name: keyof T & string;
  values: T;
  value: unknown;
  error?: string;
  onChange: (value: unknown) => void;
}) {
  const isHidden = typeof field.hide === 'function' ? field.hide(values) : Boolean(field.hide);

  if (isHidden) {
    return null;
  }

  const resolvedProps = typeof field.props === 'function' ? field.props(values) : field.props;

  return field.input({
    ...resolvedProps,
    label: field.label,
    required: !field.labelOptional,
    placeholder: field.placeholder,
    helperText: field.helperText,
    error,
    value,
    onChange,
    name,
  });
}

export function createRenderedFieldMap<T extends Record<string, unknown>>(
  fields: DynamicFields<T>,
  values: T,
  errors: Partial<Record<keyof T, string>>,
  onChange: (name: keyof T, value: unknown) => void,
) {
  return Object.keys(fields).reduce((accumulator, key) => {
    const typedKey = key as keyof T;
    accumulator[typedKey] = {
      name: key,
      field: fields[typedKey],
      value: values[typedKey],
      error: errors[typedKey],
      props: typeof fields[typedKey].props === 'function' ? fields[typedKey].props(values) : fields[typedKey].props,
    };
    return accumulator;
  }, {} as Record<keyof T, { name: string; field: DynamicField<T>; value: unknown; error?: string; props?: Record<string, unknown> }>);
}

export function renderFieldFactory<T extends Record<string, unknown>>(
  fields: DynamicFields<T>,
  values: T,
  errors: Partial<Record<keyof T, string>>,
  onChange: (name: keyof T, value: unknown) => void,
) {
  return (name: keyof T): ReactNode => {
    const field = fields[name];
    return (
      <FieldRenderer<T>
        key={String(name)}
        name={String(name)}
        field={field}
        values={values}
        value={values[name]}
        error={errors[name]}
        onChange={(value) => onChange(name, value)}
      />
    );
  };
}
