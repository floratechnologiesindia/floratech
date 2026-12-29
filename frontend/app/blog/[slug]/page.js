import { notFound } from 'next/navigation';
import Image from 'next/image';
import CtaBand from '../../../components/CtaBand';
import JsonLd from '../../../components/JsonLd';
import PageHeader from '../../../components/PageHeader';
import { getBlogBySlug, getBlogPosts } from '../../../lib/api';
import { formatDate } from '../../../lib/formatDate';
import { blogPostingJsonLd, buildDetailMetadata, getSiteUrl } from '../../../lib/seo';
import { sanitizeBlogHtml } from '../../../lib/sanitizeBlogHtml';

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: 'Article not found | Flora Technologies', robots: { index: false } };
  return buildDetailMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    metaTitle: post.metaTitle || undefined,
    description: post.excerpt,
    metaDescription: post.metaDescription || undefined,
    imageUrl: post.featuredImage || undefined,
    imageAlt: post.featuredImageAlt,
    ogType: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    noIndex: post.noIndex,
  });
}

export default async function BlogDetail({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return notFound();

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post, getSiteUrl())} />
      <article>
        <PageHeader
          trail={[
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
          title={post.title}
          lead={post.excerpt}
        >
          {post.publishedAt && (
            <p className="byline">
              {post.author}, <time dateTime={new Date(post.publishedAt).toISOString()}>{formatDate(post.publishedAt)}</time>
            </p>
          )}
        </PageHeader>
        <div className="section">
          <div className="wrap">
            {post.featuredImage && (
              <div className="article-image">
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt}
                  fill
                  preload
                  sizes="(max-width: 800px) 100vw, 760px"
                />
              </div>
            )}
            <div className="blog-content" dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }} />
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
