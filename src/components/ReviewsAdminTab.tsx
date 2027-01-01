'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  MapPin,
  PenSquare,
  Plus,
  RefreshCw,
  ShieldAlert,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  REVIEW_SERVICE_OPTIONS,
  computeReviewStats,
  formatReviewDate,
  todayReviewDate,
  validateReviewInput,
  type ReviewItem,
} from '@/lib/reviews-utils';

interface ReviewsAdminTabProps {
  adminSecret: string;
  configured: boolean;
  branch: string;
  reviewsPath?: string;
}

interface ReviewApiResponse {
  configured?: boolean;
  writable?: boolean;
  source?: 'github' | 'local';
  path?: string;
  branch?: string;
  commitUrl?: string;
  reviews?: ReviewItem[];
  message?: string;
  error?: string;
}

export const ReviewsAdminTab: React.FC<ReviewsAdminTabProps> = ({
  adminSecret,
  configured,
  branch,
  reviewsPath = 'content/reviews.json',
}) => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ text: string; commitUrl?: string } | null>(null);
  const [writable, setWritable] = useState(true);
  const [source, setSource] = useState<'github' | 'local'>(configured ? 'github' : 'local');
  const [resolvedPath, setResolvedPath] = useState(reviewsPath);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('');
  const [serviceType, setServiceType] = useState(REVIEW_SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [date, setDate] = useState(todayReviewDate());

  const stats = computeReviewStats(reviews);

  const buildHeaders = useCallback((): HeadersInit => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (adminSecret.trim()) {
      headers['x-admin-secret'] = adminSecret.trim();
    }
    return headers;
  }, [adminSecret]);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setLocality('');
    setServiceType(REVIEW_SERVICE_OPTIONS[0]);
    setRating(5);
    setFeedback('');
    setDate(todayReviewDate());
    setError(null);
  };

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/reviews', {
        method: 'GET',
        headers: buildHeaders(),
        cache: 'no-store',
      });
      const data = (await res.json()) as ReviewApiResponse;
      if (!res.ok) {
        setError(data.error || 'Failed to load reviews.');
        return;
      }
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      if (typeof data.writable === 'boolean') setWritable(data.writable);
      if (data.source) setSource(data.source);
      if (data.path) setResolvedPath(data.path);
    } catch {
      setError('Network error while loading customer reviews.');
    } finally {
      setLoading(false);
    }
  }, [buildHeaders]);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const handleStartEdit = (review: ReviewItem) => {
    setEditingId(review.id);
    setName(review.name);
    setLocality(review.locality);
    setServiceType(review.serviceType);
    setRating(review.rating);
    setFeedback(review.feedback);
    setDate(review.date);
    setError(null);
    setNotice(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (publishState: boolean) => {
    setError(null);
    setNotice(null);

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      name,
      locality,
      serviceType,
      rating,
      feedback,
      date,
      published: publishState,
    };

    const validated = validateReviewInput(payload, { requireId: Boolean(editingId) });
    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/reviews', {
        method: editingId ? 'PUT' : 'POST',
        headers: buildHeaders(),
        body: JSON.stringify({ review: validated.review }),
      });
      const data = (await res.json()) as ReviewApiResponse;
      if (!res.ok) {
        setError(data.error || 'Failed to save review.');
        return;
      }
      if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      }
      if (data.source) setSource(data.source);
      setNotice({
        text:
          data.message ||
          (publishState
            ? 'Review published and live on the homepage.'
            : 'Review saved as draft (unpublished).'),
        commitUrl: data.commitUrl,
      });
      resetForm();
    } catch {
      setError('Network error while saving review.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (review: ReviewItem) => {
    setError(null);
    setNotice(null);
    setBusyId(review.id);
    try {
      const res = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: buildHeaders(),
        body: JSON.stringify({ id: review.id, published: !review.published }),
      });
      const data = (await res.json()) as ReviewApiResponse;
      if (!res.ok) {
        setError(data.error || 'Failed to update publish status.');
        return;
      }
      if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      }
      setNotice({
        text: data.message || 'Review visibility updated.',
        commitUrl: data.commitUrl,
      });
    } catch {
      setError('Network error while updating review status.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    setNotice(null);
    setBusyId(id);
    try {
      const res = await fetch(`/api/reviews?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: buildHeaders(),
      });
      const data = (await res.json()) as ReviewApiResponse;
      if (!res.ok) {
        setError(data.error || 'Failed to delete review.');
        return;
      }
      if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      }
      if (editingId === id) {
        resetForm();
      }
      setConfirmDeleteId(null);
      setNotice({
        text: data.message || 'Review deleted.',
        commitUrl: data.commitUrl,
      });
    } catch {
      setError('Network error while deleting review.');
    } finally {
      setBusyId(null);
    }
  };

  const editingCurrentPublished = editingId
    ? Boolean(reviews.find((r) => r.id === editingId)?.published)
    : false;

  return (
    <div className="space-y-6">
      {/* Privacy & Authenticity Notice */}
      <div className="rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4 text-sm text-sky-950 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Genuine Feedback Only — Privacy Protected</p>
          <p className="text-sky-900">
            Enter only genuine feedback shared by customers with their permission. Do not paste
            phone numbers, email addresses, or private details. Published reviews are shown on the
            homepage in <code className="font-mono text-xs bg-white/80 px-1.5 py-0.5 rounded">{resolvedPath}</code>{' '}
            ({source === 'github' ? `GitHub branch: ${branch}` : 'local JSON file'}).
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Total</p>
          <p className="mt-1 text-2xl font-extrabold text-[#0B192C]">{stats.total}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">Published</p>
          <p className="mt-1 text-2xl font-extrabold text-[#0F766E]">{stats.publishedCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Unpublished
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-700">{stats.draftCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
            Avg Rating (Live)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0369A1] inline-flex items-center gap-1.5">
            {stats.publishedCount > 0 ? (
              <>
                <span>{stats.averageRating.toFixed(1)}</span>
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" aria-hidden="true" />
              </>
            ) : (
              <span className="text-base font-bold text-slate-500">—</span>
            )}
          </p>
        </div>
      </div>

      {/* Feedback Banners */}
      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-200 px-5 py-3.5 text-sm text-red-900 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {notice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 text-sm text-emerald-950 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <p>{notice.text}</p>
          </div>
          {notice.commitUrl && (
            <a
              href={notice.commitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0369A1] hover:underline"
            >
              <span>View GitHub commit</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}

      {!writable && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3.5 text-sm text-amber-900">
          Read-only mode: configure <code>GITHUB_TOKEN</code> in production to create, edit,
          publish, or delete reviews.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Add / Edit Form */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-5">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="text-lg font-extrabold text-[#0B192C] flex items-center gap-2">
              {editingId ? (
                <>
                  <PenSquare className="w-5 h-5 text-[#0369A1]" />
                  <span>Edit Review</span>
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 text-[#0F766E]" />
                  <span>Add Customer Review</span>
                </>
              )}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="rev-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
              >
                Customer Display Name *
              </label>
              <input
                id="rev-name"
                type="text"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ramesh K."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rev-locality"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                >
                  Locality (Optional)
                </label>
                <input
                  id="rev-locality"
                  type="text"
                  maxLength={80}
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="Optional area"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
                />
              </div>

              <div>
                <label
                  htmlFor="rev-date"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
                >
                  Review Date *
                </label>
                <input
                  id="rev-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="rev-service"
                className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5"
              >
                Service Type *
              </label>
              <select
                id="rev-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
              >
                {REVIEW_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
                {!REVIEW_SERVICE_OPTIONS.includes(serviceType) && serviceType && (
                  <option value={serviceType}>{serviceType}</option>
                )}
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Star Rating (1–5) *
              </span>
              <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((value) => {
                  const active = value <= rating;
                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={rating === value}
                      aria-label={`${value} star${value === 1 ? '' : 's'}`}
                      onClick={() => setRating(value)}
                      className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-amber-50 border-amber-300 text-amber-500'
                          : 'bg-white border-slate-200 text-slate-300 hover:border-amber-200'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${active ? 'fill-amber-400' : ''}`} />
                    </button>
                  );
                })}
                <span className="ml-2 text-sm font-bold text-[#0F172A]">{rating} / 5</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="rev-feedback"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0F172A]"
                >
                  Customer Feedback *
                </label>
                <span className="text-xs text-slate-600">{feedback.length}/1000</span>
              </div>
              <textarea
                id="rev-feedback"
                rows={4}
                maxLength={1000}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Paste genuine customer feedback shared with permission (no phone numbers or emails)."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0EA5E9]/30 focus:border-[#0369A1]"
              />
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={saving || !writable}
                onClick={() => void handleSubmit(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-50 text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
                <span>{editingId ? 'Save & Publish' : 'Publish Review'}</span>
              </button>

              <button
                type="button"
                disabled={saving || !writable}
                onClick={() =>
                  void handleSubmit(editingId ? editingCurrentPublished : false)
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
                <span>
                  {editingId
                    ? editingCurrentPublished
                      ? 'Update Review'
                      : 'Save Draft'
                    : 'Save as Draft'}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Reviews List */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0B192C]">
              Saved Reviews ({reviews.length})
            </h2>
            <button
              type="button"
              onClick={() => void loadReviews()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-slate-600 flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#0369A1]" />
              <span>Loading reviews...</span>
            </div>
          ) : reviews.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <Star className="w-8 h-8 text-slate-300 mx-auto" aria-hidden="true" />
              <p className="text-sm font-bold text-[#0F172A]">No customer reviews added yet</p>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                The homepage reviews section stays automatically hidden until you publish at least
                one genuine customer review.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {reviews.map((review) => {
                const isBusy = busyId === review.id;
                const isConfirming = confirmDeleteId === review.id;
                return (
                  <li key={review.id} className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-[#0F172A] text-base">{review.name}</span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              review.published
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {review.published ? 'Published' : 'Unpublished'}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                          {review.locality && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#0F766E]" />
                              {review.locality}
                            </span>
                          )}
                          <span className="font-medium text-[#0369A1]">{review.serviceType}</span>
                          <span>{formatReviewDate(review.date)}</span>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`w-4 h-4 ${
                              n <= review.rating
                                ? 'text-amber-500 fill-amber-400'
                                : 'text-slate-200'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-[#475569] leading-relaxed whitespace-pre-wrap">
                      {review.feedback}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isBusy || !writable}
                        onClick={() => handleStartEdit(review)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:border-[#0369A1] hover:text-[#0369A1] text-xs font-semibold text-slate-700 cursor-pointer disabled:opacity-50"
                      >
                        <PenSquare className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={isBusy || !writable}
                        onClick={() => void handleTogglePublish(review)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-50 ${
                          review.published
                            ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                            : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                        }`}
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : review.published ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                        {review.published ? 'Unpublish' : 'Publish'}
                      </button>

                      {isConfirming ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy || !writable}
                            onClick={() => void handleDelete(review.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                          >
                            {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isBusy || !writable}
                          onClick={() => setConfirmDeleteId(review.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
