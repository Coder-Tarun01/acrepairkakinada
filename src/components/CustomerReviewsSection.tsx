import React from 'react';
import { Calendar, MapPin, Star, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteData';
import {
  computeReviewStats,
  formatReviewDate,
  type ReviewItem,
} from '@/lib/reviews-utils';

interface CustomerReviewsSectionProps {
  reviews: ReviewItem[];
}

/**
 * Displays genuine published customer feedback only.
 * Intentionally emits NO AggregateRating/Review structured data and NO Google branding.
 * Automatically hidden when there are zero published reviews.
 */
export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  reviews,
}) => {
  const published = reviews.filter((item) => item.published);
  if (published.length === 0) {
    return null;
  }

  const { averageRating, publishedCount } = computeReviewStats(published);
  const roundedStars = Math.round(averageRating);

  return (
    <section
      id="reviews"
      aria-labelledby="customer-reviews-heading"
      className="py-16 sm:py-24 bg-white border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Computed Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-xs font-bold uppercase tracking-wider mb-3">
              Customer Feedback
            </span>
            <h2
              id="customer-reviews-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight"
            >
              Customer Reviews &amp; Ratings
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Genuine feedback shared directly with {SITE_CONFIG.businessName} and published with
              customer permission.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 px-5 py-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 shadow-xs shrink-0 self-start lg:self-auto">
            <div className="text-left">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold text-[#0B192C] tracking-tight">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-sm font-semibold text-slate-600">/ 5</span>
              </div>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                Based on {publishedCount} published review{publishedCount === 1 ? '' : 's'}
              </p>
            </div>
            <div
              className="flex items-center gap-0.5 pl-4 border-l border-slate-200"
              aria-label={`Average rating ${averageRating.toFixed(1)} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <Star
                  key={value}
                  aria-hidden="true"
                  className={`w-5 h-5 ${
                    value <= roundedStars
                      ? 'text-amber-500 fill-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {published.map((review) => (
            <article
              key={review.id}
              className="h-full bg-[#F8FAFC] rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs hover:bg-white hover:shadow-md hover:border-[#0284C7]/40 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <Star
                        key={value}
                        aria-hidden="true"
                        className={`w-4 h-4 ${
                          value <= review.rating
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                    <Calendar className="w-3.5 h-3.5 text-[#0369A1]" aria-hidden="true" />
                    {formatReviewDate(review.date)}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed whitespace-pre-wrap">
                  &ldquo;{review.feedback}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70 space-y-1.5">
                <p className="text-sm font-bold text-[#0F172A]">{review.name}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  {review.locality && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                      {review.locality}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 font-medium text-[#0369A1]">
                    <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                    {review.serviceType}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
