import { BlogPage } from '@/features/blog/blog-page';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({
  locale: 'en',
  ...pageSeo.blog.en,
});

export default function BlogArchive() {
  return <BlogPage locale="en" />;
}
