import { TextInput } from 'react-native';

import { useAppTheme } from '@/theme';

export type PrimitiveInputProps = {
  placeholder?: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  disabled?: boolean;
};

export function Input({
  placeholder,
  value,
  onChangeText,
  error,
  secureTextEntry,
  disabled,
}: PrimitiveInputProps) {
  const theme = useAppTheme();

  return (
    <TextInput
      value={value}
      editable={!disabled}
      secureTextEntry={secureTextEntry}
      placeholder={placeholder}
      onChangeText={onChangeText}
      style={{
        minHeight: 48,
        borderWidth: 1,
        borderColor: error ? theme.colors.danger : theme.colors.border,
        borderRadius: theme.radius.md,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: theme.colors.text,
        backgroundColor: theme.colors.surface,
      }}
    />
  );
}
