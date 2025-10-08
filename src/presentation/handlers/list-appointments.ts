import { ListAppointmentsUseCase } from '../../application/use-cases/list-appointments.use-case';
import { makeAppointmentRepository } from '../../infrastructure/factories/repository.factory';
import { badRequest, ok, internal } from '../http/api-response';

const repo = makeAppointmentRepository();
const useCase = new ListAppointmentsUseCase(repo);

export const main = async (event: any) => {
  try {
    const insuredId = event.pathParameters?.insuredId;
    if (!insuredId) return badRequest('insuredId es requerido');
    const items = await useCase.execute(insuredId);
    return ok(items);
  } catch (err: any) {
    return internal('Error listando citas', err?.message);
  }
};
