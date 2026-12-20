import { NextRequest, NextResponse } from 'next/server';
import { getLocalPostBySlug, parseMarkdownPost } from '@/lib/blog';
import { isValidSlug } from '@/lib/blog-utils';
import {
  GitHubApiError,
  buildPostRepoPath,
  deleteGitHubFile,
  getGitHubConfig,
  getGitHubFile,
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
