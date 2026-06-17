import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import { Report } from './Report';

const DATA_DIR = path.join(process.cwd(), '.data');
const REPORT_DIR = path.join(DATA_DIR, 'reports');

async function ensureDirs() {
  await fs.mkdir(REPORT_DIR, { recursive: true });
}

export class Storage {
  static async saveReport(report: Report): Promise<string> {
    await ensureDirs();
    const id = crypto.randomBytes(8).toString('hex');
    const withId = { ...report, id };
    await fs.writeFile(path.join(REPORT_DIR, `${id}.json`), JSON.stringify(withId, null, 2));
    return id;
  }
  static async getReport(id: string): Promise<Report | null> {
    try {
      const raw = await fs.readFile(path.join(REPORT_DIR, `${id}.json`), 'utf8');
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
}
