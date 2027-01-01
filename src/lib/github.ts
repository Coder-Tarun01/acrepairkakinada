import crypto from 'node:crypto';
import { isValidSlug } from './blog-utils';

export interface GitHubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
  blogDir: string;
  mediaDir: string;
  backlinksPath: string;
  reviewsPath: string;
}

export interface GitHubContentFile {
  name: string;
  path: string;
  sha: string;
  type: 'file' | 'dir';
  content?: string;
  encoding?: string;
  html_url?: string;
}

export interface GitHubPutResult {
  content: {
    name: string;
    path: string;
    sha: string;
    html_url: string;
  };
  commit: {
    sha: string;
    html_url: string;
    message: string;
  };
}

export class GitHubApiError extends Error {
  status: number;
  details?: string;

  constructor(message: string, status: number, details?: string) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.details = details;
  }
}

export function getGitHubConfig(): GitHubConfig | null {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (!token) {
    return null;
  }

  const owner = process.env.GITHUB_OWNER?.trim() || 'Coder-Tarun01';
  const repo = process.env.GITHUB_REPO?.trim() || 'acrepairkakinada';
  const branch = process.env.GITHUB_BRANCH?.trim() || 'main';
  const blogDir = (process.env.GITHUB_BLOG_DIR?.trim() || 'content/blog').replace(
    /^\/+|\/+$/g,
    ''
  );
  const rawMediaDir = (
    process.env.GITHUB_MEDIA_DIR?.trim() || 'public/uploads/blog'
  ).replace(/^\/+|\/+$/g, '');
  const mediaDir = rawMediaDir.includes('..') ? 'public/uploads/blog' : rawMediaDir;
  const rawBacklinksPath = (
    process.env.GITHUB_BACKLINKS_PATH?.trim() || 'content/backlinks.json'
  ).replace(/^\/+|\/+$/g, '');
  const backlinksPath = rawBacklinksPath.includes('..')
    ? 'content/backlinks.json'
    : rawBacklinksPath;
  const rawReviewsPath = (
    process.env.GITHUB_REVIEWS_PATH?.trim() || 'content/reviews.json'
  ).replace(/^\/+|\/+$/g, '');
  const reviewsPath = rawReviewsPath.includes('..')
    ? 'content/reviews.json'
    : rawReviewsPath;

  return { token, owner, repo, branch, blogDir, mediaDir, backlinksPath, reviewsPath };
}

export function getPublicRepoTarget() {
  const owner = process.env.GITHUB_OWNER?.trim() || 'Coder-Tarun01';
  const repo = process.env.GITHUB_REPO?.trim() || 'acrepairkakinada';
  const branch = process.env.GITHUB_BRANCH?.trim() || 'main';
  const blogDir = (process.env.GITHUB_BLOG_DIR?.trim() || 'content/blog').replace(
    /^\/+|\/+$/g,
    ''
  );
  const rawMediaDir = (
    process.env.GITHUB_MEDIA_DIR?.trim() || 'public/uploads/blog'
  ).replace(/^\/+|\/+$/g, '');
  const mediaDir = rawMediaDir.includes('..') ? 'public/uploads/blog' : rawMediaDir;
  const rawBacklinksPath = (
    process.env.GITHUB_BACKLINKS_PATH?.trim() || 'content/backlinks.json'
  ).replace(/^\/+|\/+$/g, '');
  const backlinksPath = rawBacklinksPath.includes('..')
    ? 'content/backlinks.json'
    : rawBacklinksPath;
  const rawReviewsPath = (
    process.env.GITHUB_REVIEWS_PATH?.trim() || 'content/reviews.json'
  ).replace(/^\/+|\/+$/g, '');
  const reviewsPath = rawReviewsPath.includes('..')
    ? 'content/reviews.json'
    : rawReviewsPath;
  return { owner, repo, branch, blogDir, mediaDir, backlinksPath, reviewsPath };
}

export function verifyAdminSecret(provided: string | null): {
  ok: boolean;
  status: number;
  error?: string;
} {
  const configured = process.env.BLOG_ADMIN_SECRET?.trim();

  if (!configured) {
    if (process.env.NODE_ENV === 'production') {
      return {
        ok: false,
        status: 500,
        error:
          'Server is missing BLOG_ADMIN_SECRET environment variable. Configure it in Vercel Project Settings before publishing.',
      };
    }
    return { ok: true, status: 200 };
  }

  if (!provided) {
    return {
      ok: false,
      status: 401,
      error: 'Admin passphrase is required.',
    };
  }

  const providedHash = crypto.createHash('sha256').update(provided).digest();
  const expectedHash = crypto.createHash('sha256').update(configured).digest();

  if (!crypto.timingSafeEqual(providedHash, expectedHash)) {
    return {
      ok: false,
      status: 401,
      error: 'Invalid admin passphrase.',
    };
  }

  return { ok: true, status: 200 };
}

function buildHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
    'User-Agent': 'acrepairkakinada-blog-cms',
  };
}

function buildContentsUrl(
  config: GitHubConfig,
  repoPath: string,
  withRef = false
): string {
  const encodedPath = repoPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  const base = `https://api.github.com/repos/${encodeURIComponent(
    config.owner
  )}/${encodeURIComponent(config.repo)}/contents/${encodedPath}`;
  return withRef ? `${base}?ref=${encodeURIComponent(config.branch)}` : base;
}

export function buildPostRepoPath(config: GitHubConfig, slug: string): string {
  if (!isValidSlug(slug)) {
    throw new GitHubApiError('Invalid post slug.', 400);
  }
  return `${config.blogDir}/${slug}.md`;
}

async function parseGitHubError(res: Response): Promise<GitHubApiError> {
  let message = `GitHub API error (${res.status})`;
  let details: string | undefined;

  try {
    const body = (await res.json()) as { message?: string; documentation_url?: string };
    if (body?.message) {
      message = body.message;
    }
    details = body?.documentation_url;
  } catch {
    const text = await res.text().catch(() => '');
    if (text) {
      message = text.slice(0, 200);
    }
  }

  return new GitHubApiError(message, res.status, details);
}

export async function listGitHubBlogFiles(
  config: GitHubConfig
): Promise<GitHubContentFile[]> {
  const url = buildContentsUrl(config, config.blogDir, true);
  const res = await fetch(url, {
    method: 'GET',
    headers: buildHeaders(config.token),
    cache: 'no-store',
  });

  if (res.status === 404) {
    return [];
  }

  if (!res.ok) {
    throw await parseGitHubError(res);
  }

  const data = (await res.json()) as GitHubContentFile | GitHubContentFile[];
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter(
    (entry) => entry.type === 'file' && entry.name.endsWith('.md') && !entry.name.startsWith('_')
  );
}

export async function getGitHubFile(
  config: GitHubConfig,
  repoPath: string
): Promise<(GitHubContentFile & { decodedContent: string }) | null> {
  const url = buildContentsUrl(config, repoPath, true);
  const res = await fetch(url, {
    method: 'GET',
    headers: buildHeaders(config.token),
    cache: 'no-store',
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw await parseGitHubError(res);
  }

  const data = (await res.json()) as GitHubContentFile;
  if (data.type !== 'file' || !data.content) {
    return null;
  }

  const decodedContent = Buffer.from(data.content.replace(/\n/g, ''), 'base64').toString(
    'utf8'
  );

  return { ...data, decodedContent };
}

export async function putGitHubFile(
  config: GitHubConfig,
  params: {
    repoPath: string;
    content: string;
    message: string;
    sha?: string;
  }
): Promise<GitHubPutResult> {
  return putGitHubBase64File(config, {
    repoPath: params.repoPath,
    contentBase64: Buffer.from(params.content, 'utf8').toString('base64'),
    message: params.message,
    sha: params.sha,
  });
}

export async function putGitHubBinaryFile(
  config: GitHubConfig,
  params: {
    repoPath: string;
    data: Buffer;
    message: string;
    sha?: string;
  }
): Promise<GitHubPutResult> {
  return putGitHubBase64File(config, {
    repoPath: params.repoPath,
    contentBase64: params.data.toString('base64'),
    message: params.message,
    sha: params.sha,
  });
}

async function putGitHubBase64File(
  config: GitHubConfig,
  params: {
    repoPath: string;
    contentBase64: string;
    message: string;
    sha?: string;
  }
): Promise<GitHubPutResult> {
  const url = buildContentsUrl(config, params.repoPath, false);
  const payload: Record<string, string> = {
    message: params.message,
    content: params.contentBase64,
    branch: config.branch,
  };

  if (params.sha) {
    payload.sha = params.sha;
  }

  const res = await fetch(url, {
    method: 'PUT',
    headers: buildHeaders(config.token),
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw await parseGitHubError(res);
  }

  return (await res.json()) as GitHubPutResult;
}

export interface GitHubDeleteResult {
  commit: {
    sha: string;
    html_url: string;
    message: string;
  };
}

export async function deleteGitHubFile(
  config: GitHubConfig,
  params: {
    repoPath: string;
    sha: string;
    message: string;
  }
): Promise<GitHubDeleteResult> {
  const url = buildContentsUrl(config, params.repoPath, false);
  const res = await fetch(url, {
    method: 'DELETE',
    headers: buildHeaders(config.token),
    body: JSON.stringify({
      message: params.message,
      sha: params.sha,
      branch: config.branch,
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw await parseGitHubError(res);
  }

  return (await res.json()) as GitHubDeleteResult;
}
