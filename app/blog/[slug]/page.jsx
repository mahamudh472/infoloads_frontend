import { notFound } from 'next/navigation';
import { getBlogBySlug, getBlogs } from '../../../src/data/blogs.js';
import BlogDetailPage from '../../../src/screens/BlogDetailPage.jsx';

export async function generateStaticParams() {
  const posts = await getBlogs();

  return posts.map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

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
  const [post, posts] = await Promise.all([getBlogBySlug(slug), getBlogs()]);

  if (!post) {
    notFound();
  }

  return <BlogDetailPage post={post} posts={posts} />;
}
