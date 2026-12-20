import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {
  DEFAULT_AUTHOR,
  deriveExcerpt,
  estimateReadingTime,
  isValidSlug,
  normalizeTags,
  slugify,
  todayIsoDate,
  type BlogPost,
  type BlogPostFrontmatter,
  type BlogPostSummary,
} from './blog-utils';

export const BLOG_CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');

export function parseMarkdownPost(raw: string, fallbackSlug: string): BlogPost {
  const { data, content } = matter(raw);
  const cleanBody = content.trim();

  const rawSlug = typeof data.slug === 'string' && data.slug.trim() ? data.slug.trim() : fallbackSlug;
  const slug = isValidSlug(rawSlug) ? rawSlug : slugify(rawSlug) || fallbackSlug;
  const title =
    typeof data.title === 'string' && data.title.trim()
      ? data.title.trim()
      : slug
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');

  let date = todayIsoDate();
  if (data.date instanceof Date && !Number.isNaN(data.date.getTime())) {
    date = data.date.toISOString().slice(0, 10);
  } else if (typeof data.date === 'string' && data.date.trim()) {
    date = data.date.trim();
  }

  const excerpt =
    typeof data.excerpt === 'string' && data.excerpt.trim()
      ? data.excerpt.trim()
      : deriveExcerpt(cleanBody);

  const author =
    typeof data.author === 'string' && data.author.trim()
      ? data.author.trim()
      : DEFAULT_AUTHOR;

  const tags = normalizeTags(data.tags);

  return {
    title,
    slug,
    date,
    excerpt,
    author,
    tags,
    content: cleanBody,
    readingTimeMinutes: estimateReadingTime(cleanBody),
  };
}

export function serializeBlogMarkdown(
  frontmatter: BlogPostFrontmatter,
  content: string
): string {
  const cleanContent = content.replace(/\r\n/g, '\n').trim();
  const data: Record<string, string | string[]> = {
    title: frontmatter.title.trim(),
    slug: frontmatter.slug.trim(),
    date: frontmatter.date.trim() || todayIsoDate(),
    excerpt: frontmatter.excerpt.trim() || deriveExcerpt(cleanContent),
    author: frontmatter.author.trim() || DEFAULT_AUTHOR,
  };

  if (frontmatter.tags.length > 0) {
    data.tags = frontmatter.tags;
  }

  return matter.stringify(`${cleanContent}\n`, data);
}

export function getAllLocalPosts(): BlogPostSummary[] {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'));

  const posts = files.map((file) => {
    const fallbackSlug = file.replace(/\.md$/, '');
    const fullPath = path.join(BLOG_CONTENT_DIR, file);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const post = parseMarkdownPost(raw, fallbackSlug);
    const { content: _content, sha: _sha, ...summary } = post;
    void _content;
    void _sha;
    return summary;
  });

  return posts.sort((a, b) => {
    const timeDiff = new Date(b.date).getTime() - new Date(a.date).getTime();
    if (!Number.isNaN(timeDiff) && timeDiff !== 0) {
      return timeDiff;
    }
    return a.title.localeCompare(b.title);
  });
}

export function getLocalPostBySlug(slug: string): BlogPost | null {
  if (!isValidSlug(slug)) {
    return null;
  }

  const fullPath = path.join(BLOG_CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const raw = fs.readFileSync(fullPath, 'utf8');
  return parseMarkdownPost(raw, slug);
}

export function getAllLocalPostSlugs(): string[] {
  return getAllLocalPosts().map((post) => post.slug);
}
