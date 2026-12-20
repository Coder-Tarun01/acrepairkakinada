import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { MAX_MEDIA_BYTES, slugify } from '@/lib/blog-utils';
import {
  GitHubApiError,
  getGitHubConfig,
  putGitHubBinaryFile,
  verifyAdminSecret,
} from '@/lib/github';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface MediaTypeRule {
  kind: 'image' | 'video';
  extensions: readonly string[];
}

const ALLOWED_MIME_TYPES: Record<string, MediaTypeRule> = {
  'image/png': { kind: 'image', extensions: ['.png'] },
  'image/jpeg': { kind: 'image', extensions: ['.jpg', '.jpeg'] },
  'image/webp': { kind: 'image', extensions: ['.webp'] },
  'image/gif': { kind: 'image', extensions: ['.gif'] },
  'image/avif': { kind: 'image', extensions: ['.avif'] },
  'video/mp4': { kind: 'video', extensions: ['.mp4', '.m4v'] },
  'video/webm': { kind: 'video', extensions: ['.webm'] },
  'video/quicktime': { kind: 'video', extensions: ['.mov'] },
  'video/ogg': { kind: 'video', extensions: ['.ogg'] },
};

function matchesMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) {
    return false;
  }

  switch (mime) {
    case 'image/png':
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a
      );
    case 'image/jpeg':
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case 'image/gif': {
      const header = buf.subarray(0, 6).toString('ascii');
      return header === 'GIF87a' || header === 'GIF89a';
    }
    case 'image/webp':
      return (
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    case 'image/avif':
    case 'video/mp4':
    case 'video/quicktime':
      return buf.subarray(4, 8).toString('ascii') === 'ftyp';
    case 'video/webm':
      return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
    case 'video/ogg':
      return buf.subarray(0, 4).toString('ascii') === 'OggS';
    default:
      return false;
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
          'GITHUB_TOKEN is not configured. Add GITHUB_TOKEN (and BLOG_ADMIN_SECRET) in Vercel Environment Variables to upload media.',
      },
      { status: 500 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: 'Expected multipart/form-data upload.' },
      { status: 400 }
    );
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No media file provided.' }, { status: 400 });
  }

  if (file.size === 0) {
    return NextResponse.json({ error: 'Uploaded file is empty.' }, { status: 400 });
  }

  if (file.size > MAX_MEDIA_BYTES) {
    return NextResponse.json(
      {
        error:
          'File is too large (max 3 MB). Vercel serverless uploads are capped at 4.5 MB including Base64 overhead. Compress the media or link a hosted video URL.',
      },
      { status: 413 }
    );
  }

  const mime = file.type.toLowerCase();
  const rule = ALLOWED_MIME_TYPES[mime];
  if (!rule) {
    return NextResponse.json(
      {
        error:
          'Unsupported file type. Allowed formats: PNG, JPG, WebP, GIF, AVIF, MP4, WebM, MOV, OGG (SVG is blocked for security).',
      },
      { status: 400 }
    );
  }

  const rawExt = path.extname(file.name || '').toLowerCase();
  const safeExt = rule.extensions.includes(rawExt) ? rawExt : rule.extensions[0];
  const baseWithoutExt = path.basename(file.name || 'media', path.extname(file.name || ''));
  const cleanBase = slugify(baseWithoutExt).slice(0, 60) || rule.kind;
  const uniqueSuffix = Date.now().toString(36);
  const fileName = `${cleanBase}-${uniqueSuffix}${safeExt}`;

  const rawAlt = formData.get('alt');
  const alt =
    typeof rawAlt === 'string' && rawAlt.trim()
      ? rawAlt.replace(/[\r\n[\]]+/g, ' ').trim().slice(0, 140)
      : baseWithoutExt.replace(/[-_]+/g, ' ').trim() || rule.kind;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!matchesMagicBytes(buffer, mime)) {
    return NextResponse.json(
      { error: 'File contents do not match the declared image or video format.' },
      { status: 400 }
    );
  }

  const repoPath = `${config.mediaDir}/${fileName}`;
  const publicUrl = config.mediaDir.startsWith('public/')
    ? `/${config.mediaDir.slice('public/'.length)}/${fileName}`
    : `/${repoPath}`;

  const markdown = `![${alt}](${publicUrl})`;
  const commitMessage = `feat(blog-media): upload ${rule.kind} "${fileName}"`;

  try {
    const result = await putGitHubBinaryFile(config, {
      repoPath,
      data: buffer,
      message: commitMessage,
    });

    return NextResponse.json(
      {
        kind: rule.kind,
        fileName,
        mimeType: mime,
        size: file.size,
        alt,
        path: result.content.path,
        publicUrl,
        markdown,
        sha: result.content.sha,
        fileUrl: result.content.html_url,
        commitSha: result.commit.sha,
        commitUrl: result.commit.html_url,
        branch: config.branch,
        message: `Uploaded ${fileName} to ${result.content.path} on branch "${config.branch}". It will be live at ${publicUrl} after Vercel finishes rebuilding.`,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof GitHubApiError) {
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
      { error: 'Unexpected error while uploading media to GitHub.' },
      { status: 500 }
    );
  }
}
