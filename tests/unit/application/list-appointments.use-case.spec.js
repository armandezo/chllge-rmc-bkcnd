import { ListAppointmentsUseCase } from "../../../src/application/use-cases/list-appointments.use-case";
describe("ListAppointmentsUseCase", () => {
    it("lista por asegurado", async () => {
        const repo = { listByInsured: jest.fn().mockResolvedValue([{ insuredId: "L-1" }]) };
        const uc = new ListAppointmentsUseCase(repo);
        const out = await uc.execute("L-1");
        expect(out[0].insuredId).toBe("L-1");
    });
});
