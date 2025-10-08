import { ok, err, Result } from 'neverthrow';
import type { AppointmentRepository } from '../../domain/repositories/appointment.repository';
import type { CreateAppointmentDTO } from '../dtos/create-appointment.dto';
import { DomainError } from '../../domain/errors/domain.error';
import type { EventBus } from '../../domain/services/event-bus.service';
// import { flags } from '../../shared/env'; 

export class CreateAppointmentUseCase {
  constructor(private repo: AppointmentRepository, private bus?: EventBus) {}

  async execute(input: CreateAppointmentDTO): Promise<Result<{ createdAt: string }, DomainError>> {
    try {
      const createdAt = new Date().toISOString();
      const item = { ...input, createdAt, status: 'pending' as const };

      await this.repo.create(item as any);

      const usePipeline = (process.env.USE_PIPELINE ?? 'true') === 'true';

      if (usePipeline && this.bus) {
        await this.bus.publishAppointmentCreated({ ...input, createdAt });
      }

      return ok({ createdAt });
    } catch (e: any) {
      return err(new DomainError('CREATE_FAILED', e?.message));
    }
  }
}
