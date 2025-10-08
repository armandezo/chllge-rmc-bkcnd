export type AppointmentStatus = 'pending' | 'completed';
export interface Appointment {
  insuredId: string;
  createdAt: string;
  scheduleId: string | number;
  countryISO: string;
  email?: string;
  status: AppointmentStatus;
  notes?: string;
}
