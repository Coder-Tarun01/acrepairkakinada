import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import {
  getLocalReviews,
  parseReviewsJson,
  saveLocalReviews,
  serializeReviewsJson,
} from '@/lib/reviews';
import {
  MAX_REVIEWS,
  computeReviewStats,
  createReviewId,
  sortReviewsByDateDesc,
  validateReviewInput,
  type ReviewItem,
} from '@/lib/reviews-utils';
import {
  GitHubApiError,
  getGitHubConfig,
  getGitHubFile,
  getPublicRepoTarget,
  putGitHubFile,
  verifyAdminSecret,
  type GitHubConfig,
} from '@/lib/github';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function revalidatePublicSite() {
  try {
    revalidateTag('reviews');
    revalidatePath('/');
  } catch {
    // Ignore outside request cache contexts
  }
}

function canWriteLocally(config: GitHubConfig | null): boolean {
  return !config && !process.env.VERCEL;
}

async function loadReviewsForMutation(config: GitHubConfig | null): Promise<{
  reviews: ReviewItem[];
  sha?: string;
}> {
  if (config) {
    const file = await getGitHubFile(config, config.reviewsPath);
    if (!file) {
      return { reviews: [], sha: undefined };
    }
    return {
      reviews: parseReviewsJson(file.decodedContent),
      sha: file.sha,
    };
  }
  return { reviews: getLocalReviews(), sha: undefined };
}

async function persistReviews(
  config: GitHubConfig | null,
  reviews: ReviewItem[],
  commitMessage: string,
  sha?: string
): Promise<{
  source: 'github' | 'local';
  reviews: ReviewItem[];
  sha?: string;
  commitUrl?: string;
  path: string;
  branch?: string;
}> {
  const sorted = sortReviewsByDateDesc(reviews);

  if (config) {
    const jsonContent = serializeReviewsJson(sorted);
    const result = await putGitHubFile(config, {
      repoPath: config.reviewsPath,
      content: jsonContent,
      message: commitMessage,
      sha,
    });
    revalidatePublicSite();
    return {
      source: 'github',
      reviews: sorted,
      sha: result.content.sha,
      commitUrl: result.commit.html_url,
      path: result.content.path,
      branch: config.branch,
    };
  }

  if (canWriteLocally(config)) {
    saveLocalReviews(sorted);
    revalidatePublicSite();
    return {
      source: 'local',
      reviews: sorted,
      path: 'content/reviews.json',
    };
  }

  throw new GitHubApiError(
    'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to manage reviews.',
    500
  );
}

function handleMutationError(err: unknown) {
  if (err instanceof GitHubApiError) {
    if (err.status === 409) {
      return NextResponse.json(
        {
          error:
            'Conflict: Reviews were updated elsewhere in GitHub since you loaded them. Please refresh and try again.',
        },
        { status: 409 }
      );
    }
    if (err.status === 401 || err.status === 403) {
      return NextResponse.json(
        {
          error: `GitHub authentication failed (${err.message}). Verify GITHUB_TOKEN has "Contents: Read and write" permission.`,
        },
        { status: err.status }
      );
    }
    return NextResponse.json(
      { error: err.message, details: err.details },
      { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
    );
  }

  return NextResponse.json(
    { error: 'Unexpected error while saving customer reviews.' },
    { status: 500 }
  );
}

function authorize(req: NextRequest) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }
  return null;
}

export async function GET(req: NextRequest) {
  const authError = authorize(req);
  if (authError) return authError;

  const config = getGitHubConfig();
  const repoTarget = getPublicRepoTarget();

  if (!config) {
    const reviews = getLocalReviews();
    return NextResponse.json({
      configured: false,
      writable: canWriteLocally(config),
      source: 'local',
      path: repoTarget.reviewsPath,
      repo: repoTarget,
      reviews,
      stats: computeReviewStats(reviews),
      message: canWriteLocally(config)
        ? 'GITHUB_TOKEN is not set. Saving locally to content/reviews.json for local testing.'
        : 'GITHUB_TOKEN is not set in environment variables. Configure GITHUB_TOKEN to save reviews in production.',
    });
  }

  try {
    const file = await getGitHubFile(config, config.reviewsPath);
    const reviews = file ? parseReviewsJson(file.decodedContent) : [];
    return NextResponse.json({
      configured: true,
      writable: true,
      source: 'github',
      path: file?.path || config.reviewsPath,
      htmlUrl: file?.html_url,
      repo: repoTarget,
      sha: file?.sha,
      reviews,
      stats: computeReviewStats(reviews),
    });
  } catch (err) {
    return handleMutationError(err);
  }
}

export async function POST(req: NextRequest) {
  const authError = authorize(req);
  if (authError) return authError;

  let body: { review?: unknown };
  try {
    body = (await req.json()) as { review?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const validated = validateReviewInput(body.review ?? body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config && !canWriteLocally(config)) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables.',
      },
      { status: 500 }
    );
  }

  try {
    const current = await loadReviewsForMutation(config);
    if (current.reviews.length >= MAX_REVIEWS) {
      return NextResponse.json(
        { error: `Maximum of ${MAX_REVIEWS} reviews reached.` },
        { status: 400 }
      );
    }

    const newReview: ReviewItem = {
      ...validated.review,
      id: createReviewId(),
      updatedAt: new Date().toISOString(),
    };

    const nextReviews = [newReview, ...current.reviews];
    const saved = await persistReviews(
      config,
      nextReviews,
      `feat(reviews): add ${newReview.published ? 'published' : 'draft'} review by ${newReview.name}`.slice(
        0,
        140
      ),
      current.sha
    );

    return NextResponse.json(
      {
        ...saved,
        review: newReview,
        stats: computeReviewStats(saved.reviews),
        message: newReview.published
          ? `Review by "${newReview.name}" published and live on the homepage.`
          : `Review by "${newReview.name}" saved as unpublished draft.`,
      },
      { status: 201 }
    );
  } catch (err) {
    return handleMutationError(err);
  }
}

export async function PUT(req: NextRequest) {
  const authError = authorize(req);
  if (authError) return authError;

  let body: { review?: unknown };
  try {
    body = (await req.json()) as { review?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const validated = validateReviewInput(body.review ?? body, { requireId: true });
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config && !canWriteLocally(config)) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables.',
      },
      { status: 500 }
    );
  }

  try {
    const current = await loadReviewsForMutation(config);
    const id = validated.review.id as string;
    const idx = current.reviews.findIndex((r) => r.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    const updated: ReviewItem = {
      ...validated.review,
      id,
      updatedAt: new Date().toISOString(),
    };

    const nextReviews = [...current.reviews];
    nextReviews[idx] = updated;

    const saved = await persistReviews(
      config,
      nextReviews,
      `chore(reviews): update review by ${updated.name}`.slice(0, 140),
      current.sha
    );

    return NextResponse.json({
      ...saved,
      review: updated,
      stats: computeReviewStats(saved.reviews),
      message: updated.published
        ? `Review by "${updated.name}" updated and published on the homepage.`
        : `Review by "${updated.name}" updated (currently unpublished).`,
    });
  } catch (err) {
    return handleMutationError(err);
  }
}

export async function PATCH(req: NextRequest) {
  const authError = authorize(req);
  if (authError) return authError;

  let body: { id?: unknown; published?: unknown };
  try {
    body = (await req.json()) as { id?: unknown; published?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  if (!id || typeof body.published !== 'boolean') {
    return NextResponse.json(
      { error: 'Valid review id and published boolean are required.' },
      { status: 400 }
    );
  }

  const config = getGitHubConfig();
  if (!config && !canWriteLocally(config)) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables.',
      },
      { status: 500 }
    );
  }

  try {
    const current = await loadReviewsForMutation(config);
    const idx = current.reviews.findIndex((r) => r.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    const updated: ReviewItem = {
      ...current.reviews[idx],
      published: body.published,
      updatedAt: new Date().toISOString(),
    };

    const nextReviews = [...current.reviews];
    nextReviews[idx] = updated;

    const saved = await persistReviews(
      config,
      nextReviews,
      `chore(reviews): ${updated.published ? 'publish' : 'unpublish'} review by ${updated.name}`.slice(
        0,
        140
      ),
      current.sha
    );

    return NextResponse.json({
      ...saved,
      review: updated,
      stats: computeReviewStats(saved.reviews),
      message: updated.published
        ? `Published review by "${updated.name}". It is now visible on the homepage.`
        : `Unpublished review by "${updated.name}". It is now hidden from the homepage.`,
    });
  } catch (err) {
    return handleMutationError(err);
  }
}

export async function DELETE(req: NextRequest) {
  const authError = authorize(req);
  if (authError) return authError;

  const urlId = req.nextUrl.searchParams.get('id')?.trim() || '';
  let id = urlId;
  if (!id) {
    try {
      const body = (await req.json()) as { id?: unknown };
      if (typeof body.id === 'string') id = body.id.trim();
    } catch {
      // No body
    }
  }

  if (!id) {
    return NextResponse.json({ error: 'Review id is required.' }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config && !canWriteLocally(config)) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables.',
      },
      { status: 500 }
    );
  }

  try {
    const current = await loadReviewsForMutation(config);
    const target = current.reviews.find((r) => r.id === id);
    if (!target) {
      return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
    }

    const nextReviews = current.reviews.filter((r) => r.id !== id);
    const saved = await persistReviews(
      config,
      nextReviews,
      `chore(reviews): delete review by ${target.name}`.slice(0, 140),
      current.sha
    );

    return NextResponse.json({
      ...saved,
      deletedId: id,
      stats: computeReviewStats(saved.reviews),
      message: `Deleted review by "${target.name}".`,
    });
  } catch (err) {
    return handleMutationError(err);
  }
}
