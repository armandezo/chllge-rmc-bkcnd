# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-07
### Initial release
- Primera versión **completa** del servicio serverless para agendamiento de citas.
- Código fuente (Node.js 20 + TypeScript + Serverless v3) y IaC del stack.
- Endpoints mínimos: `POST /appointments` y `GET /appointments/{insuredId}`.
- Flujo: DynamoDB (**pending**) → SNS → SQS (PE/CL) → RDS → EventBridge → SQS (**confirmación**) → DynamoDB (**completed**).
- Contrato **OpenAPI** (`openapi.yaml` en raíz y `docs/`), **Swagger UI** (`docs/swagger.html`), y colección + ambientes **Postman**.
- Pruebas **unitarias** y **E2E local (memoria)** con Jest.
- Documentación de uso en **README.md** (comandos PowerShell/CMD/Bash/Postman).
- **CI** con GitHub Actions para `yarn test` en cada push/PR.

### Notes
- Secretos gestionados vía **SSM Parameter Store**. No se versionan credenciales.
