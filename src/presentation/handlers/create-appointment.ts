import { CreateAppointmentSchema } from '../../application/dtos/create-appointment.dto';
import { CreateAppointmentUseCase } from '../../application/use-cases/create-appointment.use-case';
import { accepted, badRequest, internal } from '../http/api-response';
import { makeAppointmentRepository } from '../../infrastructure/factories/repository.factory';
import { makeEventBus } from '../../infrastructure/factories/event-bus.factory';

const repo = makeAppointmentRepository();
const bus = makeEventBus();
const useCase = new CreateAppointmentUseCase(repo, bus);

export const main = async (event: any) => {
  try {
    const payload = JSON.parse(event.body ?? '{}');
    const input = CreateAppointmentSchema.parse(payload);
    const result = await useCase.execute(input);
    if (result.isOk()) return accepted({ message: 'Agendamiento en proceso', ...result.value });
    return internal('Error creando cita', result.error.message);
  } catch (err: any) {
    if (err?.issues) return badRequest('Validación fallida', err.issues);
    return internal('Error creando cita', err?.message);
  }
};
