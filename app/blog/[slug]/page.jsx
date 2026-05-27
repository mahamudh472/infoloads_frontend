import { notFound } from 'next/navigation';
import { posts } from '../../../src/data/posts.js';
import BlogDetailPage from '../../../src/screens/BlogDetailPage.jsx';

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: 'Post not found | Infoloads'
    };
  }

  return {
    title: `${post.title} | Infoloads`,
    description: post.excerpt
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailPage post={post} posts={posts} />;
}
