import React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { getLocalPostBySlug } from '@/lib/blog';
import { formatPostDate } from '@/lib/blog-utils';

const FEATURED_SLUGS = [
  'ac-not-cooling-kakinada-humidity-fixes',
  'ac-water-leakage-kakinada-causes-solutions',
  'ac-outdoor-unit-rust-corrosion-kakinada',
  'ac-summer-maintenance-tips-kakinada',
];

export const HelpfulGuidesSection: React.FC = () => {
  const posts = FEATURED_SLUGS.map((slug) => getLocalPostBySlug(slug)).filter(
    (post): post is NonNullable<typeof post> => post !== null
  );

  if (posts.length === 0) return null;

  return (
    <section
      id="guides"
      aria-labelledby="helpful-guides-heading"
      className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0284C7]/10 text-[#0369A1] text-xs font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              Helpful Guides
            </span>
            <h2
              id="helpful-guides-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight"
            >
              AC Troubleshooting &amp; Maintenance Guides
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Practical checks for coastal humidity, cooling drops, water leaks, and seasonal AC
              maintenance in Kakinada.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0369A1] hover:underline shrink-0"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-[#0284C7]/50 transition-all"
            >
              <div>
                <div className="flex items-center gap-3 text-xs text-slate-600 mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#0369A1]" />
                    {formatPostDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                    {post.readingTimeMinutes} min
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0369A1] transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0369A1] group-hover:gap-2 transition-all"
              >
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
