import { NextRequest, NextResponse } from 'next/server';
import {
  getLocalBacklinks,
  parseBacklinksJson,
  serializeBacklinksJson,
} from '@/lib/backlinks';
import { validateBacklinks } from '@/lib/backlinks-utils';
import {
  GitHubApiError,
  getGitHubConfig,
  getGitHubFile,
  getPublicRepoTarget,
  putGitHubFile,
  verifyAdminSecret,
} from '@/lib/github';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }

  const config = getGitHubConfig();
  const repoTarget = getPublicRepoTarget();

  if (!config) {
    return NextResponse.json({
      configured: false,
      source: 'local',
      path: repoTarget.backlinksPath,
      repo: repoTarget,
      backlinks: getLocalBacklinks(),
      message:
        'GITHUB_TOKEN is not set in environment variables. Showing local backlinks (read-only until GITHUB_TOKEN is configured).',
    });
  }

  try {
    const file = await getGitHubFile(config, config.backlinksPath);
    if (!file) {
      return NextResponse.json({
        configured: true,
        source: 'default',
        path: config.backlinksPath,
        repo: repoTarget,
        sha: undefined,
        backlinks: getLocalBacklinks(),
      });
    }

    return NextResponse.json({
      configured: true,
      source: 'github',
      path: file.path,
      htmlUrl: file.html_url,
      repo: repoTarget,
      sha: file.sha,
      backlinks: parseBacklinksJson(file.decodedContent),
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      return NextResponse.json(
        { error: `GitHub API error: ${err.message}`, details: err.details },
        { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to load backlinks from GitHub.' },
      { status: 500 }
    );
  }
}

interface UpdateBacklinksPayload {
  backlinks?: unknown;
  sha?: unknown;
  commitMessage?: unknown;
}

export async function PUT(req: NextRequest) {
  const adminSecret = req.headers.get('x-admin-secret');
  const auth = verifyAdminSecret(adminSecret);
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.error, authRequired: auth.status === 401 },
      { status: auth.status }
    );
  }

  const config = getGitHubConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to update backlinks.',
      },
      { status: 500 }
    );
  }

  let body: UpdateBacklinksPayload;
  try {
    body = (await req.json()) as UpdateBacklinksPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const validated = validateBacklinks(body.backlinks);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const providedSha =
    typeof body.sha === 'string' && body.sha.trim() ? body.sha.trim() : undefined;
  const commitMessage =
    typeof body.commitMessage === 'string' && body.commitMessage.trim()
      ? body.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 140)
      : `chore(backlinks): update partner backlinks (${validated.backlinks.length})`;

  try {
    let targetSha = providedSha;
    if (!targetSha) {
      const existing = await getGitHubFile(config, config.backlinksPath);
      targetSha = existing?.sha;
    }

    const jsonContent = serializeBacklinksJson(validated.backlinks);
    const result = await putGitHubFile(config, {
      repoPath: config.backlinksPath,
      content: jsonContent,
      message: commitMessage,
      sha: targetSha,
    });

    return NextResponse.json({
      backlinks: validated.backlinks,
      path: result.content.path,
      sha: result.content.sha,
      fileUrl: result.content.html_url,
      commitSha: result.commit.sha,
      commitUrl: result.commit.html_url,
      commitMessage: result.commit.message,
      branch: config.branch,
      message: `Saved ${validated.backlinks.length} backlink${
        validated.backlinks.length === 1 ? '' : 's'
      } to ${result.content.path} on branch "${config.branch}". Vercel will automatically rebuild and update the footer.`,
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      if (err.status === 409) {
        return NextResponse.json(
          {
            error:
              'Conflict: Backlinks were modified in GitHub since you loaded them. Refresh and try saving again.',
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
      { error: 'Unexpected error while saving backlinks to GitHub.' },
      { status: 500 }
    );
  }
}
