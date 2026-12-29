'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ExternalLink,
  GitCommitHorizontal,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {
  MAX_BACKLINKS,
  isSafeHttpUrl,
  validateBacklinks,
  type BacklinkItem,
} from '@/lib/backlinks-utils';

interface BacklinksAdminTabProps {
  adminSecret: string;
  configured: boolean;
  branch: string;
  backlinksPath?: string;
}

interface SaveBacklinksResult {
  backlinks: BacklinkItem[];
  path: string;
  sha: string;
  fileUrl: string;
  commitSha: string;
  commitUrl: string;
  commitMessage: string;
  branch: string;
  message: string;
}

export const BacklinksAdminTab: React.FC<BacklinksAdminTabProps> = ({
  adminSecret,
  configured,
  branch,
  backlinksPath = 'content/backlinks.json',
}) => {
  const [items, setItems] = useState<BacklinkItem[]>([]);
  const [savedItems, setSavedItems] = useState<BacklinkItem[]>([]);
  const [sha, setSha] = useState<string | undefined>(undefined);
  const [resolvedPath, setResolvedPath] = useState(backlinksPath);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveResult, setSaveResult] = useState<SaveBacklinksResult | null>(null);
  const [commitMessage, setCommitMessage] = useState('');

  const buildHeaders = useCallback((): HeadersInit => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (adminSecret.trim()) {
      headers['x-admin-secret'] = adminSecret.trim();
    }
    return headers;
  }, [adminSecret]);

  const loadBacklinks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/backlinks', {
        method: 'GET',
        headers: buildHeaders(),
        cache: 'no-store',
      });

      const data = (await res.json()) as {
        backlinks?: BacklinkItem[];
        sha?: string;
        path?: string;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || 'Failed to load backlinks.');
        return;
      }

      const list = Array.isArray(data.backlinks) ? data.backlinks : [];
      setItems(list);
      setSavedItems(list);
      setSha(data.sha);
      if (data.path) {
        setResolvedPath(data.path);
      }
    } catch {
      setError('Network error while loading backlinks.');
    } finally {
      setLoading(false);
    }
  }, [buildHeaders]);

  useEffect(() => {
    void loadBacklinks();
  }, [loadBacklinks]);

  const hasUnsavedChanges = JSON.stringify(items) !== JSON.stringify(savedItems);

  const handleAdd = () => {
    if (items.length >= MAX_BACKLINKS) {
      setError(`Maximum of ${MAX_BACKLINKS} backlinks reached.`);
      return;
    }
    setError(null);
    setSaveResult(null);
    setItems((prev) => [...prev, { name: '', url: 'https://', description: '' }]);
  };

  const handleChange = (index: number, field: keyof BacklinkItem, value: string) => {
    setError(null);
    setSaveResult(null);
    setItems((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    setError(null);
    setSaveResult(null);
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const handleRemove = (index: number) => {
    setError(null);
    setSaveResult(null);
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleDiscard = () => {
    setItems(savedItems);
    setCommitMessage('');
    setError(null);
    setSaveResult(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaveResult(null);

    const validated = validateBacklinks(items);
    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/backlinks', {
        method: 'PUT',
        headers: buildHeaders(),
        body: JSON.stringify({
          backlinks: validated.backlinks,
          sha,
          commitMessage: commitMessage.trim(),
        }),
      });

      const data = (await res.json()) as Partial<SaveBacklinksResult> & { error?: string };

      if (!res.ok || !data.commitSha || !data.backlinks) {
        setError(data.error || 'Failed to save backlinks to GitHub.');
        return;
      }

      setItems(data.backlinks);
      setSavedItems(data.backlinks);
      setSha(data.sha);
      setCommitMessage('');
      setSaveResult(data as SaveBacklinksResult);
    } catch {
      setError('Network error while saving backlinks to GitHub.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-xs">
        <div className="inline-flex items-center gap-3 text-slate-600 font-medium text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#0284C7]" />
          Loading footer backlinks from GitHub...
        </div>
      </div>
    );
  }

  const previewItems = items.filter(
    (item) => item.name.trim().length > 0 && isSafeHttpUrl(item.url)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Main Backlinks Form */}
      <form
        onSubmit={handleSave}
        className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-extrabold text-[#0B192C] flex items-center gap-2">
                <Link2 className="w-5 h-5 text-[#0284C7]" />
                Footer Backlinks ({items.length})
              </h2>
              {hasUnsavedChanges && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                  Unsaved changes
                </span>
              )}
              {sha && (
                <span className="text-[11px] font-mono text-slate-400">
                  sha: {sha.slice(0, 7)}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Saves to{' '}
              <code className="text-[#0B192C] font-semibold">{resolvedPath}</code> and
              updates the &ldquo;Our Appliance Repair Sites&rdquo; section in the footer.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadBacklinks()}
              disabled={loading || saving}
              title="Refresh backlinks from GitHub"
              className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-[#0284C7] hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={saving || items.length >= MAX_BACKLINKS}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-bold transition-colors disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              Add Backlink
            </button>
          </div>
        </div>

        {saveResult && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">{saveResult.message}</p>
                <p className="text-xs text-emerald-800 mt-1 flex items-center gap-1.5 font-mono">
                  <GitCommitHorizontal className="w-3.5 h-3.5" />
                  {saveResult.commitSha.slice(0, 7)} — {saveResult.commitMessage}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold">
              <a
                href={saveResult.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
              >
                View Commit
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={saveResult.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
              >
                View backlinks.json
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-5 py-4 text-sm text-red-700 flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {items.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-[#F8FAFC] p-10 text-center space-y-3">
            <Link2 className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">No backlinks configured</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              When empty, the &ldquo;Our Appliance Repair Sites&rdquo; section is hidden in
              the footer. Click <strong>Add Backlink</strong> to add a partner link.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Backlink #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      disabled={idx === 0 || saving}
                      title="Move up"
                      aria-label={`Move backlink ${idx + 1} up`}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-[#0B192C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      disabled={idx === items.length - 1 || saving}
                      title="Move down"
                      aria-label={`Move backlink ${idx + 1} down`}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-[#0B192C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    {isSafeHttpUrl(item.url) && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open URL in new tab"
                        className="p-1.5 rounded-lg text-slate-500 hover:bg-white hover:text-[#0284C7] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemove(idx)}
                      disabled={saving}
                      title="Remove backlink"
                      aria-label={`Remove backlink ${idx + 1}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor={`backlink-name-${idx}`}
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Link Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id={`backlink-name-${idx}`}
                      type="text"
                      required
                      maxLength={100}
                      value={item.name}
                      onChange={(e) => handleChange(idx, 'name', e.target.value)}
                      placeholder="e.g., Washing Machine Repair in Kakinada"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`backlink-url-${idx}`}
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Target URL <span className="text-red-500">*</span>
                    </label>
                    <input
                      id={`backlink-url-${idx}`}
                      type="url"
                      required
                      value={item.url}
                      onChange={(e) => handleChange(idx, 'url', e.target.value)}
                      placeholder="https://example.taruninti.in/"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`backlink-desc-${idx}`}
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                  >
                    Description / Tooltip (optional)
                  </label>
                  <input
                    id={`backlink-desc-${idx}`}
                    type="text"
                    maxLength={200}
                    value={item.description}
                    onChange={(e) => handleChange(idx, 'description', e.target.value)}
                    placeholder="Short note shown as tooltip on hover"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <label
            htmlFor="backlinks-commit-msg"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
          >
            Git Commit Message (optional)
          </label>
          <input
            id="backlinks-commit-msg"
            type="text"
            maxLength={140}
            value={commitMessage}
            onChange={(e) => setCommitMessage(e.target.value)}
            placeholder={`chore(backlinks): update partner backlinks (${items.length})`}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-mono text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:border-[#0EA5E9]"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            Commits to <code className="text-[#0B192C] font-semibold">{branch}</code> via{' '}
            <code className="text-[#0B192C]">PUT /api/backlinks</code>.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {hasUnsavedChanges && (
              <button
                type="button"
                onClick={handleDiscard}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors disabled:opacity-50"
              >
                <RotateCcw className="w-4 h-4" />
                Discard
              </button>
            )}
            <button
              type="submit"
              disabled={saving || !configured}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#0284C7] text-white text-sm font-bold shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving Backlinks...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Backlinks to GitHub
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Live Footer Preview */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="rounded-3xl bg-[#0B192C] text-slate-300 border border-white/10 p-6 shadow-sm space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
            Footer Live Preview
          </p>
          <div className="pt-3 border-t border-white/10 space-y-2.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Our Appliance Repair Sites
            </h4>
            {previewItems.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                Section will be hidden when no valid backlinks are saved.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {previewItems.map((site, idx) => (
                  <li key={`${site.url}-${idx}`}>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener"
                      title={site.description || undefined}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#38BDF8] font-medium transition-colors"
                    >
                      <span>{site.name}</span>
                      <ExternalLink className="w-3 h-3 shrink-0 text-[#14B8A6]" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed space-y-1.5">
          <p className="font-bold text-[#0B192C]">How it works</p>
          <p>
            Changes are validated (HTTPS/HTTP URLs only, no duplicate URLs) and saved to{' '}
            <code className="text-[#0B192C]">{resolvedPath}</code> in your GitHub repo.
          </p>
          <p>
            Once committed to <code className="text-[#0B192C]">{branch}</code>, Vercel
            automatically rebuilds and updates the footer across every page.
          </p>
        </div>
      </aside>
    </div>
  );
};
