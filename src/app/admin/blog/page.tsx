import type { Metadata } from 'next';
import { BlogAdminClient } from '@/components/BlogAdminClient';

export const metadata: Metadata = {
  title: 'Blog Admin | AC Repair Kakinada',
  description: 'Create and update Markdown blog posts directly in the GitHub repository.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function BlogAdminPage() {
  return <BlogAdminClient />;
}
