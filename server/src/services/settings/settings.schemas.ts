import { z } from 'zod';

export const registrationSettingSchema = z.object({
  allowed: z.boolean(),
});
