import mysql from 'mysql2/promise';
import net from 'node:net';

async function tcpCheck(host: string, port: number, label: string) {
  console.log(`[TCP] Probing ${label} ${host}:${port} ...`);
  await new Promise<void>((resolve, reject) => {
    const socket = new net.Socket();
    socket.setTimeout(3000);
    socket.once('connect', () => { console.log(`[TCP] ${label} OK`); socket.destroy(); resolve(); });
    socket.once('timeout', () => { socket.destroy(); reject(new Error(`[TCP] ${label} TIMEOUT`)); });
    socket.once('error', (err) => { socket.destroy(); reject(err); });
    socket.connect(port, host);
  });
}

async function seedOne(prefix: string, cfg: any, country: 'PE' | 'CL') {
  await tcpCheck(cfg.host, cfg.port, `${prefix} socket`);

  const conn = await mysql.createConnection({
    host: cfg.host,
    user: cfg.user,
    password: cfg.password,
    port: cfg.port,
    connectTimeout: 5000
  });

  await conn.query('CREATE DATABASE IF NOT EXISTS ??', [cfg.database]);

  await conn.changeUser({ database: cfg.database });

  await conn.query(`
    CREATE TABLE IF NOT EXISTS appointments (
      id BIGINT AUTO_INCREMENT PRIMARY KEY,
      insured_id VARCHAR(64) NOT NULL,
      schedule_id VARCHAR(64) NOT NULL,
      country_iso CHAR(2) NOT NULL,
      created_at VARCHAR(40) NOT NULL,
      created_ts TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  const now = new Date().toISOString();
  await conn.execute(
    'INSERT INTO appointments (insured_id, schedule_id, country_iso, created_at) VALUES (?, ?, ?, ?)',
    [`SEED-${country}-1`, '1001', country, now]
  );

  await conn.end();
  console.log(prefix, 'OK');
}

export async function main() {
  const pe = {
    host: process.env.RDS_PE_HOST!,
    user: process.env.RDS_PE_USER!,
    password: process.env.RDS_PE_PASSWORD!,
    database: process.env.RDS_PE_DATABASE!,
    port: Number(process.env.RDS_PE_PORT || 3306)
  };
  const cl = {
    host: process.env.RDS_CL_HOST!,
    user: process.env.RDS_CL_USER!,
    password: process.env.RDS_CL_PASSWORD!,
    database: process.env.RDS_CL_DATABASE!,
    port: Number(process.env.RDS_CL_PORT || 3306)
  };

  console.log('ENV PE:', pe.host, pe.database, pe.port);
  console.log('ENV CL:', cl.host, cl.database, cl.port);

  await seedOne('[PE]', pe, 'PE');
  await seedOne('[CL]', cl, 'CL');
  console.log('Seed RDS completo');
  return { ok: true };
}
