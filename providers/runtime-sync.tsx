import { useEffect } from 'react';

import { useConfirm } from '@/providers/overlay';
import { useAuth } from '@/providers/auth';
import { setUnauthorizedHandler } from '@/services/runtime/handlers';

export function RuntimeSync() {
  const { signOut } = useAuth();
  const { showConfirm } = useConfirm();

  useEffect(() => {
    setUnauthorizedHandler(() => {
      showConfirm({
        title: 'Sesi berakhir',
        description: 'Silakan login kembali untuk melanjutkan.',
        confirmLabel: 'Login ulang',
        cancelLabel: 'Tutup',
        onConfirm: () => {
          signOut();
        },
        onCancel: () => {
          signOut();
        },
      });
    });

    return () => {
      setUnauthorizedHandler(null);
    };
  }, [showConfirm, signOut]);

  return null;
}
