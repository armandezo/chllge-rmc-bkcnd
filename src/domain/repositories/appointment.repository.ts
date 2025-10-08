import type { Appointment, AppointmentStatus } from '../entities/appointment.entity';

export interface AppointmentRepository {
  create(a: Appointment): Promise<void>;
  listByInsured(insuredId: string): Promise<Appointment[]>;
  updateStatus(
    insuredId: string,
    createdAt: string,
    status: AppointmentStatus
  ): Promise<void>;
}
