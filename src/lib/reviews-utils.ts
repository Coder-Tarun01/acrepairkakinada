export interface ReviewItem {
  id: string;
  name: string;
  locality: string;
  serviceType: string;
  rating: number;
  feedback: string;
  date: string; // YYYY-MM-DD
  published: boolean;
  updatedAt?: string;
}

export interface ReviewStats {
  total: number;
  publishedCount: number;
  draftCount: number;
  averageRating: number;
}

export const MAX_REVIEWS = 200;

export const REVIEW_SERVICE_OPTIONS: string[] = [
  'A/C System Repair',
  'A/C Services & Cleaning',
  'A/C System Maintenance',
  'AC Installation',
  'A/C System Dismantlement',
  'A/C System Vent Cleaning',
  'A/C Filter Replacement',
  'HVAC Repair',
  'HVAC System Maintenance',
  'Heating System Repair',
  'Heating System Installation',
  'Heating System Maintenance',
  'Gas Refill / Leak Check',
  'General AC Service',
];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{3,80}$/;
// Guard public review fields against accidentally pasting phone numbers or emails
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_RE = /(?:\+?\d[\s\-().]*){10,}/;

export function todayReviewDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isValidReviewDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === value;
}

export function formatReviewDate(dateStr: string): string {
  if (!isValidReviewDate(dateStr)) return dateStr;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function createReviewId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `rev-${Date.now().toString(36)}-${rand}`;
}

function containsPrivateContactInfo(text: string): boolean {
  if (!text) return false;
  return EMAIL_RE.test(text) || PHONE_RE.test(text);
}

export function validateReviewInput(
  raw: unknown,
  options?: { requireId?: boolean }
): { ok: true; review: Omit<ReviewItem, 'id'> & { id?: string } } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Review payload must be an object.' };
  }

  const record = raw as Record<string, unknown>;
  const id = typeof record.id === 'string' ? record.id.trim() : undefined;
  const name = typeof record.name === 'string' ? record.name.trim() : '';
  const locality = typeof record.locality === 'string' ? record.locality.trim() : '';
  const serviceType = typeof record.serviceType === 'string' ? record.serviceType.trim() : '';
  const ratingNum =
    typeof record.rating === 'number'
      ? record.rating
      : typeof record.rating === 'string'
        ? Number(record.rating)
        : NaN;
  const feedback = typeof record.feedback === 'string' ? record.feedback.trim() : '';
  const date = typeof record.date === 'string' ? record.date.trim() : '';
  const published = typeof record.published === 'boolean' ? record.published : false;
  const updatedAt =
    typeof record.updatedAt === 'string' && record.updatedAt.trim()
      ? record.updatedAt.trim()
      : undefined;

  if (options?.requireId) {
    if (!id || !SAFE_ID_RE.test(id)) {
      return { ok: false, error: 'A valid review ID is required.' };
    }
  } else if (id !== undefined && id !== '' && !SAFE_ID_RE.test(id)) {
    return { ok: false, error: 'Invalid review ID format.' };
  }

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: 'Customer display name is required (2–80 characters).' };
  }

  if (locality.length > 80) {
    return { ok: false, error: 'Locality must be 80 characters or less.' };
  }

  if (serviceType.length < 2 || serviceType.length > 80) {
    return { ok: false, error: 'Service type is required (2–80 characters).' };
  }

  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return { ok: false, error: 'Star rating must be a whole number from 1 to 5.' };
  }

  if (feedback.length < 10 || feedback.length > 1000) {
    return { ok: false, error: 'Customer feedback is required (10–1000 characters).' };
  }

  if (!isValidReviewDate(date)) {
    return { ok: false, error: 'Review date must be a valid YYYY-MM-DD date.' };
  }

  if (
    containsPrivateContactInfo(name) ||
    containsPrivateContactInfo(locality) ||
    containsPrivateContactInfo(feedback)
  ) {
    return {
      ok: false,
      error:
        'Please remove phone numbers or email addresses before saving. Customer private contact details must not be published.',
    };
  }

  return {
    ok: true,
    review: {
      ...(id ? { id } : {}),
      name,
      locality,
      serviceType,
      rating: ratingNum,
      feedback,
      date,
      published,
      ...(updatedAt ? { updatedAt } : {}),
    },
  };
}

export function validateReviews(
  raw: unknown
): { ok: true; reviews: ReviewItem[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, error: 'Reviews data must be an array.' };
  }

  if (raw.length > MAX_REVIEWS) {
    return { ok: false, error: `Maximum of ${MAX_REVIEWS} reviews allowed.` };
  }

  const normalized: ReviewItem[] = [];
  const seenIds = new Set<string>();

  for (let i = 0; i < raw.length; i += 1) {
    const result = validateReviewInput(raw[i], { requireId: true });
    if (!result.ok) {
      return { ok: false, error: `Review #${i + 1}: ${result.error}` };
    }
    const id = result.review.id as string;
    if (seenIds.has(id)) {
      return { ok: false, error: `Duplicate review ID detected: ${id}` };
    }
    seenIds.add(id);
    normalized.push({
      ...result.review,
      id,
    });
  }

  return { ok: true, reviews: normalized };
}

export function sortReviewsByDateDesc(reviews: ReviewItem[]): ReviewItem[] {
  return [...reviews].sort((a, b) => {
    const diff = b.date.localeCompare(a.date);
    if (diff !== 0) return diff;
    return (b.updatedAt || '').localeCompare(a.updatedAt || '');
  });
}

export function computeReviewStats(reviews: ReviewItem[]): ReviewStats {
  const published = reviews.filter((r) => r.published);
  const publishedCount = published.length;
  const total = reviews.length;
  const draftCount = total - publishedCount;
  const averageRating =
    publishedCount > 0
      ? Math.round((published.reduce((sum, r) => sum + r.rating, 0) / publishedCount) * 10) / 10
      : 0;

  return {
    total,
    publishedCount,
    draftCount,
    averageRating,
  };
}
