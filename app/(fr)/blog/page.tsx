import { BlogPage } from '@/features/blog/blog-page';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({
  locale: 'fr',
  ...pageSeo.blog.fr,
});

export default function BlogArchive() {
  return <BlogPage locale="fr" />;
}
