# Matriz de pruebas
| Tipo | Área | Qué cubre | Archivo |
|-----:|:-----|:----------|:--------|
| Unit | Handler | Crear cita retorna 202 | `tests/unit/presentation/create-appointment.handler.spec.ts` |
| Unit | Handler | Listar retorna 200 con items | `tests/unit/presentation/list-appointments.handler.spec.ts` |
| Unit | Use Case | Create publica en bus con flag | `tests/unit/application/create-appointment.use-case.spec.ts` |
| Unit | Use Case | List por asegurado | `tests/unit/application/list-appointments.use-case.spec.ts` |
| Unit | Infra | SNS EventBus publica OK | `tests/unit/infrastructure/sns-event-bus.service.spec.ts` |
| E2E local | Flow | Create + List (Memory repo) | `tests/e2e/flow.memory.spec.ts` |
