process.env.USE_MEMORY = "true";
import { main as create } from "../../src/presentation/handlers/create-appointment.handler";
import { main as list } from "../../src/presentation/handlers/list-appointments.handler";
describe("[E2E local] Create+List (Memory)", () => {
    it("crea y lista", async () => {
        const payload = { insuredId: "E2E-1", scheduleId: 123, countryISO: "PE" };
        const resCreate = await create({ body: JSON.stringify(payload) });
        expect(resCreate.statusCode).toBe(202);
        const resList = await list({ pathParameters: { insuredId: "E2E-1" } });
        expect(resList.statusCode).toBe(200);
        const arr = JSON.parse(resList.body);
        expect(arr[0].insuredId).toBe("E2E-1");
    });
});
