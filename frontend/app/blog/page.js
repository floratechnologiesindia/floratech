import Link from 'next/link';
import CtaBand from '../../components/CtaBand';
import PageHeader from '../../components/PageHeader';
import { getBlogPosts, REVALIDATE_SECONDS } from '../../lib/api';
import { formatDate } from '../../lib/formatDate';
import { buildDetailMetadata } from '../../lib/seo';

export const revalidate = REVALIDATE_SECONDS;

export const metadata = buildDetailMetadata({
  path: '/blog',
  title: 'Blog: Websites, AI and SEO for Small Businesses',
  description:
    'Practical guides from Flora Technologies on business websites, AI chatbots and search visibility for small businesses and researchers in India.',
});

export default async function BlogPage() {
  const posts = await getBlogPosts();
  return (
    <>
      <PageHeader
        trail={[{ name: 'Blog', path: '/blog' }]}
        title="Blog"
        lead="Practical guides on websites, AI chatbots and being found online."
      />
      <section className="section">
        <div className="wrap">
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.slug}>
                {post.publishedAt && <time dateTime={new Date(post.publishedAt).toISOString()}>{formatDate(post.publishedAt)}</time>}
                <div>
                  <h2>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p>{post.excerpt}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
