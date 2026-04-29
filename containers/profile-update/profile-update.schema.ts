import { z } from 'zod';

export const profileUpdateSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  email: z.email('Email harus valid'),
});

export type ProfileUpdateFormValues = z.infer<typeof profileUpdateSchema>;
