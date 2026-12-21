import { z } from 'zod';

export const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  role: z.enum(['member', 'admin']),
});

export type User = z.infer<typeof UserSchema>;
