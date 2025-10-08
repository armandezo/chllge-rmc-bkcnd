import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import * as path from 'path';
import type { AppointmentRepository } from '../../domain/repositories/appointment.repository';
import type { Appointment, AppointmentStatus } from '../../domain/entities/appointment.entity';

const DB_DIR  = path.join(process.cwd(), '.localdb');
const DB_FILE = path.join(DB_DIR, 'appointments.json');

function ensureStore() {
  if (!existsSync(DB_DIR)) mkdirSync(DB_DIR, { recursive: true });
  if (!existsSync(DB_FILE)) writeFileSync(DB_FILE, '[]', 'utf8');
}

function readAll(): Appointment[] {
  ensureStore();
  const raw = readFileSync(DB_FILE, 'utf8');
  try {
    return JSON.parse(raw) as Appointment[];
  } catch {
    // si se corrompe el archivo, lo reseteamos
    writeFileSync(DB_FILE, '[]', 'utf8');
    return [];
  }
}

function writeAll(data: Appointment[]) {
  ensureStore();
  writeFileSync(DB_FILE, JSON.stringify(data), 'utf8');
}

export class MemoryAppointmentRepository implements AppointmentRepository {
  async create(a: Appointment): Promise<void> {
    const db = readAll();
    db.push(a);
    writeAll(db);
  }

  async listByInsured(insuredId: string): Promise<Appointment[]> {
    const db = readAll();
    return db
      .filter(x => x.insuredId === insuredId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async updateStatus(insuredId: string, createdAt: string, status: AppointmentStatus): Promise<void> {
    const db = readAll();
    const i = db.findIndex(x => x.insuredId === insuredId && x.createdAt === createdAt);
    if (i >= 0) {
      db[i] = { ...db[i], status };
      writeAll(db);
    }
  }

  static __clear() {
    writeAll([]);
  }
}
