'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ArticleHeader from '../components/ArticleHeader.jsx';
import CommentsSection from '../components/comments/CommentsSection.jsx';
import Layout from '../components/Layout.jsx';
import MarkdownContent from '../components/MarkdownContent.jsx';
import RelatedPosts from '../components/RelatedPosts.jsx';

export default function BlogDetailPage({ post, posts }) {
  const [comments, setComments] = useState([]);
  const relatedPosts = getRelatedPosts(posts, post);

  function handleAddComment(_slug, comment) {
    setComments((currentComments) => [createComment(comment), ...currentComments]);
  }

  return (
    <Layout variant="article">
      <Link className="mb-8 inline-flex items-center gap-2 font-extrabold text-neutral-500 transition hover:text-teal-800" href="/">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to all posts
      </Link>

      <article>
        <ArticleHeader post={post} />
        <MarkdownContent content={post.content} />
      </article>

      <RelatedPosts posts={relatedPosts} />
      <CommentsSection postSlug={post.slug} comments={comments} onAddComment={handleAddComment} />
    </Layout>
  );
}

function createComment(comment) {
  return {
    ...comment,
    id: crypto.randomUUID(),
    createdAt: new Date().toLocaleString()
  };
}

function getRelatedPosts(posts, activePost) {
  const otherPosts = posts.filter((item) => item.slug !== activePost.slug);
  const activeCategory = activePost.category || 'Uncategorized';
  const categoryMatches = otherPosts.filter((item) => (item.category || 'Uncategorized') === activeCategory);
  const fallbackPosts = otherPosts.filter((item) => (item.category || 'Uncategorized') !== activeCategory);

  return [...categoryMatches, ...fallbackPosts].slice(0, 2);
}
