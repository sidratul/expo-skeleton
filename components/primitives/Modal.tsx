import { Modal as RNModal, Pressable, ScrollView, View } from 'react-native';
import type { ReactNode } from 'react';

import { Button } from './Button';
import { useAppTheme } from '@/theme';
import { TextHeading, TextMuted } from './Typography';
import type { ModalOptions } from './overlay.types';

export type PrimitiveModalProps = ModalOptions & {
  visible: boolean;
  onClose: () => void;
};

export function Modal({
  visible,
  title,
  description,
  content,
  actions,
  dismissible = true,
  onClose,
}: PrimitiveModalProps) {
  const theme = useAppTheme();

  async function handleAction(action?: { onPress?: () => void | Promise<void> }) {
    await action?.onPress?.();
    onClose();
  }

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        onPress={dismissible ? onClose : undefined}
        style={{
          flex: 1,
          justifyContent: 'center',
          padding: 20,
          backgroundColor: theme.colors.overlay,
        }}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={{
            maxHeight: '85%',
            borderRadius: theme.radius.lg,
            backgroundColor: theme.colors.surface,
            padding: 16,
            gap: 12,
          }}>
          <View style={{ gap: 6 }}>
            <TextHeading>{title}</TextHeading>
            {description ? <TextMuted>{description}</TextMuted> : null}
          </View>
          {content ? <ScrollView showsVerticalScrollIndicator={false}>{content}</ScrollView> : null}
          <View style={{ gap: 10 }}>
            {(actions?.length ? actions : [{ label: 'Tutup', variant: 'secondary' as const }]).map((action) => (
              <Button
                key={action.label}
                label={action.label}
                variant={action.variant ?? 'secondary'}
                onPress={() => void handleAction(action)}
              />
            ))}
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
