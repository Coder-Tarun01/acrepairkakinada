'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  Film,
  GitBranch,
  GitCommitHorizontal,
  Image as ImageIcon,
  Link2,
  Loader2,
  Lock,
  LogOut,
  PenSquare,
  RefreshCw,
  Send,
  ShieldCheck,
  Star,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import {
  ALLOWED_MEDIA_ACCEPT,
  DEFAULT_AUTHOR,
  MAX_MEDIA_BYTES,
  formatBytes,
  formatPostDate,
  isValidSlug,
  slugify,
  todayIsoDate,
  type BlogPostSummary,
} from '@/lib/blog-utils';
import { MarkdownContent } from '@/components/MarkdownContent';
import { BacklinksAdminTab } from '@/components/BacklinksAdminTab';
import { ReviewsAdminTab } from '@/components/ReviewsAdminTab';

interface AdminPostItem extends BlogPostSummary {
  sha?: string;
  path?: string;
  htmlUrl?: string;
  source?: 'github' | 'local';
}

interface RepoInfo {
  owner: string;
  repo: string;
  branch: string;
  blogDir: string;
  mediaDir?: string;
  backlinksPath?: string;
  reviewsPath?: string;
}

interface UploadedMediaItem {
  kind: 'image' | 'video';
  fileName: string;
  size: number;
  alt: string;
  path: string;
  publicUrl: string;
  markdown: string;
  fileUrl: string;
  commitUrl: string;
  previewUrl: string;
}

interface PublishResult {
  action: 'created' | 'updated' | 'renamed';
  previousSlug?: string;
  slug: string;
  path: string;
  sha: string;
  fileUrl: string;
  commitSha: string;
  commitUrl: string;
  commitMessage: string;
  branch: string;
  warning?: string;
  message: string;
}

interface EditorSnapshot {
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string;
  tags: string;
  content: string;
}

interface DeleteResult {
  slug: string;
  path: string;
  commitSha: string;
  commitUrl: string;
  commitMessage: string;
  branch: string;
  message: string;
}

interface DeleteTarget {
  slug: string;
  title: string;
  sha?: string;
}

const SESSION_KEY = 'acrepairkakinada_blog_admin_secret';

export const BlogAdminClient: React.FC = () => {
  const [adminSecret, setAdminSecret] = useState('');
  const [secretInput, setSecretInput] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const [configured, setConfigured] = useState(false);
  const [activeTab, setActiveTab] = useState<'blog' | 'backlinks' | 'reviews'>('blog');
  const [configMessage, setConfigMessage] = useState<string | null>(null);
  const [repoInfo, setRepoInfo] = useState<RepoInfo | null>(null);
  const [posts, setPosts] = useState<AdminPostItem[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [loadingPostSlug, setLoadingPostSlug] = useState<string | null>(null);

  // Editor state
  const [mode, setMode] = useState<'create' | 'update'>('create');
  const [originalSlug, setOriginalSlug] = useState<string | null>(null);
  const [slugUnlocked, setSlugUnlocked] = useState(false);
  const [originalSnapshot, setOriginalSnapshot] = useState<EditorSnapshot | null>(null);
  const [editingSha, setEditingSha] = useState<string | undefined>(undefined);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [excerpt, setExcerpt] = useState('');
  const [author, setAuthor] = useState(DEFAULT_AUTHOR);
  const [date, setDate] = useState(todayIsoDate());
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [publishResult, setPublishResult] = useState<PublishResult | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteResult, setDeleteResult] = useState<DeleteResult | null>(null);

  // Media upload state
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState<string | null>(null);
  const [mediaAlt, setMediaAlt] = useState('');
  const [mediaDragging, setMediaDragging] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMediaItem[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const editorCardRef = useRef<HTMLDivElement | null>(null);
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const buildHeaders = useCallback(
    (secret: string): HeadersInit => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (secret.trim()) {
        headers['x-admin-secret'] = secret.trim();
      }
      return headers;
    },
    []
  );

  const fetchPosts = useCallback(
    async (secret: string, isInitialCheck = false) => {
      if (isInitialCheck) {
        setAuthChecking(true);
      } else {
        setLoadingPosts(true);
      }
      setAuthError(null);

      try {
        const res = await fetch('/api/blog', {
          method: 'GET',
          headers: buildHeaders(secret),
          cache: 'no-store',
        });

        const data = (await res.json()) as {
          configured?: boolean;
          message?: string;
          repo?: RepoInfo;
          posts?: AdminPostItem[];
          error?: string;
          authRequired?: boolean;
        };

        if (res.status === 401) {
          setUnlocked(false);
          if (!isInitialCheck || secret.trim()) {
            setAuthError(data.error || 'Invalid admin passphrase.');
          }
          if (secret.trim()) {
            sessionStorage.removeItem(SESSION_KEY);
          }
          return false;
        }

        if (!res.ok) {
          if (isInitialCheck) {
            setUnlocked(false);
          }
          setAuthError(data.error || 'Unable to connect to blog API.');
          return false;
        }

        setUnlocked(true);
        setAdminSecret(secret);
        if (secret.trim()) {
          sessionStorage.setItem(SESSION_KEY, secret.trim());
        }
        setConfigured(Boolean(data.configured));
        setConfigMessage(data.message || null);
        setRepoInfo(data.repo || null);
        setPosts(Array.isArray(data.posts) ? data.posts : []);
        return true;
      } catch {
        setAuthError('Network error while connecting to /api/blog.');
        return false;
      } finally {
        setAuthChecking(false);
        setLoadingPosts(false);
      }
    },
    [buildHeaders]
  );

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY) || '';
    if (saved) {
      setSecretInput(saved);
    }
    void fetchPosts(saved, true);
  }, [fetchPosts]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchPosts(secretInput, false);
  };

  const handleLock = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAdminSecret('');
    setSecretInput('');
    setShowSecret(false);
    setUnlocked(false);
    setPosts([]);
    setAuthError(null);
    setPublishResult(null);
    setSubmitError(null);
  };

  const resetEditor = () => {
    setMode('create');
    setOriginalSlug(null);
    setSlugUnlocked(false);
    setOriginalSnapshot(null);
    setEditingSha(undefined);
    setTitle('');
    setSlug('');
    setSlugTouched(false);
    setExcerpt('');
    setAuthor(DEFAULT_AUTHOR);
    setDate(todayIsoDate());
    setTags('');
    setContent('');
    setCommitMessage('');
    setEditorTab('write');
    setSubmitError(null);
    setPublishResult(null);
    setDeleteResult(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setSubmitError(null);
    setPublishResult(null);
    setDeleteResult(null);

    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(deleteTarget.slug)}`, {
        method: 'DELETE',
        headers: buildHeaders(adminSecret),
        body: JSON.stringify({
          sha: deleteTarget.sha,
        }),
      });

      const data = (await res.json()) as Partial<DeleteResult> & { error?: string };

      if (!res.ok || !data.commitSha) {
        setSubmitError(data.error || 'Failed to delete blog post from GitHub.');
        setDeleteTarget(null);
        return;
      }

      const deletedSlug = deleteTarget.slug;
      setDeleteTarget(null);
      setDeleteResult({
        slug: deletedSlug,
        path: data.path || `${blogDirPreview}/${deletedSlug}.md`,
        commitSha: data.commitSha,
        commitUrl: data.commitUrl || '',
        commitMessage: data.commitMessage || `chore(blog): delete post "${deletedSlug}"`,
        branch: data.branch || repoInfo?.branch || 'main',
        message:
          data.message ||
          `Deleted "${deletedSlug}". Vercel will automatically rebuild and remove the page.`,
      });

      if (mode === 'update' && (originalSlug === deletedSlug || slug === deletedSlug)) {
        setMode('create');
        setOriginalSlug(null);
        setSlugUnlocked(false);
        setOriginalSnapshot(null);
        setEditingSha(undefined);
        setTitle('');
        setSlug('');
        setSlugTouched(false);
        setExcerpt('');
        setAuthor(DEFAULT_AUTHOR);
        setDate(todayIsoDate());
        setTags('');
        setContent('');
        setCommitMessage('');
        setEditorTab('write');
      }

      await fetchPosts(adminSecret, false);
    } catch {
      setSubmitError('Network error while deleting post from GitHub.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (mode === 'create' && !slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSlugChange = (value: string) => {
    setSlugTouched(true);
    setSlug(
      value
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
    );
  };

  const handleSelectPost = async (targetSlug: string) => {
    setLoadingPostSlug(targetSlug);
    setSubmitError(null);
    setPublishResult(null);
    setDeleteResult(null);

    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(targetSlug)}`, {
        method: 'GET',
        headers: buildHeaders(adminSecret),
        cache: 'no-store',
      });

      const data = (await res.json()) as {
        post?: {
          title: string;
          slug: string;
          date: string;
          excerpt: string;
          author: string;
          tags: string[];
          content: string;
          sha?: string;
        };
        error?: string;
      };

      if (!res.ok || !data.post) {
        setSubmitError(data.error || 'Failed to load post.');
        return;
      }

      const joinedTags = data.post.tags.join(', ');
      setMode('update');
      setOriginalSlug(data.post.slug);
      setSlugUnlocked(false);
      setEditingSha(data.post.sha);
      setTitle(data.post.title);
      setSlug(data.post.slug);
      setSlugTouched(true);
      setExcerpt(data.post.excerpt);
      setAuthor(data.post.author);
      setDate(data.post.date);
      setTags(joinedTags);
      setContent(data.post.content);
      setOriginalSnapshot({
        title: data.post.title,
        slug: data.post.slug,
        excerpt: data.post.excerpt,
        author: data.post.author,
        date: data.post.date,
        tags: joinedTags,
        content: data.post.content,
      });
      setCommitMessage('');
      setEditorTab('write');
      requestAnimationFrame(() => {
        editorCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch {
      setSubmitError('Network error while loading post.');
    } finally {
      setLoadingPostSlug(null);
    }
  };

  const insertSnippet = (before: string, after = '', placeholder = '') => {
    const el = textareaRef.current;
    if (!el) {
      setContent((prev) => `${prev}${before}${placeholder}${after}`);
      return;
    }

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const next =
      content.slice(0, start) + before + selected + after + content.slice(end);
    setContent(next);

    requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + before.length;
      el.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  };

  const insertMarkdownAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el || editorTab !== 'write') {
      setContent((prev) => (prev.trim() ? `${prev.trimEnd()}\n\n${snippet}\n` : `${snippet}\n`));
      return;
    }

    const start = el.selectionStart;
    const end = el.selectionEnd;
    const before = content.slice(0, start);
    const after = content.slice(end);
    const prefix = before.length === 0 || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
    const suffix = after.length === 0 || after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n';
    const next = `${before}${prefix}${snippet}${suffix}${after}`;
    setContent(next);

    requestAnimationFrame(() => {
      el.focus();
      const pos = before.length + prefix.length + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const handleSelectMediaFile = (file: File | null) => {
    setMediaError(null);
    setMediaNotice(null);

    if (!file) {
      setMediaFile(null);
      setMediaPreviewUrl(null);
      return;
    }

    const allowedPrefixes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif', 'video/mp4', 'video/webm', 'video/quicktime', 'video/ogg'];
    if (!allowedPrefixes.includes(file.type.toLowerCase())) {
      setMediaError(
        'Unsupported format. Please select a PNG, JPG, WebP, GIF, AVIF image or MP4, WebM, MOV, OGG video (SVG is blocked for security).'
      );
      return;
    }

    if (file.size > MAX_MEDIA_BYTES) {
      setMediaError(
        `File is ${formatBytes(file.size)}. Maximum upload size is ${formatBytes(
          MAX_MEDIA_BYTES
        )} (Vercel caps serverless payloads at 4.5 MB after Base64 encoding).`
      );
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    objectUrlsRef.current.push(objectUrl);
    setMediaFile(file);
    setMediaPreviewUrl(objectUrl);
    if (!mediaAlt.trim()) {
      const cleanedName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      setMediaAlt(cleanedName);
    }
  };

  const handleClearMediaSelection = () => {
    setMediaFile(null);
    setMediaPreviewUrl(null);
    setMediaAlt('');
    setMediaError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadMedia = async () => {
    if (!mediaFile || !mediaPreviewUrl) return;
    setUploadingMedia(true);
    setMediaError(null);
    setMediaNotice(null);

    try {
      const formData = new FormData();
      formData.append('file', mediaFile);
      formData.append('alt', mediaAlt.trim());

      const headers: Record<string, string> = {};
      if (adminSecret.trim()) {
        headers['x-admin-secret'] = adminSecret.trim();
      }

      const res = await fetch('/api/blog/media', {
        method: 'POST',
        headers,
        body: formData,
      });

      const data = (await res.json()) as {
        kind?: 'image' | 'video';
        fileName?: string;
        size?: number;
        alt?: string;
        path?: string;
        publicUrl?: string;
        markdown?: string;
        fileUrl?: string;
        commitUrl?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.publicUrl || !data.markdown || !data.fileName) {
        setMediaError(data.error || 'Failed to upload media to GitHub.');
        return;
      }

      const item: UploadedMediaItem = {
        kind: data.kind || (mediaFile.type.startsWith('video/') ? 'video' : 'image'),
        fileName: data.fileName,
        size: data.size || mediaFile.size,
        alt: data.alt || mediaAlt.trim() || data.fileName,
        path: data.path || '',
        publicUrl: data.publicUrl,
        markdown: data.markdown,
        fileUrl: data.fileUrl || '',
        commitUrl: data.commitUrl || '',
        previewUrl: mediaPreviewUrl,
      };

      setUploadedMedia((prev) => [item, ...prev]);
      insertMarkdownAtCursor(item.markdown);
      setMediaNotice(
        data.message || `Uploaded ${item.fileName} and inserted Markdown into your post.`
      );
      setMediaFile(null);
      setMediaPreviewUrl(null);
      setMediaAlt('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch {
      setMediaError('Network error while uploading media.');
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setPublishResult(null);

    const cleanTitle = title.trim();
    const cleanSlug = slugify(slug);
    const cleanContent = content.trim();

    if (cleanTitle.length < 3) {
      setSubmitError('Please enter a blog title (at least 3 characters).');
      return;
    }

    if (!isValidSlug(cleanSlug)) {
      setSubmitError(
        'Please enter a valid slug (lowercase letters, numbers, and hyphens only).'
      );
      return;
    }

    if (cleanContent.length < 10) {
      setSubmitError('Please enter Markdown content (at least 10 characters).');
      return;
    }

    setSubmitting(true);

    try {
      const isEditingExisting = mode === 'update' && Boolean(originalSlug);
      const endpoint = isEditingExisting
        ? `/api/blog/${encodeURIComponent(originalSlug as string)}`
        : '/api/blog';
      const method = isEditingExisting ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: buildHeaders(adminSecret),
        body: JSON.stringify({
          title: cleanTitle,
          slug: cleanSlug,
          content: cleanContent,
          excerpt: excerpt.trim(),
          author: author.trim(),
          date: date.trim(),
          tags,
          commitMessage: commitMessage.trim(),
          mode,
          sha: isEditingExisting ? editingSha : undefined,
        }),
      });

      const data = (await res.json()) as PublishResult & { error?: string };

      if (!res.ok) {
        setSubmitError(data.error || 'Failed to save post to GitHub.');
        return;
      }

      setPublishResult(data);
      setSlug(data.slug);
      setOriginalSlug(data.slug);
      setSlugUnlocked(false);
      setMode('update');
      setEditingSha(data.sha);
      setOriginalSnapshot({
        title: cleanTitle,
        slug: data.slug,
        excerpt: excerpt.trim(),
        author: author.trim(),
        date: date.trim(),
        tags,
        content: cleanContent,
      });
      setCommitMessage('');
      await fetchPosts(adminSecret, false);
    } catch {
      setSubmitError('Network error while saving post to GitHub.');
    } finally {
      setSubmitting(false);
    }
  };

  const cleanSlugPreview = slugify(slug) || 'your-post-slug';
  const blogDirPreview = repoInfo?.blogDir || 'content/blog';
  const isSlugChanged =
    mode === 'update' && Boolean(originalSlug) && cleanSlugPreview !== originalSlug && isValidSlug(slugify(slug));
  const hasUnsavedChanges =
    mode === 'update' &&
    originalSnapshot !== null &&
    (title !== originalSnapshot.title ||
      slug !== originalSnapshot.slug ||
      excerpt !== originalSnapshot.excerpt ||
      author !== originalSnapshot.author ||
      date !== originalSnapshot.date ||
      tags !== originalSnapshot.tags ||
      content !== originalSnapshot.content);

  if (authChecking) {
    return (
      <section className="py-24 bg-[#F8FAFC] min-h-[70vh] flex items-center justify-center px-4">
        <div className="inline-flex items-center gap-3 text-slate-600 font-medium">
          <Loader2 className="w-5 h-5 animate-spin text-[#0284C7]" />
          Checking admin access...
        </div>
      </section>
    );
  }

  if (!unlocked) {
    return (
      <section className="py-16 sm:py-24 bg-[#F8FAFC] min-h-[75vh] px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#0B192C] text-[#38BDF8] flex items-center justify-center mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0B192C] tracking-tight">
            Blog Admin Access
          </h1>
          <p className="text-sm text-[#475569] mt-2 leading-relaxed">
            Enter your <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">BLOG_ADMIN_SECRET</code>{' '}
            passphrase to create or update Markdown posts via the GitHub API.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-secret"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
              >
                Admin Passphrase
              </label>
              <div className="relative">
                <input
                  id="admin-secret"
                  type={showSecret ? 'text' : 'password'}
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  placeholder="Enter admin passphrase"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-slate-300 px-4 pr-11 py-3 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((prev) => !prev)}
                  aria-label={showSecret ? 'Hide passphrase' : 'Show passphrase'}
                  aria-pressed={showSecret}
                  title={showSecret ? 'Hide passphrase' : 'Show passphrase'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-[#0B192C] transition-colors focus:outline-none focus-visible:text-[#0284C7]"
                >
                  {showSecret ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {authError && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loadingPosts}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B192C] hover:bg-[#122B4A] text-white font-bold text-sm py-3 px-4 transition-colors disabled:opacity-60"
            >
              {loadingPosts ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                  Unlock Editor
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>GitHub token stays server-side</span>
            <Link href="/blog" className="text-[#0284C7] font-semibold hover:underline">
              View Blog
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Banner */}
      <section className="bg-[#0B192C] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0EA5E9]/15 border border-[#0EA5E9]/30 text-[#38BDF8] text-xs font-semibold">
                <GitBranch className="w-3.5 h-3.5" />
                {repoInfo ? `${repoInfo.owner}/${repoInfo.repo} (${repoInfo.branch})` : 'GitHub CMS'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                  configured
                    ? 'bg-[#14B8A6]/20 border border-[#14B8A6]/40 text-[#5EEAD4]'
                    : 'bg-amber-500/20 border border-amber-400/40 text-amber-200'
                }`}
              >
                {configured ? 'GitHub API Connected' : 'Local Read-Only Mode'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Site Admin Studio
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Manage blog posts in{' '}
              <code className="text-[#38BDF8]">{blogDirPreview}/&lt;slug&gt;.md</code>, footer
              backlinks in{' '}
              <code className="text-[#38BDF8]">
                {repoInfo?.backlinksPath || 'content/backlinks.json'}
              </code>
              , and customer reviews in{' '}
              <code className="text-[#38BDF8]">
                {repoInfo?.reviewsPath || 'content/reviews.json'}
              </code>
              . Pushes to <code className="text-[#38BDF8]">{repoInfo?.branch || 'main'}</code>{' '}
              trigger automatic Vercel redeploys.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Blog
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-sm font-semibold text-slate-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Lock
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {!configured && configMessage && (
          <div className="mb-6 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4 text-sm text-amber-900 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">GitHub Token Not Configured</p>
              <p className="mt-0.5 text-amber-800">{configMessage}</p>
            </div>
          </div>
        )}

        {/* Workspace Tabs */}
        <div className="mb-6 flex flex-wrap rounded-2xl bg-white border border-slate-200 p-1.5 shadow-xs gap-1 w-fit max-w-full">
          <button
            type="button"
            onClick={() => setActiveTab('blog')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'blog'
                ? 'bg-[#0B192C] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B192C]'
            }`}
          >
            <FileText className="w-4 h-4" />
            Blog Posts ({posts.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('backlinks')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'backlinks'
                ? 'bg-[#0B192C] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B192C]'
            }`}
          >
            <Link2 className="w-4 h-4" />
            Backlinks
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'reviews'
                ? 'bg-[#0B192C] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B192C]'
            }`}
          >
            <Star className="w-4 h-4" />
            Customer Reviews &amp; Ratings
          </button>
        </div>

        {activeTab === 'reviews' ? (
          <ReviewsAdminTab
            adminSecret={adminSecret}
            configured={configured}
            branch={repoInfo?.branch || 'main'}
            reviewsPath={repoInfo?.reviewsPath}
          />
        ) : activeTab === 'backlinks' ? (
          <BacklinksAdminTab
            adminSecret={adminSecret}
            configured={configured}
            branch={repoInfo?.branch || 'main'}
            backlinksPath={repoInfo?.backlinksPath}
          />
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Sidebar: Existing Posts */}
          <aside className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
              <h2 className="font-extrabold text-[#0B192C] text-sm uppercase tracking-wider">
                Posts ({posts.length})
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => void fetchPosts(adminSecret, false)}
                  disabled={loadingPosts}
                  title="Refresh posts"
                  className="p-2 rounded-lg text-slate-500 hover:text-[#0284C7] hover:bg-slate-100 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingPosts ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={resetEditor}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold transition-colors"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  New
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
              {posts.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No posts found in <code className="text-xs">{blogDirPreview}</code> yet.
                </div>
              ) : (
                posts.map((post) => {
                  const isActive =
                    mode === 'update' && (originalSlug === post.slug || slug === post.slug);
                  return (
                    <div
                      key={post.slug}
                      className={`group flex items-stretch transition-colors ${
                        isActive
                          ? 'bg-[#0EA5E9]/10 border-l-4 border-[#0284C7]'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => void handleSelectPost(post.slug)}
                        disabled={loadingPostSlug === post.slug || deleting}
                        className="flex-1 min-w-0 text-left px-5 py-4 flex items-start gap-3"
                      >
                        <div className="mt-0.5 shrink-0">
                          {loadingPostSlug === post.slug ? (
                            <Loader2 className="w-4 h-4 animate-spin text-[#0284C7]" />
                          ) : (
                            <FileText
                              className={`w-4 h-4 ${
                                isActive ? 'text-[#0284C7]' : 'text-slate-400'
                              }`}
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-sm text-[#0F172A] line-clamp-2 leading-snug">
                            {post.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-1 truncate">
                            {post.slug}.md • {formatPostDate(post.date)}
                          </p>
                        </div>
                      </button>
                      <div className="flex items-center gap-0.5 pr-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleSelectPost(post.slug)}
                          disabled={loadingPostSlug === post.slug || deleting}
                          title={`Edit "${post.title}"`}
                          aria-label={`Edit ${post.title}`}
                          className={`p-2 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                            isActive
                              ? 'text-[#0284C7] bg-[#0EA5E9]/15'
                              : 'text-slate-400 hover:text-[#0284C7] hover:bg-[#0EA5E9]/10'
                          }`}
                        >
                          <PenSquare className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitError(null);
                            setDeleteTarget({
                              slug: post.slug,
                              title: post.title,
                              sha: post.sha,
                            });
                          }}
                          disabled={!configured || deleting}
                          title={
                            configured
                              ? `Delete "${post.title}"`
                              : 'Configure GITHUB_TOKEN to delete posts'
                          }
                          aria-label={`Delete ${post.title}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Main Editor */}
          <div
            ref={editorCardRef}
            className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 scroll-mt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2.5">
                {mode === 'update' ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0EA5E9]/10 text-[#0284C7] text-xs font-bold">
                    <PenSquare className="w-3.5 h-3.5" />
                    Editing: {originalSlug || cleanSlugPreview}.md
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#14B8A6]/10 text-[#0D9488] text-xs font-bold">
                    <FilePlus2 className="w-3.5 h-3.5" />
                    New Post
                  </span>
                )}
                {hasUnsavedChanges && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    Unsaved changes
                  </span>
                )}
                {editingSha && (
                  <span className="text-[11px] font-mono text-slate-400">
                    sha: {editingSha.slice(0, 7)}
                  </span>
                )}
              </div>

              {mode === 'update' && (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={resetEditor}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({
                        slug: originalSlug || slugify(slug) || slug,
                        title: title.trim() || slug,
                        sha: editingSha,
                      })
                    }
                    disabled={!configured || deleting}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete Post
                  </button>
                </div>
              )}
            </div>

            {deleteResult && (
              <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900 space-y-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">{deleteResult.message}</p>
                    <p className="text-xs text-emerald-800 mt-1 flex items-center gap-1.5 font-mono">
                      <GitCommitHorizontal className="w-3.5 h-3.5" />
                      {deleteResult.commitSha.slice(0, 7)} — {deleteResult.commitMessage}
                    </p>
                  </div>
                </div>
                {deleteResult.commitUrl && (
                  <div className="pt-1 text-xs font-bold">
                    <a
                      href={deleteResult.commitUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                    >
                      View Delete Commit
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {publishResult && (
              <div
                className={`mb-6 rounded-2xl p-5 text-sm space-y-3 border ${
                  publishResult.warning
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {publishResult.warning ? (
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold">{publishResult.message}</p>
                    <p className="text-xs opacity-80 mt-1 flex items-center gap-1.5 font-mono">
                      <GitCommitHorizontal className="w-3.5 h-3.5" />
                      {publishResult.commitSha.slice(0, 7)} — {publishResult.commitMessage}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
                  <a
                    href={publishResult.commitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                  >
                    View Commit
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={publishResult.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                  >
                    View Markdown File
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <Link
                    href={`/blog/${publishResult.slug}`}
                    className="inline-flex items-center gap-1 text-[#0284C7] hover:underline"
                  >
                    Post URL (/blog/{publishResult.slug})
                  </Link>
                </div>
              </div>
            )}

            {submitError && (
              <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-700 flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Title */}
              <div>
                <label
                  htmlFor="blog-title"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  id="blog-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g., Best AC Temperature Settings for Kakinada Summers"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm sm:text-base font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                />
              </div>

              {/* Slug */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="blog-slug"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Slug <span className="text-red-500">*</span>
                  </label>
                  {mode === 'update' && (
                    <button
                      type="button"
                      onClick={() => setSlugUnlocked((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                    >
                      {slugUnlocked ? (
                        <>
                          <Lock className="w-3 h-3" />
                          Lock slug
                        </>
                      ) : (
                        <>
                          <Unlock className="w-3 h-3" />
                          Unlock to rename
                        </>
                      )}
                    </button>
                  )}
                </div>
                <input
                  id="blog-slug"
                  type="text"
                  required
                  readOnly={mode === 'update' && !slugUnlocked}
                  value={slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="best-ac-temperature-settings-kakinada"
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9] ${
                    mode === 'update' && !slugUnlocked
                      ? 'border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed'
                      : 'border-slate-300 bg-white text-[#0F172A]'
                  }`}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  File path:{' '}
                  <code className="text-[#0B192C] font-semibold">
                    {blogDirPreview}/{cleanSlugPreview}.md
                  </code>{' '}
                  • Public URL:{' '}
                  <code className="text-[#0284C7] font-semibold">
                    /blog/{cleanSlugPreview}
                  </code>
                </p>
                {isSlugChanged && (
                  <p className="mt-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    Saving will create <code>{cleanSlugPreview}.md</code> and delete the old{' '}
                    <code>{originalSlug}.md</code> file so there are no duplicates.
                  </p>
                )}
              </div>

              {/* Optional metadata row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="blog-date"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Publish Date
                  </label>
                  <input
                    id="blog-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="blog-author"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Author
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={DEFAULT_AUTHOR}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="blog-tags"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Tags (comma-separated)
                  </label>
                  <input
                    id="blog-tags"
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="AC Repair, Kakinada"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div>
                <label
                  htmlFor="blog-excerpt"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Excerpt / Meta Description (optional)
                </label>
                <input
                  id="blog-excerpt"
                  type="text"
                  maxLength={320}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Auto-generated from content if left blank."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                />
              </div>

              {/* Media Upload (Images & Videos) */}
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B192C] flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#0284C7]" />
                      Upload Media (Images &amp; Videos)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Commits files to{' '}
                      <code className="text-[#0B192C] font-semibold">
                        {repoInfo?.mediaDir || 'public/uploads/blog'}/
                      </code>{' '}
                      and inserts them directly into your post. Max {formatBytes(MAX_MEDIA_BYTES)} per file.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-slate-200">
                      <ImageIcon className="w-3 h-3 text-[#0284C7]" />
                      PNG/JPG/WebP/GIF/AVIF
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-slate-200">
                      <Film className="w-3 h-3 text-[#14B8A6]" />
                      MP4/WebM/MOV/OGG
                    </span>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  id="blog-media-file"
                  type="file"
                  accept={ALLOWED_MEDIA_ACCEPT}
                  onChange={(e) => handleSelectMediaFile(e.target.files?.[0] || null)}
                  className="hidden"
                />

                {!mediaFile ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setMediaDragging(true);
                    }}
                    onDragLeave={() => setMediaDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setMediaDragging(false);
                      handleSelectMediaFile(e.dataTransfer.files?.[0] || null);
                    }}
                    className={`rounded-xl border-2 border-dashed px-4 py-6 text-center cursor-pointer transition-colors ${
                      mediaDragging
                        ? 'border-[#0284C7] bg-[#0EA5E9]/10'
                        : 'border-slate-300 bg-white hover:border-[#0284C7] hover:bg-[#0EA5E9]/5'
                    }`}
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0EA5E9]/10 text-[#0284C7] mb-2">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Click to choose an image or video, or drag &amp; drop here
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Videos render with built-in playback controls in your blog post. For large videos (&gt; 3 MB), host on YouTube/Cloudinary and embed a link.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <div className="w-full sm:w-44 shrink-0 rounded-lg overflow-hidden border border-slate-200 bg-slate-900/5">
                        {mediaFile.type.startsWith('video/') && mediaPreviewUrl ? (
                          <video
                            src={mediaPreviewUrl}
                            controls
                            muted
                            className="w-full h-28 object-cover bg-black"
                          />
                        ) : mediaPreviewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={mediaPreviewUrl}
                            alt={mediaAlt || mediaFile.name}
                            className="w-full h-28 object-cover"
                          />
                        ) : null}
                      </div>

                      <div className="flex-1 min-w-0 w-full space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#0F172A] truncate">
                              {mediaFile.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {mediaFile.type.startsWith('video/') ? 'Video' : 'Image'} •{' '}
                              {formatBytes(mediaFile.size)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleClearMediaSelection}
                            disabled={uploadingMedia}
                            title="Remove selected file"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div>
                          <label
                            htmlFor="blog-media-alt"
                            className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
                          >
                            Alt Text / Caption (optional)
                          </label>
                          <input
                            id="blog-media-alt"
                            type="text"
                            maxLength={140}
                            value={mediaAlt}
                            onChange={(e) => setMediaAlt(e.target.value)}
                            placeholder="Describe the image or video"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9]"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => void handleUploadMedia()}
                            disabled={uploadingMedia || !configured}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {uploadingMedia ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Uploading to GitHub...
                              </>
                            ) : (
                              <>
                                <Upload className="w-3.5 h-3.5" />
                                Upload &amp; Insert into Post
                              </>
                            )}
                          </button>
                          {!configured && (
                            <span className="text-[11px] text-amber-700 font-medium">
                              Requires GITHUB_TOKEN on server
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {mediaError && (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{mediaError}</span>
                  </div>
                )}

                {mediaNotice && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{mediaNotice}</span>
                  </div>
                )}

                {uploadedMedia.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Uploaded This Session ({uploadedMedia.length})
                    </p>
                    <div className="space-y-2">
                      {uploadedMedia.map((item) => (
                        <div
                          key={item.publicUrl}
                          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5"
                        >
                          <div className="w-14 h-11 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-black flex items-center justify-center">
                            {item.kind === 'video' ? (
                              <video
                                src={item.previewUrl}
                                muted
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.previewUrl}
                                alt={item.alt}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#0F172A] truncate">
                              {item.fileName}
                            </p>
                            <p className="text-[11px] font-mono text-slate-500 truncate">
                              {item.publicUrl} ({formatBytes(item.size)})
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => insertMarkdownAtCursor(item.markdown)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#0EA5E9]/10 hover:bg-[#0EA5E9]/20 text-[#0284C7] text-[11px] font-bold transition-colors"
                            >
                              Insert
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleCopyText(item.publicUrl, item.markdown)}
                              title="Copy Markdown snippet"
                              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B192C] transition-colors"
                            >
                              {copiedKey === item.publicUrl ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            {item.commitUrl && (
                              <a
                                href={item.commitUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View commit on GitHub"
                                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B192C] transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Markdown Content with Write / Preview */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="blog-content"
                    className="text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Markdown Content <span className="text-red-500">*</span>
                  </label>
                  <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setEditorTab('write')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                        editorTab === 'write'
                          ? 'bg-white text-[#0B192C] shadow-xs'
                          : 'text-slate-500 hover:text-[#0B192C]'
                      }`}
                    >
                      Write
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorTab('preview')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                        editorTab === 'preview'
                          ? 'bg-white text-[#0B192C] shadow-xs'
                          : 'text-slate-500 hover:text-[#0B192C]'
                      }`}
                    >
                      Preview
                    </button>
                  </div>
                </div>

                {editorTab === 'write' ? (
                  <div className="rounded-xl border border-slate-300 overflow-hidden focus-within:ring-2 focus-within:ring-[#0EA5E9] focus-within:border-[#0EA5E9]">
                    <div className="flex flex-wrap items-center gap-1 px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <button
                        type="button"
                        onClick={() => insertSnippet('## ', '', 'Section Heading')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70"
                      >
                        H2
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet('**', '**', 'bold text')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70"
                      >
                        Bold
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet('- ', '', 'List item')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70"
                      >
                        List
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet('[', '](https://example.com)', 'link text')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70"
                      >
                        Link
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet('> ', '', 'Quote')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70"
                      >
                        Quote
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet('`', '`', 'code')}
                        className="px-2 py-1 rounded hover:bg-slate-200/70 font-mono"
                      >
                        Code
                      </button>
                    </div>
                    <textarea
                      ref={textareaRef}
                      id="blog-content"
                      required
                      rows={14}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder={'Write your blog post in Markdown...\n\n## Helpful Heading\n\nShare practical AC repair and cooling tips for Kakinada readers.'}
                      className="w-full px-4 py-3 text-sm font-mono leading-relaxed text-[#0F172A] focus:outline-none resize-y"
                    />
                  </div>
                ) : (
                  <div className="min-h-[320px] rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                    {content.trim() ? (
                      <MarkdownContent content={content} />
                    ) : (
                      <p className="text-sm text-slate-400 italic">
                        Nothing to preview yet. Switch to Write and enter some Markdown.
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Commit Message */}
              <div>
                <label
                  htmlFor="blog-commit-msg"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Git Commit Message (optional)
                </label>
                <input
                  id="blog-commit-msg"
                  type="text"
                  maxLength={140}
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder={
                    isSlugChanged
                      ? `chore(blog): rename "${originalSlug}" to "${cleanSlugPreview}"`
                      : mode === 'update'
                        ? `chore(blog): update post "${title || cleanSlugPreview}"`
                        : `feat(blog): add post "${title || cleanSlugPreview}"`
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                />
              </div>

              {/* Submit Row */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Submits securely via{' '}
                  <code className="text-[#0B192C]">
                    {mode === 'update' && originalSlug
                      ? `PUT /api/blog/${originalSlug}`
                      : 'POST /api/blog'}
                  </code>{' '}
                  using your Vercel <code className="text-[#0B192C]">GITHUB_TOKEN</code>.
                </p>
                <button
                  type="submit"
                  disabled={submitting || !configured}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#0284C7] text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {mode === 'update' ? 'Saving Changes...' : 'Committing to GitHub...'}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {isSlugChanged
                        ? 'Rename & Save Changes'
                        : mode === 'update'
                          ? 'Save Changes'
                          : 'Publish to GitHub'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="delete-blog-modal-title"
                  className="text-lg font-extrabold text-[#0B192C]"
                >
                  Delete Blog Post?
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  You are about to permanently delete{' '}
                  <strong className="text-[#0F172A]">&ldquo;{deleteTarget.title}&rdquo;</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs text-slate-600 space-y-1">
              <p className="font-mono text-[#0B192C] font-semibold break-all">
                {blogDirPreview}/{deleteTarget.slug}.md
              </p>
              <p>
                This creates a delete commit on branch{' '}
                <code className="font-semibold">{repoInfo?.branch || 'main'}</code> and
                triggers an automatic Vercel rebuild.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                disabled={deleting}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-60"
              >
                {deleting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete Post
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
