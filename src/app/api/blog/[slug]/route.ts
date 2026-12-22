import { NextRequest, NextResponse } from 'next/server';
import { getLocalPostBySlug, parseMarkdownPost, serializeBlogMarkdown } from '@/lib/blog';
import {
  DEFAULT_AUTHOR,
  deriveExcerpt,
  isValidSlug,
  normalizeTags,
  slugify,
  todayIsoDate,
} from '@/lib/blog-utils';
import {
  GitHubApiError,
  buildPostRepoPath,
  deleteGitHubFile,
  getGitHubConfig,
  getGitHubFile,
  putGitHubFile,
  verifyAdminSecret,
} from '@/lib/github';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid post slug.' }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config) {
    const localPost = getLocalPostBySlug(slug);
    if (!localPost) {
      return NextResponse.json({ error: 'Post not found.' }, { status: 404 });
    }
    return NextResponse.json({
      source: 'local',
      configured: false,
      post: localPost,
    });
  }

  try {
    const repoPath = buildPostRepoPath(config, slug);
    const file = await getGitHubFile(config, repoPath);
    if (!file) {
      return NextResponse.json({ error: 'Post not found in repository.' }, { status: 404 });
    }

    const parsed = parseMarkdownPost(file.decodedContent, slug);
    return NextResponse.json({
      source: 'github',
      configured: true,
      post: {
        ...parsed,
        sha: file.sha,
        path: file.path,
        htmlUrl: file.html_url,
      },
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      return NextResponse.json(
        { error: `GitHub API error: ${err.message}` },
        { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to load blog post from GitHub.' },
      { status: 500 }
    );
  }
}

interface UpdateBlogPayload {
  title?: unknown;
  slug?: unknown;
  content?: unknown;
  excerpt?: unknown;
  author?: unknown;
  date?: unknown;
  tags?: unknown;
  commitMessage?: unknown;
  sha?: unknown;
}

export async function PUT(req: NextRequest, context: RouteContext) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }

  const { slug: originalSlug } = await context.params;
  if (!isValidSlug(originalSlug)) {
    return NextResponse.json({ error: 'Invalid post slug.' }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to edit posts.',
      },
      { status: 500 }
    );
  }

  let body: UpdateBlogPayload;
  try {
    body = (await req.json()) as UpdateBlogPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const rawNextSlug =
    typeof body.slug === 'string' && body.slug.trim() ? body.slug.trim() : originalSlug;
  const nextSlug = slugify(rawNextSlug);
  const content = typeof body.content === 'string' ? body.content.trim() : '';

  if (!title || title.length < 3 || title.length > 180) {
    return NextResponse.json(
      { error: 'Title is required and must be between 3 and 180 characters.' },
      { status: 400 }
    );
  }

  if (!isValidSlug(nextSlug)) {
    return NextResponse.json(
      {
        error:
          'New slug is invalid. Use lowercase letters, numbers, and single hyphens only (e.g., ac-repair-guide).',
      },
      { status: 400 }
    );
  }

  if (!content || content.length < 10) {
    return NextResponse.json(
      { error: 'Markdown content is required (at least 10 characters).' },
      { status: 400 }
    );
  }

  if (content.length > 200_000) {
    return NextResponse.json(
      { error: 'Content is too large (maximum 200,000 characters).' },
      { status: 400 }
    );
  }

  const excerpt =
    typeof body.excerpt === 'string' && body.excerpt.trim()
      ? body.excerpt.trim().slice(0, 320)
      : deriveExcerpt(content);

  const author =
    typeof body.author === 'string' && body.author.trim()
      ? body.author.trim().slice(0, 80)
      : DEFAULT_AUTHOR;

  const rawDate = typeof body.date === 'string' ? body.date.trim() : '';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : todayIsoDate();
  const tags = normalizeTags(body.tags);
  const providedSha =
    typeof body.sha === 'string' && body.sha.trim() ? body.sha.trim() : undefined;

  const originalPath = buildPostRepoPath(config, originalSlug);
  const nextPath = buildPostRepoPath(config, nextSlug);
  const isRename = nextSlug !== originalSlug;
  const safeTitle = title.replace(/[\r\n]+/g, ' ').slice(0, 80);

  const markdown = serializeBlogMarkdown(
    { title, slug: nextSlug, date, excerpt, author, tags },
    content
  );

  try {
    let oldSha = providedSha;
    if (!oldSha) {
      const existingOriginal = await getGitHubFile(config, originalPath);
      if (!existingOriginal) {
        return NextResponse.json(
          { error: `Post "${originalSlug}" was not found in ${originalPath}.` },
          { status: 404 }
        );
      }
      oldSha = existingOriginal.sha;
    }

    if (!isRename) {
      const commitMessage =
        typeof body.commitMessage === 'string' && body.commitMessage.trim()
          ? body.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 140)
          : `chore(blog): update post "${safeTitle}"`;

      const result = await putGitHubFile(config, {
        repoPath: originalPath,
        content: markdown,
        message: commitMessage,
        sha: oldSha,
      });

      return NextResponse.json({
        action: 'updated',
        slug: nextSlug,
        path: result.content.path,
        sha: result.content.sha,
        fileUrl: result.content.html_url,
        commitSha: result.commit.sha,
        commitUrl: result.commit.html_url,
        commitMessage: result.commit.message,
        branch: config.branch,
        message: `Updated "${title}" on branch "${config.branch}". Vercel will automatically rebuild and deploy the site.`,
      });
    }

    // Rename: prevent overwriting an existing post at the destination slug
    const existingTarget = await getGitHubFile(config, nextPath);
    if (existingTarget) {
      return NextResponse.json(
        {
          error: `Cannot rename: another post already exists at ${nextPath}. Choose a different slug.`,
        },
        { status: 409 }
      );
    }

    const createMessage =
      typeof body.commitMessage === 'string' && body.commitMessage.trim()
        ? body.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 140)
        : `chore(blog): rename "${originalSlug}" to "${nextSlug}"`;

    const created = await putGitHubFile(config, {
      repoPath: nextPath,
      content: markdown,
      message: createMessage,
    });

    let warning: string | undefined;
    try {
      await deleteGitHubFile(config, {
        repoPath: originalPath,
        sha: oldSha,
        message: `chore(blog): remove old path "${originalSlug}.md" after rename`,
      });
    } catch (deleteErr) {
      const detail = deleteErr instanceof Error ? deleteErr.message : 'unknown error';
      warning = `Saved new file at ${nextPath}, but could not delete old file ${originalPath} (${detail}). Please delete it manually.`;
    }

    return NextResponse.json({
      action: 'renamed',
      previousSlug: originalSlug,
      slug: nextSlug,
      path: created.content.path,
      sha: created.content.sha,
      fileUrl: created.content.html_url,
      commitSha: created.commit.sha,
      commitUrl: created.commit.html_url,
      commitMessage: created.commit.message,
      branch: config.branch,
      warning,
      message: warning
        ? warning
        : `Renamed "${originalSlug}" to "${nextSlug}" and updated content on branch "${config.branch}". Vercel will automatically rebuild and deploy.`,
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      if (err.status === 404) {
        return NextResponse.json(
          { error: `Post "${originalSlug}" was not found in ${originalPath}.` },
          { status: 404 }
        );
      }
      if (err.status === 409) {
        return NextResponse.json(
          {
            error:
              'Conflict: This post was modified in GitHub since you loaded it. Refresh the post list and try saving again.',
          },
          { status: 409 }
        );
      }
      if (err.status === 401 || err.status === 403) {
        return NextResponse.json(
          {
            error: `GitHub authentication failed (${err.message}). Verify GITHUB_TOKEN has "Contents: Read and write" permission on ${config.owner}/${config.repo}.`,
          },
          { status: err.status }
        );
      }
      return NextResponse.json(
        { error: `GitHub API error: ${err.message}`, details: err.details },
        { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
      );
    }

    return NextResponse.json(
      { error: 'Unexpected error while updating blog post on GitHub.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: 'Invalid post slug.' }, { status: 400 });
  }

  const config = getGitHubConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to delete posts.',
      },
      { status: 500 }
    );
  }

  let providedSha: string | undefined;
  let customMessage: string | undefined;
  try {
    const rawText = await req.text();
    if (rawText.trim()) {
      const body = JSON.parse(rawText) as { sha?: unknown; commitMessage?: unknown };
      if (typeof body.sha === 'string' && body.sha.trim()) {
        providedSha = body.sha.trim();
      }
      if (typeof body.commitMessage === 'string' && body.commitMessage.trim()) {
        customMessage = body.commitMessage
          .replace(/[\r\n]+/g, ' ')
          .trim()
          .slice(0, 140);
      }
    }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const repoPath = buildPostRepoPath(config, slug);

  try {
    let targetSha = providedSha;
    if (!targetSha) {
      const existingFile = await getGitHubFile(config, repoPath);
      if (!existingFile) {
        return NextResponse.json(
          { error: `Post "${slug}" was not found in ${repoPath}.` },
          { status: 404 }
        );
      }
      targetSha = existingFile.sha;
    }

    const commitMessage = customMessage || `chore(blog): delete post "${slug}"`;
    const result = await deleteGitHubFile(config, {
      repoPath,
      sha: targetSha,
      message: commitMessage,
    });

    return NextResponse.json({
      deleted: true,
      slug,
      path: repoPath,
      commitSha: result.commit.sha,
      commitUrl: result.commit.html_url,
      commitMessage: result.commit.message,
      branch: config.branch,
      message: `Deleted "${slug}" from branch "${config.branch}". Vercel will automatically rebuild and remove the page.`,
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      if (err.status === 404) {
        return NextResponse.json(
          { error: `Post "${slug}" was not found in ${repoPath}.` },
          { status: 404 }
        );
      }
      if (err.status === 409) {
        return NextResponse.json(
          {
            error:
              'Conflict: This post was modified in GitHub since you loaded it. Refresh the post list and try deleting again.',
          },
          { status: 409 }
        );
      }
      if (err.status === 401 || err.status === 403) {
        return NextResponse.json(
          {
            error: `GitHub authentication failed (${err.message}). Verify GITHUB_TOKEN has "Contents: Read and write" permission on ${config.owner}/${config.repo}.`,
          },
          { status: err.status }
        );
      }
      return NextResponse.json(
        { error: `GitHub API error: ${err.message}`, details: err.details },
        { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
      );
    }

    return NextResponse.json(
      { error: 'Unexpected error while deleting blog post from GitHub.' },
      { status: 500 }
    );
  }
}
