import { CreateAppointmentUseCase } from "../../../src/application/use-cases/create-appointment.use-case";
describe("CreateAppointmentUseCase", () => {
    it("crea pending y publica si hay bus/flag", async () => {
        process.env.USE_PIPELINE = "true";
        const repo = { create: jest.fn().mockResolvedValue(undefined) };
        const bus = { publishAppointmentCreated: jest.fn().mockResolvedValue(undefined) };
        const uc = new CreateAppointmentUseCase(repo, bus);
        const res = await uc.execute({ insuredId: "X", scheduleId: 1, countryISO: "PE" });
        expect(res.isOk()).toBe(true);
        expect(repo.create).toHaveBeenCalled();
        expect(bus.publishAppointmentCreated).toHaveBeenCalled();
    });
});
