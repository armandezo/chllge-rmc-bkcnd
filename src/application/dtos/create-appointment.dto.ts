import { z } from 'zod';
export const CreateAppointmentSchema = z.object({
  insuredId: z.string().min(1),
  scheduleId: z.union([z.string(), z.number()]),
  countryISO: z.enum(['PE', 'CL']),
  email: z.string().email().optional(),
  notes: z.string().optional()
});
export type CreateAppointmentDTO = z.infer<typeof CreateAppointmentSchema>;
