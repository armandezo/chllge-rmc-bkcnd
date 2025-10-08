![CI](https://github.com/armandezo/chllge-rmc-bkcnd/actions/workflows/ci.yml/badge.svg)
![Node](https://img.shields.io/badge/node-20.x-339933?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)
![Serverless](https://img.shields.io/badge/Serverless-v3-FD5750?logo=serverless)
![Tests](https://img.shields.io/badge/tests-Jest%20passing-brightgreen?logo=jest)

# Rimac Appointments – Backend Serverless

Backend **serverless** (Node.js 20 + TypeScript + Serverless v3) para **agendamiento de citas**. Implementa el flujo requerido con **API Gateway**, **Lambdas (HTTP + SQS/EventBridge)**, **DynamoDB**, **SNS**, **SQS**, **EventBridge** y **RDS MySQL** (PE/CL). Sigue principios **SOLID** y **arquitectura limpia (DDD ligera)**.

---

## 📦 Entregables del reto

- **URL REPOSITORIO (público):** `https://github.com/armandezo/chllge-rmc-bkcnd`
- **URL DE DESPLIEGUE (API Gateway):** `https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com`
  - **Paths:** `/appointments` y `/appointments/{{insuredId}}` (⚠️ sin `/dev`)

> ℹ️ **Nota de navegación:** abrir **sólo** la base URL (`https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com`) devuelve `{{"message":"Not Found"}}` por diseño (no hay handler para `/`).  
> Para ver una respuesta en el navegador, usa un path válido como `GET https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050`.  
> El  `POST /appointments` requiere **body JSON** y debe probarse con cliente HTTP (curl/Postman/PowerShell).

---

## 🔌 Endpoints

### POST `/appointments`
Crea una cita en **DynamoDB** con `status=pending`. Si `USE_PIPELINE=true`, publica evento en **SNS** que enruta a **SQS** por país; una Lambda por país persiste en **RDS** y más tarde llega una confirmación vía **EventBridge→SQS** para actualizar a `completed`.

**Request**
```json
{{
  "insuredId": "INS-PE-8050",
  "scheduleId": 12345,
  "countryISO": "PE",
  "email": "user@example.com",
  "notes": "Paciente con dolor de cabeza"
}}
```

**Response 202**
```json
{{
  "status": "pending",
  "insuredId": "INS-PE-8050",
  "scheduleId": 12345,
  "countryISO": "PE",
  "createdAt": "2025-10-07T18:05:00.000Z"
}}
```

**Errores:** `400` (payload inválido), `500` (error interno).

---

### GET `/appointments/{{insuredId}}`
Lista las citas de un asegurado (orden desc. por `createdAt`).

**Response 200**
```json
{{
  "items": [
    {{
      "insuredId": "INS-PE-8050",
      "scheduleId": 12345,
      "countryISO": "PE",
      "status": "completed",
      "createdAt": "2025-10-07T18:05:00.000Z",
      "notes": "Paciente con dolor de cabeza"
    }}
  ]
}}
```

---

## 🧭 Arquitectura (resumen del flujo)

1. **API Gateway** → **Lambda** `create-appointment`.  
2. **DynamoDB**: inserta item `pending`.  
3. Si `USE_PIPELINE=true`: **SNS (topic)** publica evento → **SQS (PE/CL)** según `countryISO`.  
4. **Consumers por país** (`appointment-pe-processor` / `appointment-cl-processor`) leen SQS y guardan en **RDS MySQL** (`appointments_pe` / `appointments_cl`).  
5. **EventBridge** emite confirmación → **SQS confirmations** → `confirmations-processor`.  
6. `confirmations-processor` actualiza item a **`completed`** en DynamoDB.  
7. **GET** lista por `insuredId` desde DynamoDB.

```mermaid
graph LR
  A[Client] --> B[API Gateway]
  B --> C[Lambda: create-appointment]
  C --> D[(DynamoDB: appointments)]
  C -- "USE_PIPELINE=true" --> E[[SNS: AppointmentsTopic]]

  E --> Q1[[SQS: pe-appointments]]
  E --> Q2[[SQS: cl-appointments]]

  Q1 --> L1[Lambda: appointment-pe-processor]
  Q2 --> L2[Lambda: appointment-cl-processor]
  L1 --> R1[(RDS: appointments_pe)]
  L2 --> R2[(RDS: appointments_cl)]

  EB[EventBridge] --> Q3[[SQS: confirmations]]
  Q3 --> U1[Lambda: confirmations-processor]
  U1 --> D

  B --> G[Lambda: list-appointments]
  G --> D
```

---

## 🚀 Cómo ejecutar / probar

### En AWS (despliegue real)
**Base URL:** `https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com`

**PowerShell**
```powershell
# POST /appointments
$body = @{
  insuredId = "INS-PE-8050"
  scheduleId = 12345
  countryISO = "PE"
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
  -Uri "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments" `
  -ContentType "application/json" -Body $body | ConvertTo-Json -Depth 5

# GET /appointments/{{insuredId}}
Invoke-RestMethod -Method Get `
  -Uri "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050" `
  | ConvertTo-Json -Depth 5
```

**CMD (Windows)**
```cmd
REM POST
curl.exe --request POST ^
  --url https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments ^
  --header "Content-Type: application/json" ^
  --data "{{\\"insuredId\\":\\"INS-PE-8050\\",\\"scheduleId\\":12345,\\"countryISO\\":\\"PE\\"}}"

REM GET
curl.exe --request GET ^
  --url https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050
```

**Bash (Git Bash/WSL/macOS/Linux)**
```bash
curl -i -X POST "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments" \
  -H "Content-Type: application/json" \
  -d '{{"insuredId":"INS-PE-8050","scheduleId":12345,"countryISO":"PE"}}'

curl -i "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050"
```

### Local (sin AWS)
```bash
corepack yarn install
corepack yarn build
USE_MEMORY=true corepack yarn dev   # http://localhost:3000
```

**Prueba rápida local**
```bash
curl -i -X POST "http://localhost:3000/appointments" \
  -H "Content-Type: application/json" \
  -d '{{"insuredId":"INS-LOCAL-1","scheduleId":1001,"countryISO":"PE"}}'

curl -i "http://localhost:3000/appointments/INS-LOCAL-1"
```

---

## 📑 OpenAPI / Swagger / Postman

- **OpenAPI**: `openapi.yaml` (raíz) y `docs/openapi.yaml` (idénticos).  
  ```yaml
  servers:
    - url: https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com
      description: API Gateway (invoke URL real)
  ```
- **Swagger UI**: `docs/swagger.html` (abrir localmente o como file).  
- **Postman**: `docs/postman/rimac-appointments.postman_collection.json`.  
  - **Rimac - Dev (AWS)** → `baseUrl = https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com`
  - **Rimac - Local** → `baseUrl = http://localhost:3000`

---

## 🧪 Pruebas

- **Unit tests**: handlers (create/list), use-cases (create/list), infraestructura (SNS bus).  
- **E2E local (memoria)**: `tests/e2e/flow.memory.spec.ts` valida POST+GET sin AWS.  
- **Matriz**: `docs/testing-matrix.md`.

```bash
corepack yarn test
```

---

## 🗂️ Estructura de carpetas

```
rimac-appointments-ms/
  .localdb/appointments.json
  docs/
    postman/rimac-appointments.postman_collection.json
    openapi.yaml
    swagger.html
    testing-matrix.md
  requests/appointments.http
  scripts/seed/seed-rds.ts
  src/
    application/
      dtos/create-appointment.dto.ts
      use-cases/{create-appointment.use-case.ts,list-appointments.use-case.ts}
    domain/
      entities/appointment.entity.ts
      errors/domain.error.ts
      repositories/appointment.repository.ts
      services/event-bus.service.ts
    infrastructure/
      events/sns-event-bus.service.ts
      factories/{event-bus.factory.ts,repository.factory.ts}
      persistence/{dynamodb-appointment.repository.ts,memory-appointment.repository.ts}
      rds/mysql.client.ts
    presentation/
      consumers/{appointment-cl-processor.ts,appointment-pe-processor.ts,confirmations-processor.ts}
      handlers/{create-appointment.ts,list-appointments.ts}
      http/api-response.ts
    shared/{env.ts,logger.ts}
  tests/
    e2e/{flow.memory.spec.ts,flow.memory.spec.js}
    unit/
      application/{create-appointment.use-case.spec.ts,list-appointments.use-case.spec.ts,.js}
      infrastructure/{sns-event-bus.service.spec.ts,.js}
      presentation/{create-appointment.handler.spec.ts,list-appointments.handler.spec.ts,.js}
  .env.example
  openapi.yaml
  serverless.yml
  jest.config.ts
  package.json
  tsconfig.json
```

---

## 🔐 Seguridad / 📈 Observabilidad / 💸 Costos

- **Secretos** sólo en **SSM**; nada sensible versionado.  
- **Logs** estructurados (`src/shared/logger.ts`).  
- **Costos** bajos por uso on-demand (DDB, SQS/SNS, Lambdas, EventBridge).

---

## ✅ Alineamiento con el reto

- Serverless + TypeScript + Node 20.  
- 2 endpoints mínimos (POST/GET).  
- DynamoDB (pending) → SNS → SQS (PE/CL) → RDS.  
- EventBridge → SQS → actualización a completed.  
- OpenAPI/Swagger + Postman + guía.  
- Pruebas unitarias + E2E local.  
- SOLID + Clean/DDD ligera + patrón Factory/Repository.  
- Documentación de uso (este README + `docs/`).

---

## ⚙️ Despliegue

```bash
corepack yarn install
corepack yarn build
corepack yarn deploy --stage dev
```

**Flags**
- `USE_MEMORY=true` → evita dependencias reales (útil local/E2E).
- `USE_PIPELINE=true` → publica a SNS/SQS y activa consumers (en ambientes con infraestructura).

**Credenciales RDS (SSM Parameter Store)**
- `/rimac/<stage>/rds/pe/{{host|user|password|database}}`
- `/rimac/<stage>/rds/cl/{{host|user|password|database}}`

> **RDS no se crea por código** (asumido del reto). DynamoDB/SNS/SQS/EventBridge/API Gateway/Lambdas sí están definidos en `serverless.yml`.

---

## 👤 Autor
Armando Fernández Oré – 2025
