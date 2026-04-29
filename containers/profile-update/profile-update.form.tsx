import { DynamicForm } from '@/components/dynamic-form';
import { TextField } from '@/components/inputs';

import type { ProfileUpdateFormValues } from './profile-update.schema';
import { profileUpdateSchema } from './profile-update.schema';

type ProfileUpdateFormProps = {
  initialValues: ProfileUpdateFormValues;
  loading?: boolean;
  onSubmit: (values: ProfileUpdateFormValues) => Promise<void> | void;
};

export function ProfileUpdateForm({ initialValues, loading = false, onSubmit }: ProfileUpdateFormProps) {
  return (
    <DynamicForm<ProfileUpdateFormValues>
      schema={profileUpdateSchema}
      initialValues={initialValues}
      submitLabel={loading ? 'Menyimpan...' : 'Simpan Perubahan'}
      loading={loading}
      onSubmit={onSubmit}
      fields={{
        name: {
          input: TextField,
          label: 'Nama',
          placeholder: 'Masukkan nama',
        },
        email: {
          input: TextField,
          label: 'Email',
          placeholder: 'nama@contoh.com',
        },
      }}
    />
  );
}
