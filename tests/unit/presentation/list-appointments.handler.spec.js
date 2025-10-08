jest.mock("../../../src/infrastructure/factories/repository.factory", () => ({
    makeAppointmentRepository: () => ({ listByInsured: async () => [{ insuredId: "Z-1" }] })
}));
import { main as handler } from "../../../src/presentation/handlers/list-appointments.handler";
describe("list-appointments.handler", () => {
    it("200 y devuelve items", async () => {
        const res = await handler({ pathParameters: { insuredId: "Z-1" } });
        expect(res.statusCode).toBe(200);
        const items = JSON.parse(res.body);
        expect(items[0].insuredId).toBe("Z-1");
    });
});
