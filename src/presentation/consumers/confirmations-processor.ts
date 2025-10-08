import type { SQSHandler } from 'aws-lambda';
import { DynamoDbAppointmentRepository } from '../../infrastructure/persistence/dynamodb-appointment.repository';

const repo = new DynamoDbAppointmentRepository();

export const main: SQSHandler = async (event) => {
  for (const r of event.Records) {
    const body = JSON.parse(r.body);
    const evt = body['detail'] ? body : JSON.parse(body);
    const detail = evt.detail || {};
    if (detail.insuredId && detail.createdAt) {
      await repo.updateStatus(detail.insuredId, detail.createdAt, 'completed');
    }
  }
};
