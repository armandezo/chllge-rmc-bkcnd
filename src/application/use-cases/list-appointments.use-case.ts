import type { AppointmentRepository } from '../../domain/repositories/appointment.repository';
export class ListAppointmentsUseCase {
  constructor(private repo: AppointmentRepository) {}
  async execute(insuredId: string) { return this.repo.listByInsured(insuredId); }
}
