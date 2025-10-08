import { CreateAppointmentUseCase } from "../../../src/application/use-cases/create-appointment.use-case";

const OLD_ENV = process.env;
beforeAll(() => {
  process.env = {
    ...OLD_ENV,
    USE_PIPELINE: 'true',
    SNS_TOPIC_ARN: 'arn:aws:sns:us-east-1:111111111111:appointments',
    USE_EVENT_BUS: 'true', 
  } as any;
});
afterAll(() => {
  process.env = OLD_ENV;
});


describe("CreateAppointmentUseCase", () => {
  it("crea pending y publica si hay bus/flag", async () => {
    process.env.USE_PIPELINE = "true";
    const repo = { create: jest.fn().mockResolvedValue(undefined) } as any;
    const bus = { publishAppointmentCreated: jest.fn().mockResolvedValue(undefined) } as any;
    const uc = new CreateAppointmentUseCase(repo, bus);
    const res = await uc.execute({ insuredId:"X", scheduleId:1, countryISO:"PE" } as any);
    expect(res.isOk()).toBe(true);
    expect(repo.create).toHaveBeenCalled();
    expect(bus.publishAppointmentCreated).toHaveBeenCalled();
  });
});
