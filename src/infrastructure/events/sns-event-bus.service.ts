import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import type { EventBus } from '../../domain/services/event-bus.service';

const sns = new SNSClient({});
const TOPIC_ARN = process.env.SNS_TOPIC_ARN!;

export class SnsEventBus implements EventBus {
  async publishAppointmentCreated(ev: any): Promise<void> {
    await sns.send(new PublishCommand({
      TopicArn: TOPIC_ARN,
      Message: JSON.stringify(ev),
      MessageAttributes: {
        countryISO: { DataType: 'String', StringValue: String(ev.countryISO) }
      }
    }));
  }
}
