import { flags } from '../../shared/env';
import { DynamoDbAppointmentRepository } from '../persistence/dynamodb-appointment.repository';
import { MemoryAppointmentRepository } from '../persistence/memory-appointment.repository';

export const makeAppointmentRepository = () => {
  if (flags.USE_MEMORY) return new MemoryAppointmentRepository();
  return new DynamoDbAppointmentRepository();
};
