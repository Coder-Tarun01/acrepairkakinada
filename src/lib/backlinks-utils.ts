export interface BacklinkItem {
  name: string;
  url: string;
  description: string;
}

export const MAX_BACKLINKS = 50;

export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateBacklinks(
  raw: unknown
): { ok: true; backlinks: BacklinkItem[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, error: 'Backlinks payload must be an array.' };
  }

  if (raw.length > MAX_BACKLINKS) {
    return {
      ok: false,
      error: `Maximum of ${MAX_BACKLINKS} backlinks allowed.`,
    };
  }

  const normalized: BacklinkItem[] = [];
  const seenUrls = new Set<string>();

  for (let i = 0; i < raw.length; i += 1) {
    const entry = raw[i];
    if (!entry || typeof entry !== 'object') {
      return { ok: false, error: `Backlink #${i + 1} must be an object.` };
    }

    const record = entry as Record<string, unknown>;
    const name = typeof record.name === 'string' ? record.name.trim() : '';
    const url = typeof record.url === 'string' ? record.url.trim() : '';
    const description =
      typeof record.description === 'string' ? record.description.trim() : '';

    if (name.length < 2 || name.length > 100) {
      return {
        ok: false,
        error: `Backlink #${i + 1}: Name is required (2–100 characters).`,
      };
    }

    if (!isSafeHttpUrl(url)) {
      return {
        ok: false,
        error: `Backlink #${i + 1}: Enter a valid http:// or https:// URL.`,
      };
    }

    if (description.length > 200) {
      return {
        ok: false,
        error: `Backlink #${i + 1}: Description must be 200 characters or less.`,
      };
    }

    const dedupeKey = url.replace(/\/+$/, '').toLowerCase();
    if (seenUrls.has(dedupeKey)) {
      return {
        ok: false,
        error: `Duplicate URL detected for "${name}" (${url}).`,
      };
    }
    seenUrls.add(dedupeKey);

    normalized.push({ name, url, description });
  }

  return { ok: true, backlinks: normalized };
}
