import mysql from 'mysql2/promise';
export type CountryISO = 'PE' | 'CL';
function cfg(country: CountryISO) {
  if (country === 'PE') {
    return {
      host: process.env.RDS_PE_HOST,
      user: process.env.RDS_PE_USER,
      password: process.env.RDS_PE_PASSWORD,
      database: process.env.RDS_PE_DATABASE,
      port: Number(process.env.RDS_PE_PORT || 3306)
    };
  }
  return {
    host: process.env.RDS_CL_HOST,
    user: process.env.RDS_CL_USER,
    password: process.env.RDS_CL_PASSWORD,
    database: process.env.RDS_CL_DATABASE,
    port: Number(process.env.RDS_CL_PORT || 3306)
  };
}
const pools: Record<string, mysql.Pool> = {};
export function poolFor(country: CountryISO) {
  if (!pools[country]) {
    pools[country] = mysql.createPool({ ...cfg(country), waitForConnections: true, connectionLimit: 2, enableKeepAlive: true });
  }
  return pools[country];
}
