import fs from 'node:fs';
import path from 'node:path';
import { getGitHubConfig } from './github';
import {
  sortReviewsByDateDesc,
  validateReviews,
  type ReviewItem,
} from './reviews-utils';

export const REVIEWS_FILE_PATH = path.join(process.cwd(), 'content', 'reviews.json');

export function parseReviewsJson(raw: string): ReviewItem[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    const result = validateReviews(parsed);
    if (result.ok) {
      return sortReviewsByDateDesc(result.reviews);
    }
  } catch {
    // Return empty list safely if JSON is malformed
  }
  return [];
}

export function getLocalReviews(): ReviewItem[] {
  if (!fs.existsSync(REVIEWS_FILE_PATH)) {
    return [];
  }

  try {
    const raw = fs.readFileSync(REVIEWS_FILE_PATH, 'utf8');
    return parseReviewsJson(raw);
  } catch {
    return [];
  }
}

export function saveLocalReviews(reviews: ReviewItem[]): void {
  const dir = path.dirname(REVIEWS_FILE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(REVIEWS_FILE_PATH, serializeReviewsJson(reviews), 'utf8');
}

export function serializeReviewsJson(reviews: ReviewItem[]): string {
  return `${JSON.stringify(sortReviewsByDateDesc(reviews), null, 2)}\n`;
}

/**
 * Fetches reviews for public display (published only).
 * Uses GitHub Contents API with Next.js cache tag 'reviews' when GITHUB_TOKEN is set
 * so Publish/Unpublish updates appear right away via revalidateTag('reviews').
 * Falls back cleanly to local content/reviews.json when GITHUB_TOKEN is absent.
 */
export async function getPublishedReviews(): Promise<ReviewItem[]> {
  const config = getGitHubConfig();

  if (config) {
    try {
      const encodedPath = config.reviewsPath
        .split('/')
        .map((segment) => encodeURIComponent(segment))
        .join('/');
      const url = `https://api.github.com/repos/${encodeURIComponent(
        config.owner
      )}/${encodeURIComponent(config.repo)}/contents/${encodedPath}?ref=${encodeURIComponent(
        config.branch
      )}`;

      const res = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${config.token}`,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
          'User-Agent': 'acrepairkakinada-reviews',
        },
        next: {
          revalidate: 60,
          tags: ['reviews'],
        },
      });

      if (res.ok) {
        const data = (await res.json()) as { type?: string; content?: string };
        if (data.type === 'file' && data.content) {
          const decoded = Buffer.from(data.content.replace(/\n/g, ''), 'base64').toString(
            'utf8'
          );
          return parseReviewsJson(decoded).filter((item) => item.published);
        }
      }

      if (res.status === 404) {
        return [];
      }
    } catch {
      // Fall back to local file copy if GitHub fetch fails transiently
    }
  }

  return getLocalReviews().filter((item) => item.published);
}
