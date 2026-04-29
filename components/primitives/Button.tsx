import { Pressable, Text, ViewStyle } from 'react-native';

import { useAppTheme } from '@/theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: ViewStyle;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) {
  const theme = useAppTheme();
  const isPrimary = variant === 'primary';
  const isDanger = variant === 'danger';
  const isGhost = variant === 'ghost';

  const backgroundColor = isGhost
    ? 'transparent'
    : isDanger
      ? theme.colors.danger
      : isPrimary
        ? theme.colors.primary
        : theme.colors.surface;

  const borderWidth = isGhost ? 0 : isPrimary || isDanger ? 0 : 1;
  const borderColor = isDanger ? theme.colors.danger : theme.colors.border;
  const textColor = isPrimary || isDanger ? theme.colors.primaryText : theme.colors.text;
  const opacity = disabled ? 0.6 : 1;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={{
        minHeight: isGhost ? 40 : 48,
        borderRadius: theme.radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor,
        borderWidth,
        borderColor,
        paddingHorizontal: 16,
        opacity,
        ...style,
      }}>
      <Text style={{ color: textColor, fontWeight: isPrimary || isDanger ? '700' : '600', fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}

export type { ButtonProps, ButtonVariant };
