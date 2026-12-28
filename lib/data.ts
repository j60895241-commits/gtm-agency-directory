import fs from 'node:fs';
import path from 'node:path';
import type { Agency } from './config';

const DATA_FILE = path.join(process.cwd(), 'data', 'agencies.json');
const META_FILE = path.join(process.cwd(), 'data', 'meta.json');

export function getAllAgencies(): Agency[] {
  if (!fs.existsSync(DATA_FILE)) return [];
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  return JSON.parse(raw) as Agency[];
}

export function getAgencyBySlug(slug: string): Agency | undefined {
  return getAllAgencies().find((a) => a.slug === slug);
}

export function getAgenciesByStack(stackSlug: string): Agency[] {
  return getAllAgencies().filter((a) => a.stacks.includes(stackSlug));
}

export function getSyncMeta(): { lastSyncedAt: string; totalAgencies: number } {
  if (!fs.existsSync(META_FILE)) {
    return { lastSyncedAt: new Date().toISOString(), totalAgencies: 0 };
  }
  return JSON.parse(fs.readFileSync(META_FILE, 'utf-8'));
}
