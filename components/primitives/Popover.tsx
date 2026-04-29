import type { ReactNode } from 'react';
import { Modal as RNModal, Pressable, View } from 'react-native';

import { useAppTheme } from '@/theme';

type PopoverProps = {
  visible: boolean;
  onClose: () => void;
  content: ReactNode;
};

export function Popover({ visible, onClose, content }: PopoverProps) {
  const theme = useAppTheme();

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          backgroundColor: theme.colors.overlay,
        }}>
        <Pressable
          onPress={(event) => event.stopPropagation()}
          style={{
            minWidth: 220,
            maxWidth: '90%',
            borderRadius: 18,
            backgroundColor: theme.colors.surface,
            padding: 14,
          }}>
          {content}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
