import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { isVideoUrl } from '@/lib/blog-utils';

interface MarkdownContentProps {
  content: string;
}

export const MarkdownContent: React.FC<MarkdownContentProps> = ({ content }) => {
  return (
    <div className="space-y-5 text-[#334155] leading-relaxed text-[15px] sm:text-base">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B192C] pt-4 pb-1">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#0B192C] pt-6 pb-1 border-b border-slate-200/80">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-xl font-bold text-[#0F172A] pt-4">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-lg font-bold text-[#0F172A] pt-3">{children}</h4>
          ),
          p: ({ children }) => <p className="leading-7 sm:leading-8">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc pl-6 space-y-2 marker:text-[#0284C7]">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 space-y-2 marker:text-[#0284C7] marker:font-semibold">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7 pl-1">{children}</li>,
          a: ({ href, children }) => {
            const safeHref =
              typeof href === 'string' &&
              (href.startsWith('/') ||
                href.startsWith('#') ||
                href.startsWith('https://') ||
                href.startsWith('http://') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:'))
                ? href
                : '#';
            const isExternal = /^https?:\/\//i.test(safeHref);
            return (
              <a
                href={safeHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="font-semibold text-[#0284C7] underline decoration-[#0284C7]/35 underline-offset-2 hover:text-[#0369A1] hover:decoration-[#0369A1]"
              >
                {children}
              </a>
            );
          },
          strong: ({ children }) => (
            <strong className="font-bold text-[#0F172A]">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-[#0EA5E9] bg-[#0EA5E9]/5 rounded-r-xl px-5 py-3 text-[#0F172A] italic">
              {children}
            </blockquote>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className?.includes('language-'));
            if (isBlock) {
              return (
                <code className="block bg-[#0B192C] text-slate-100 rounded-xl p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                  {children}
                </code>
              );
            }
            return (
              <code className="bg-slate-100 text-[#0B192C] px-1.5 py-0.5 rounded-md text-[0.9em] font-mono border border-slate-200">
                {children}
              </code>
            );
          },
          pre: ({ children }) => <pre className="overflow-x-auto my-2">{children}</pre>,
          hr: () => <hr className="border-slate-200 my-8" />,
          table: ({ children }) => (
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-xs my-4">
              <table className="w-full text-left text-sm border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[#0B192C] text-white">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 font-semibold whitespace-nowrap">{children}</th>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-slate-200 bg-white">{children}</tbody>
          ),
          tr: ({ children }) => <tr className="hover:bg-slate-50/80">{children}</tr>,
          td: ({ children }) => <td className="px-4 py-3 align-top">{children}</td>,
          img: ({ src, alt }) => {
            const rawSrc = typeof src === 'string' ? src.trim() : '';
            const safeSrc =
              rawSrc.startsWith('/') ||
              rawSrc.startsWith('https://') ||
              rawSrc.startsWith('http://')
                ? rawSrc
                : '';

            if (!safeSrc) {
              return null;
            }

            if (isVideoUrl(safeSrc)) {
              return (
                <figure className="my-5">
                  <video
                    src={safeSrc}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={alt || 'Blog video'}
                    className="w-full rounded-2xl border border-slate-200 bg-black shadow-sm max-h-[540px]"
                  />
                  {alt ? (
                    <figcaption className="mt-2 text-xs text-slate-500 text-center">
                      {alt}
                    </figcaption>
                  ) : null}
                </figure>
              );
            }

            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={safeSrc}
                alt={alt || ''}
                loading="lazy"
                className="rounded-2xl border border-slate-200 shadow-sm max-w-full h-auto my-4"
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
