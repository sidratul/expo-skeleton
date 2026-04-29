import { Modal as RNModal, Pressable, ScrollView, View } from 'react-native';

import { useAppTheme } from '@/theme';

import { Button } from './Button';
import { TextHeading, TextMuted } from './Typography';
import type { DrawerOptions } from './overlay.types';

type DrawerProps = DrawerOptions & {
  visible: boolean;
  onClose: () => void;
};

export function Drawer({
  visible,
  title,
  description,
  content,
  actions,
  dismissible = true,
  onClose,
}: DrawerProps) {
  const theme = useAppTheme();

  async function handleAction(action?: { onPress?: () => void | Promise<void> }) {
    await action?.onPress?.();
    onClose();
  }

  return (
    <RNModal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        onPress={dismissible ? onClose : undefined}
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: theme.colors.overlay,
        }}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={{
            maxHeight: '86%',
            gap: 16,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            backgroundColor: theme.colors.surface,
            padding: 18,
            paddingBottom: 28,
          }}>
          <View
            style={{
              alignSelf: 'center',
              width: 44,
              height: 5,
              borderRadius: 999,
              backgroundColor: theme.colors.border,
            }}
          />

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
