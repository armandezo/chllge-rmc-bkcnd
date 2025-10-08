import { SnsEventBus } from "../../src/infrastructure/events/sns-event-bus.service";
jest.mock("@aws-sdk/client-sns", () => {
    return {
        SNSClient: jest.fn().mockImplementation(() => ({ send: jest.fn().mockResolvedValue({}) })),
        PublishCommand: jest.fn().mockImplementation((args) => args)
    };
});
describe("SnsEventBus", () => {
    const OLD_ENV = process.env;
    beforeAll(() => { process.env = { ...OLD_ENV, SNS_TOPIC_ARN: "arn:aws:sns:us-east-1:123:topic" }; });
    afterAll(() => { process.env = OLD_ENV; });
    it("publica AppointmentCreated", async () => {
        const bus = new SnsEventBus();
        await expect(bus.publishAppointmentCreated({
            insuredId: "U-1",
            scheduleId: 10,
            countryISO: "PE",
            createdAt: new Date().toISOString()
        })).resolves.toBeUndefined();
    });
});
