import { main as handler } from '../../../src/presentation/handlers/create-appointment.handler';
jest.mock('../../../src/infrastructure/persistence/dynamodb-appointment.repository.ts', () => ({
    DynamoDbAppointmentRepository: jest.fn().mockImplementation(() => ({
        create: jest.fn().mockResolvedValue(undefined),
        listByInsured: jest.fn()
    }))
}));
jest.mock('../../../src/infrastructure/events/sns-event-bus.service.ts', () => ({
    SnsEventBus: jest.fn().mockImplementation(() => ({
        publishAppointmentCreated: jest.fn().mockResolvedValue(undefined)
    }))
}));
describe('create-appointment.handler', () => {
    it('retorna 202 cuando se crea', async () => {
        const event = { body: JSON.stringify({ insuredId: '1', scheduleId: 1, countryISO: 'PE', email: 'a@b.com' }) };
        const res = await handler(event);
        expect(res.statusCode).toBe(202);
    });
});
