export const env = {
  TABLE_APPOINTMENTS: process.env.TABLE_APPOINTMENTS ?? ''
};
export const flags = {
  USE_MEMORY: process.env.USE_MEMORY === 'true',
  USE_PIPELINE: process.env.USE_PIPELINE === 'true'
};
