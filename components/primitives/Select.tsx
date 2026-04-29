import { Modal as RNModal, Pressable, Text, View } from 'react-native';
import { useState } from 'react';

import { useAppTheme } from '@/theme';

export type PrimitiveSelectOption = {
  label: string;
  value: string;
};

export type PrimitiveSelectProps = {
  placeholder?: string;
  value: string;
  options: PrimitiveSelectOption[];
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
};

export function Select({
  placeholder,
  value,
  options,
  onChange,
  error,
  disabled,
}: PrimitiveSelectProps) {
  const theme = useAppTheme();
  const [visible, setVisible] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <View>
      <Pressable
        disabled={disabled}
        onPress={() => setVisible(true)}
        style={{
          minHeight: 48,
          borderWidth: 1,
          borderColor: error ? theme.colors.danger : theme.colors.border,
          borderRadius: theme.radius.md,
          paddingHorizontal: 14,
          paddingVertical: 12,
          justifyContent: 'center',
          backgroundColor: theme.colors.surface,
        }}>
        <Text style={{ color: selected ? theme.colors.text : theme.colors.textMuted }}>
          {selected?.label ?? placeholder ?? 'Pilih'}
        </Text>
      </Pressable>
      <RNModal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <Pressable
          onPress={() => setVisible(false)}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: theme.colors.overlay,
          }}>
          <View
            style={{
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              padding: 16,
              gap: 8,
            }}>
            {options.map((option) => (
              <Pressable
                key={option.value}
                onPress={() => {
                  onChange(option.value);
                  setVisible(false);
                }}
                style={{
                  minHeight: 48,
                  justifyContent: 'center',
                  borderRadius: theme.radius.md,
                  paddingHorizontal: 12,
                  backgroundColor: option.value === value ? theme.colors.mutedSurface : 'transparent',
                }}>
                <Text style={{ color: theme.colors.text, fontWeight: option.value === value ? '700' : '500' }}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </RNModal>
    </View>
  );
}
