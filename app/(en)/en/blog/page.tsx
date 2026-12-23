import { getBlogPosts } from '@/lib/markdown';
import { BlogList } from '@/components/blog-list';
import { buildPageMetadata, pageSeo } from '@/lib/seo';

export const metadata = buildPageMetadata({
  locale: 'en',
  ...pageSeo.blog.en,
});

export default function BlogArchive() {
  const posts = getBlogPosts('en');

  return (
    <div className="page-frame py-6 lg:py-14">
      <header className="portfolio-page-header archive-header">
        <span className="home-kicker">Guides and research</span>
        <h1>Articles</h1>
      </header>
      <BlogList posts={posts} locale="en" />
    </div>
  );
}
