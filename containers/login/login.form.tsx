import { DynamicForm } from '@/components/dynamic-form';
import { TextField } from '@/components/inputs';
import { loginInitialValues, loginSchema } from './login.schema';
import type { LoginFormValues } from './login.schema';

type LoginFormProps = {
  loading?: boolean;
  onSubmit: (values: LoginFormValues) => Promise<void> | void;
};

export function LoginForm({ loading = false, onSubmit }: LoginFormProps) {
  return (
    <DynamicForm<LoginFormValues>
      schema={loginSchema}
      initialValues={loginInitialValues}
      submitLabel={loading ? 'Memproses...' : 'Masuk'}
      loading={loading}
      onSubmit={onSubmit}
      fields={{
        email: {
          input: TextField,
          label: 'Email',
          placeholder: 'nama@contoh.com',
        },
        password: {
          input: TextField,
          label: 'Password',
          placeholder: 'Masukkan password',
          helperText: 'Versi dummy. Belum terhubung ke backend.',
          props: {
            secureTextEntry: true,
          },
        },
      }}
    />
  );
}
