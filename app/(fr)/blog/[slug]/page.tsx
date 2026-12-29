import { typeName } from '@/lib/article-types';
import { ArticleFooter } from '@/components/article-footer';
import { ArticleBody } from '@/components/article-body';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getBlogPostBySlug, getBlogPosts, sectionHeadings, markdownToHtml } from '@/lib/markdown';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { StructuredData } from '@/components/structured-data';
import { articleJsonLd, breadcrumbJsonLd, buildArticleMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getBlogPosts('fr').map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams.slug, 'fr');

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return buildArticleMetadata({
    locale: 'fr',
    post: { slug: post.slug, ...post.meta },
  });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams.slug, 'fr');

  if (!post) {
    notFound();
  }

  const html = await markdownToHtml(post.content, 'fr');
  const postMeta = { slug: post.slug, ...post.meta };
  const badgeValue = (post.meta.difficulty || post.meta.severity || '').toUpperCase();
  const contentType = typeName(post.meta.category, 'fr');
  const headings = sectionHeadings(html);
  const isCriticalLike = badgeValue === 'CRITICAL' || badgeValue === 'HARD' || badgeValue === 'INSANE';

  return (
    <div className="reading-frame frame-stack py-12 xl:py-16"
    >
      <StructuredData data={articleJsonLd(postMeta, 'fr')} />
      <StructuredData
        data={breadcrumbJsonLd('fr', [
          { name: 'Accueil', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: post.meta.title, path: `/blog/${post.slug}` },
        ])}
      />
      <div className="reading-column">
        <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors mb-12 uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" />
          Retour aux articles
        </Link>

        <article>
        <header className="mb-16 border-b border-outline-variant/20 pb-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="font-mono text-xs text-primary bg-primary/10 px-3 py-1.5 border border-primary/20">
              {post.meta.id}
            </span>
            <span className="font-mono text-xs text-on-surface-variant">
              <time dateTime={post.meta.date}>{post.meta.date}</time>
              {post.meta.updated && post.meta.updated !== post.meta.date && <span> · Mis à jour le <time dateTime={post.meta.updated}>{post.meta.updated}</time></span>}
            </span>
            <span className={`font-mono text-xs px-3 py-1.5 border ${isCriticalLike ? 'text-error border-error/30 bg-error/10' : 'text-secondary border-secondary/20'}`}>
              {badgeValue ? `DIFFICULTÉ : ${badgeValue}` : `TYPE : ${contentType}`}
            </span>
            <span className="font-mono text-xs text-on-surface-variant">
              Auteur {post.meta.author}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-on-surface tracking-tighter leading-tight mb-8">
            {post.meta.title}
          </h1>
          
          <div className="flex flex-wrap gap-3">
            {post.meta.tags.map(tag => (
              <span key={tag} className="font-mono text-xs text-on-surface-variant uppercase bg-surface-container px-3 py-1 border border-outline-variant/20">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {headings.length >= 4 && <details className="article-contents">
          <summary>Sommaire</summary>
          <ol>{headings.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
        </details>}
        <ArticleBody html={html} />

        <ArticleFooter locale="fr" />
        </article>
      </div>
    </div>
  );
}
