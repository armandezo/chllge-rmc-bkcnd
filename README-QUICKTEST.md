# QUICK TEST – Rimac Appointments API

Este documento es para **probar rápido** los 2 endpoints en cualquier entorno.

**Base URL (AWS):** `https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com`  
**Paths:** `/appointments` y `/appointments/{insuredId}`

---

## PowerShell

```powershell
# POST
$body = @{ insuredId="INS-PE-8050"; scheduleId=12345; countryISO="PE" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments" -ContentType "application/json" -Body $body | ConvertTo-Json -Depth 5

# GET
Invoke-RestMethod -Method Get  -Uri "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050" | ConvertTo-Json -Depth 5
```

## CMD (Windows)

```cmd
curl.exe -i -X POST ^
  --url https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments ^
  --header "Content-Type: application/json" ^
  --data "{\"insuredId\":\"INS-PE-8050\",\"scheduleId\":12345,\"countryISO\":\"PE\"}"

curl.exe -i --url https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050
```

## Bash (Git Bash / WSL / macOS / Linux)

```bash
curl -i -X POST "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments"   -H "Content-Type: application/json"   -d '{"insuredId":"INS-PE-8050","scheduleId":12345,"countryISO":"PE"}'

curl -i "https://gpq5o6djbe.execute-api.us-east-1.amazonaws.com/appointments/INS-PE-8050"
```

---

## Local (sin AWS)

1) Levantar:
```bash
corepack yarn install
corepack yarn build
USE_MEMORY=true corepack yarn dev   # http://localhost:3000
```

2) Probar:
```bash
curl -i -X POST "http://localhost:3000/appointments"   -H "Content-Type: application/json"   -d '{"insuredId":"INS-LOCAL-1","scheduleId":1001,"countryISO":"PE"}'

curl -i "http://localhost:3000/appointments/INS-LOCAL-1"
```
