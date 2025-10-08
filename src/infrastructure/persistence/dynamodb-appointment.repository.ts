import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, QueryCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import type { AppointmentRepository } from '../../domain/repositories/appointment.repository';
import type { Appointment, AppointmentStatus } from '../../domain/entities/appointment.entity';
import { env } from '../../shared/env';

const doc = DynamoDBDocumentClient.from(new DynamoDBClient({}));

export class DynamoDbAppointmentRepository implements AppointmentRepository {
  async create(a: Appointment): Promise<void> {
    await doc.send(new PutCommand({
      TableName: env.TABLE_APPOINTMENTS,
      Item: { ...a, insuredIdCreatedAt: `${a.insuredId}#${a.createdAt}` },
      ConditionExpression: 'attribute_not_exists(insuredId) AND attribute_not_exists(createdAt)'
    }));
  }

  async listByInsured(insuredId: string): Promise<Appointment[]> {
    const res = await doc.send(new QueryCommand({
      TableName: env.TABLE_APPOINTMENTS,
      KeyConditionExpression: 'insuredId = :id',
      ExpressionAttributeValues: { ':id': insuredId },
      ScanIndexForward: false
    }));
    return (res.Items ?? []) as Appointment[];
  }

  async updateStatus(
    insuredId: string,
    createdAt: string,
    status: AppointmentStatus
  ): Promise<void> {
    await doc.send(new UpdateCommand({
      TableName: env.TABLE_APPOINTMENTS,
      Key: { insuredId, createdAt },
      UpdateExpression: 'SET #s = :st',
      ExpressionAttributeNames: { '#s': 'status' },
      ExpressionAttributeValues: { ':st': status }
    }));
  }
}
