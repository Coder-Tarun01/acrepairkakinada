import fs from 'node:fs';
import path from 'node:path';
import { PARTNER_SERVICES } from '@/data/siteData';
import { validateBacklinks, type BacklinkItem } from './backlinks-utils';

export const BACKLINKS_FILE_PATH = path.join(process.cwd(), 'content', 'backlinks.json');

export function parseBacklinksJson(raw: string): BacklinkItem[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    const result = validateBacklinks(parsed);
    if (result.ok) {
      return result.backlinks;
    }
  } catch {
    // Fall back safely if JSON is malformed
  }
  return [];
}

export function getLocalBacklinks(): BacklinkItem[] {
  if (!fs.existsSync(BACKLINKS_FILE_PATH)) {
    return PARTNER_SERVICES.map((item) => ({
      name: item.name,
      url: item.url,
      description: item.description,
    }));
  }

  try {
    const raw = fs.readFileSync(BACKLINKS_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    const result = validateBacklinks(parsed);
    if (result.ok) {
      return result.backlinks;
    }
  } catch {
    // Fall back to static defaults if file cannot be parsed
  }

  return PARTNER_SERVICES.map((item) => ({
    name: item.name,
    url: item.url,
    description: item.description,
  }));
}

export function serializeBacklinksJson(backlinks: BacklinkItem[]): string {
  return `${JSON.stringify(backlinks, null, 2)}\n`;
}
