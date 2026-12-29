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
        <span className="home-kicker">Guides, research and write-ups</span>
        <h1>Blog<span className="text-primary">.</span></h1>
      </header>
      <BlogList posts={posts} locale="en" />
    </div>
  );
}
