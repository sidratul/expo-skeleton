import { useFormik } from 'formik';
import { View } from 'react-native';
import { ZodError } from 'zod';

import { Button } from '@/components/primitives';
import { createRenderedFieldMap, renderFieldFactory } from './FieldRenderer';
import type { DynamicFormProps } from './types';

function mapZodErrors<T extends Record<string, unknown>>(error: ZodError) {
  return error.issues.reduce((result, issue) => {
    const path = String(issue.path[0] ?? '') as keyof T & string;
    if (path && !result[path]) {
      result[path] = issue.message;
    }
    return result;
  }, {} as Record<keyof T & string, string>);
}

export function DynamicForm<T extends Record<string, unknown>>({
  schema,
  fields,
  initialValues,
  submitLabel = 'Simpan',
  hideButton = false,
  loading = false,
  onSubmit,
  renderLayout,
}: DynamicFormProps<T>) {
  const formik = useFormik<T>({
    initialValues,
    validateOnBlur: false,
    validateOnChange: false,
    validate: async (values) => {
      if (!schema) {
        return {};
      }

      const result = schema.safeParse(values);
      if (result.success) {
        return {};
      }

      return mapZodErrors<T>(result.error);
    },
    onSubmit: async (values) => {
      await onSubmit(values);
    },
  });

  const typedErrors = formik.errors as Partial<Record<keyof T, string>>;
  const renderField = renderFieldFactory<T>(fields, formik.values, typedErrors, (name, value) => {
    formik.setFieldValue(String(name), value);
  });
  const renderedFields = createRenderedFieldMap<T>(fields, formik.values, typedErrors, (name, value) => {
    formik.setFieldValue(String(name), value);
  });

  return (
    <View style={{ gap: 12 }}>
      {renderLayout
        ? renderLayout({
            values: formik.values,
            fields: renderedFields,
            renderField,
          })
        : (Object.keys(fields) as Array<keyof T>).map((name) => renderField(name))}

      {!hideButton ? <Button label={submitLabel} disabled={loading} onPress={() => void formik.submitForm()} /> : null}
    </View>
  );
}
