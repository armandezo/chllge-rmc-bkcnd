import type { SQSHandler } from 'aws-lambda';
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';
import { poolFor } from '../../infrastructure/rds/mysql.client';

const eb = new EventBridgeClient({});

export const main: SQSHandler = async (event) => {
  for (const r of event.Records) {
    const body = JSON.parse(r.body);
    const msg = body.Type ? JSON.parse(body.Message) : body;
    const pool = poolFor('PE');
    const sql = `INSERT INTO appointments (insured_id, schedule_id, country_iso, created_at) VALUES (?, ?, ?, ?)`;
    await pool.execute(sql, [msg.insuredId, String(msg.scheduleId), 'PE', msg.createdAt]);
    await eb.send(new PutEventsCommand({
      Entries: [{ Source: 'appointments', DetailType: 'AppointmentConfirmed', Detail: JSON.stringify({ insuredId: msg.insuredId, createdAt: msg.createdAt }) }]
    }));
  }
};
