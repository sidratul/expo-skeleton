import { TextInput } from 'react-native';

import { useAppTheme } from '@/theme';

export type PrimitiveTextareaProps = {
  placeholder?: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  numberOfLines?: number;
  disabled?: boolean;
};

export function Textarea({
  placeholder,
  value,
  onChangeText,
  error,
  numberOfLines = 4,
  disabled,
}: PrimitiveTextareaProps) {
  const theme = useAppTheme();

  return (
    <TextInput
      multiline
      value={value}
      editable={!disabled}
      numberOfLines={numberOfLines}
      placeholder={placeholder}
      onChangeText={onChangeText}
      style={{
        minHeight: Math.max(numberOfLines * 24 + 24, 112),
        borderWidth: 1,
        borderColor: error ? theme.colors.danger : theme.colors.border,
        borderRadius: theme.radius.md,
        paddingHorizontal: 14,
        paddingVertical: 12,
        color: theme.colors.text,
        backgroundColor: theme.colors.surface,
        textAlignVertical: 'top',
      }}
    />
  );
}
