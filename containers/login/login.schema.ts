import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email('Email harus valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const loginInitialValues: LoginFormValues = {
  email: '',
  password: '',
};
