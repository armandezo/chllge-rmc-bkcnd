const json = (statusCode: number, body: any) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});
export const ok = (data: any) => json(200, data);
export const accepted = (data: any) => json(202, data);
export const badRequest = (msg: string, details?: any) => json(400, { message: msg, details });
export const internal = (msg: string, details?: any) => json(500, { message: msg, details });
