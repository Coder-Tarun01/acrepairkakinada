import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  User,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { getAllLocalPostSlugs, getAllLocalPosts, getLocalPostBySlug } from '@/lib/blog';
import { formatPostDate } from '@/lib/blog-utils';
import { MarkdownContent } from '@/components/MarkdownContent';
import { JsonLd } from '@/components/JsonLd';
import { SITE_CONFIG, buildWhatsAppUrl } from '@/data/siteData';
import { buildBlogPostingSchema, buildBreadcrumbSchema } from '@/lib/schema';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllLocalPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getLocalPostBySlug(slug);
  if (!post) return {};

  const canonicalUrl = `${SITE_CONFIG.siteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags.length > 0 ? post.tags : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: `${post.title} | AC Repair Kakinada`,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getLocalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getAllLocalPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const blogSchema = buildBlogPostingSchema(post);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.siteUrl },
    { name: 'Blog', url: `${SITE_CONFIG.siteUrl}/blog` },
    { name: post.title, url: `${SITE_CONFIG.siteUrl}/blog/${post.slug}` },
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello AC Repair Kakinada! I just read "${post.title}" and would like to book an AC service.`
  );

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Article Hero */}
      <section className="bg-[#0B192C] text-white py-12 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-400 mb-6 flex flex-wrap items-center gap-2"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8] line-clamp-1">{post.title}</span>
          </nav>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex px-3 py-1 rounded-full bg-[#0EA5E9]/15 border border-[#0EA5E9]/30 text-[#38BDF8] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight mb-5">
            {post.title}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-7">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300 border-t border-white/10 pt-5">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#38BDF8]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#38BDF8]" />
              {formatPostDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#14B8A6]" />
              {post.readingTimeMinutes} min read
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 lg:p-12 shadow-xs">
            <MarkdownContent content={post.content} />

            {/* Service Callout */}
            <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#0B192C] to-[#122B4A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-extrabold">
                  Need AC Repair in Kakinada?
                </h2>
                <p className="text-slate-200 text-sm">
                  {SITE_CONFIG.businessName} connects you with independent local AC technicians via
                  WhatsApp or phone.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] hover:text-[#0369A1] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all articles
            </Link>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-14">
              <h2 className="text-2xl font-extrabold text-[#0B192C] mb-6">
                More Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#0EA5E9]/50 hover:shadow-md transition-all"
                  >
                    <p className="text-xs text-slate-500 mb-2">
                      {formatPostDate(related.date)} • {related.readingTimeMinutes} min read
                    </p>
                    <h3 className="font-bold text-[#0B192C] group-hover:text-[#0284C7] transition-colors leading-snug mb-2">
                      {related.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7]">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
