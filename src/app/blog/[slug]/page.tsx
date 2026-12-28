import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blogPosts';
import BlogPostClient from '@/components/BlogPostClient';

export const dynamic = 'force-static';
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const url = `https://zcore.randunu.com/blog/${post.slug}`;
  const ogImage = post.image || '/og/blog.png';
  const ogAlt = post.imageAlt?.en ?? post.title.en;

  return {
    title: `${post.title.en} | A/L Pathway Finder`,
    description: post.excerpt.en,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      siteName: 'A/L Pathway Finder',
      title: post.title.en,
      description: post.excerpt.en,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 675,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title.en,
      description: post.excerpt.en,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title.en,
    description: post.excerpt.en,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Randunu Yasarathna',
      url: 'https://randunu.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'A/L Pathway Finder',
      url: 'https://zcore.randunu.com',
    },
    mainEntityOfPage: `https://zcore.randunu.com/blog/${post.slug}`,
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.q.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a.en,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}
