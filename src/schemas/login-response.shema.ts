import { z } from 'zod';

export const loginResponseSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.enum(['bearer','Bearer']), // Or z.enum(['bearer', 'Bearer']) since live API returned lowercase 'bearer'
  expires_in: z.number().positive(),
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;
