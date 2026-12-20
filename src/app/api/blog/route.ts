import { NextRequest, NextResponse } from 'next/server';
import {
  getAllLocalPosts,
  parseMarkdownPost,
  serializeBlogMarkdown,
} from '@/lib/blog';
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
  getGitHubConfig,
  getGitHubFile,
  getPublicRepoTarget,
  listGitHubBlogFiles,
  putGitHubFile,
  verifyAdminSecret,
} from '@/lib/github';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface SaveBlogPayload {
  title?: unknown;
  slug?: unknown;
  content?: unknown;
  excerpt?: unknown;
  author?: unknown;
  date?: unknown;
  tags?: unknown;
  commitMessage?: unknown;
  sha?: unknown;
  mode?: unknown;
}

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
    const localPosts = getAllLocalPosts().map((post) => ({
      ...post,
      source: 'local' as const,
    }));
    return NextResponse.json({
      configured: false,
      message:
        'GITHUB_TOKEN is not set in environment variables. Showing local repository files (read-only until GITHUB_TOKEN is configured).',
      repo: repoTarget,
      posts: localPosts,
    });
  }

  try {
    const files = await listGitHubBlogFiles(config);
    const posts = await Promise.all(
      files.map(async (file) => {
        const fetched = await getGitHubFile(config, file.path);
        const fallbackSlug = file.name.replace(/\.md$/, '');
        if (!fetched) {
          return {
            title: fallbackSlug,
            slug: fallbackSlug,
            date: todayIsoDate(),
            excerpt: '',
            author: DEFAULT_AUTHOR,
            tags: [] as string[],
            readingTimeMinutes: 1,
            sha: file.sha,
            path: file.path,
            source: 'github' as const,
          };
        }

        const parsed = parseMarkdownPost(fetched.decodedContent, fallbackSlug);
        const { content: _content, ...summary } = parsed;
        void _content;
        return {
          ...summary,
          sha: fetched.sha,
          path: fetched.path,
          htmlUrl: fetched.html_url,
          source: 'github' as const,
        };
      })
    );

    posts.sort((a, b) => {
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (!Number.isNaN(diff) && diff !== 0) {
        return diff;
      }
      return a.title.localeCompare(b.title);
    });

    return NextResponse.json({
      configured: true,
      repo: repoTarget,
      posts,
    });
  } catch (err) {
    if (err instanceof GitHubApiError) {
      return NextResponse.json(
        {
          error: `GitHub API error: ${err.message}`,
          details: err.details,
        },
        { status: err.status >= 400 && err.status < 600 ? err.status : 502 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to fetch blog posts from GitHub.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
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
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to publish posts.',
      },
      { status: 500 }
    );
  }

  let body: SaveBlogPayload;
  try {
    body = (await req.json()) as SaveBlogPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const rawSlug =
    typeof body.slug === 'string' && body.slug.trim() ? body.slug.trim() : slugify(title);
  const slug = slugify(rawSlug);
  const content = typeof body.content === 'string' ? body.content.trim() : '';

  if (!title || title.length < 3 || title.length > 180) {
    return NextResponse.json(
      { error: 'Title is required and must be between 3 and 180 characters.' },
      { status: 400 }
    );
  }

  if (!isValidSlug(slug)) {
    return NextResponse.json(
      {
        error:
          'Slug is invalid. Use lowercase letters, numbers, and single hyphens only (e.g., ac-repair-guide).',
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
  const mode =
    body.mode === 'create' || body.mode === 'update' ? body.mode : 'upsert';
  const providedSha =
    typeof body.sha === 'string' && body.sha.trim() ? body.sha.trim() : undefined;

  const repoPath = buildPostRepoPath(config, slug);

  try {
    let existingSha = providedSha;
    let isUpdate = Boolean(existingSha);

    if (!existingSha) {
      const existingFile = await getGitHubFile(config, repoPath);
      if (existingFile) {
        if (mode === 'create') {
          return NextResponse.json(
            {
              error: `A post with slug "${slug}" already exists at ${repoPath}. Load it to edit or choose a different slug.`,
              existingSha: existingFile.sha,
            },
            { status: 409 }
          );
        }
        existingSha = existingFile.sha;
        isUpdate = true;
      }
    }

    const markdown = serializeBlogMarkdown(
      { title, slug, date, excerpt, author, tags },
      content
    );

    const safeTitle = title.replace(/[\r\n]+/g, ' ').slice(0, 80);
    const defaultMessage = isUpdate
      ? `chore(blog): update post "${safeTitle}"`
      : `feat(blog): add post "${safeTitle}"`;
    const commitMessage =
      typeof body.commitMessage === 'string' && body.commitMessage.trim()
        ? body.commitMessage.replace(/[\r\n]+/g, ' ').trim().slice(0, 140)
        : defaultMessage;

    const result = await putGitHubFile(config, {
      repoPath,
      content: markdown,
      message: commitMessage,
      sha: existingSha,
    });

    return NextResponse.json(
      {
        action: isUpdate ? 'updated' : 'created',
        slug,
        path: result.content.path,
        sha: result.content.sha,
        fileUrl: result.content.html_url,
        commitSha: result.commit.sha,
        commitUrl: result.commit.html_url,
        commitMessage: result.commit.message,
        branch: config.branch,
        message: isUpdate
          ? `Updated "${title}" on branch "${config.branch}". Vercel will automatically rebuild and deploy the site.`
          : `Created "${title}" on branch "${config.branch}". Vercel will automatically rebuild and deploy the site.`,
      },
      { status: isUpdate ? 200 : 201 }
    );
  } catch (err) {
    if (err instanceof GitHubApiError) {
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
            error:
              `GitHub authentication failed (${err.message}). Verify GITHUB_TOKEN has "Contents: Read and write" permission on ${config.owner}/${config.repo}.`,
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
      { error: 'Unexpected error while saving blog post to GitHub.' },
      { status: 500 }
    );
  }
}
