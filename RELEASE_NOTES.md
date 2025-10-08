# Release v1.0.0 – Initial Release

Primera versión **completa** del servicio serverless para agendamiento de citas.

## Highlights
- **Endpoints**: `POST /appointments` y `GET /appointments/{insuredId}`.
- **Flujo**: DynamoDB (**pending**) → SNS → SQS (PE/CL) → RDS → EventBridge → SQS (**confirmación**) → DynamoDB (**completed**).
- **Infra**: API Gateway + Lambdas (HTTP + SQS/EventBridge) + DynamoDB + SNS + SQS + EventBridge + RDS MySQL (PE/CL).
- **Contrato**: OpenAPI (`openapi.yaml`) y Swagger UI (`docs/swagger.html`).
- **Pruebas**: unitarias + E2E local (memoria) con Jest.
- **Docs**: README con comandos PowerShell/CMD/Bash + colección y ambientes Postman.
- **CI**: GitHub Actions para `yarn test` en cada push/PR.

## Notas
- Secretos en **SSM Parameter Store**. Sin credenciales en el repo.
