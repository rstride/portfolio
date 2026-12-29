import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import '../globals.css';
import { Footer } from '@/components/footer';
import { MotionPreference } from '@/components/motion/preference';
import { Navigation } from '@/components/navigation';
import { StructuredData } from '@/components/structured-data';
import { getBlogPosts } from '@/lib/markdown';
import { BlogAlternates } from '@/lib/blog-alternates';
import { pageSeo, siteName, siteUrl, websiteJsonLd } from '@/lib/seo';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--space-grotesk' });
const inter = Inter({ subsets: ['latin'], variable: '--inter' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--jetbrains' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: pageSeo.home.en.title,
  description: pageSeo.home.en.description,
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning data-scroll-behavior="smooth" lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head><MotionPreference /></head>
      <body className="bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary antialiased min-h-screen flex flex-col">
        <StructuredData data={websiteJsonLd('en')} />
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation publishedBlogSlugs={BlogAlternates.publishedSlugIndex(getBlogPosts)} />
        <main id="main" tabIndex={-1} className="flex-grow">{children}</main>
        <Footer locale="en" />
      </body>
    </html>
  );
}
