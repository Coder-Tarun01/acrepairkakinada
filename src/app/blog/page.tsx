import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  BookOpen,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { getAllLocalPosts } from '@/lib/blog';
import { formatPostDate } from '@/lib/blog-utils';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'AC Repair & Maintenance Blog',
  description:
    'Practical air conditioning tips, maintenance guides, cooling advice, and HVAC insights tailored for homes and businesses in Kakinada, Andhra Pradesh.',
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/blog`,
  },
  openGraph: {
    title: 'AC Repair & Maintenance Blog | AC Repair Kakinada',
    description:
      'Expert AC maintenance guides, summer cooling tips, and HVAC troubleshooting advice for Kakinada homeowners and businesses.',
    url: `${SITE_CONFIG.siteUrl}/blog`,
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const posts = getAllLocalPosts();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Blog', url: `${SITE_CONFIG.siteUrl}/blog` },
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello AC Repair Kakinada! I read your blog and would like to ask about AC service.'
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Header Banner */}
      <section className="bg-[#0B192C] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-400 mb-4 flex items-center gap-2"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Blog</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0EA5E9]/15 border border-[#0EA5E9]/30 text-[#38BDF8] text-xs font-semibold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              AC Tips &amp; Guides
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              AC Care &amp; HVAC <span className="text-[#38BDF8]">Insights</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Practical advice on keeping your split, window, and commercial AC systems
              running efficiently through Kakinada&apos;s coastal heat and humidity.
            </p>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-xs">
              <BookOpen className="w-10 h-10 text-[#0284C7] mx-auto mb-4" />
              <h2 className="text-xl font-bold text-[#0F172A]">No posts published yet</h2>
              <p className="text-slate-600 mt-2 max-w-md mx-auto">
                Check back soon for practical AC repair and maintenance guides for Kakinada.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#0EA5E9]/50 transition-all duration-300"
                >
                  <div className="h-2 bg-gradient-to-r from-[#0B192C] via-[#0284C7] to-[#14B8A6]" />
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex px-2.5 py-1 rounded-full bg-[#0EA5E9]/10 text-[#0284C7] text-[11px] font-semibold tracking-wide"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <h2 className="text-xl font-extrabold text-[#0B192C] group-hover:text-[#0284C7] transition-colors leading-snug mb-3">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-sm text-[#475569] leading-relaxed mb-6 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#0284C7]" />
                          {formatPostDate(post.date)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#14B8A6]" />
                          {post.readingTimeMinutes} min read
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-[#0284C7] group-hover:gap-1.5 transition-all"
                      >
                        Read
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-16 rounded-3xl bg-[#0B192C] text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Need AC repair in Kakinada?
              </h2>
              <p className="text-slate-200 text-sm sm:text-base">
                Contact {SITE_CONFIG.businessName} on WhatsApp or call to connect with an available
                independent local AC technician.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
