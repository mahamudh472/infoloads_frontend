'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ArticleHeader from '../components/ArticleHeader.jsx';
import CommentsSection from '../components/comments/CommentsSection.jsx';
import Layout from '../components/Layout.jsx';
import MarkdownContent from '../components/MarkdownContent.jsx';
import RelatedPosts from '../components/RelatedPosts.jsx';
import { getComments, createComment as apiCreateComment } from '../data/blogs.js';

export default function BlogDetailPage({ post, posts }) {
  const [comments, setComments] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [commentsError, setCommentsError] = useState(null);
  const relatedPosts = getRelatedPosts(posts, post);

  useEffect(() => {
    let active = true;
    setIsLoadingComments(true);
    setCommentsError(null);

    getComments(post.slug)
      .then((data) => {
        if (active) {
          setComments(data);
          setIsLoadingComments(false);
        }
      })
      .catch((error) => {
        if (active) {
          console.error('Error fetching comments:', error);
          setCommentsError('Failed to load comments. Please refresh the page to try again.');
          setIsLoadingComments(false);
        }
      });

    return () => {
      active = false;
    };
  }, [post.slug]);

  async function handleAddComment(slug, comment) {
    const newComment = await apiCreateComment(slug, {
      name: comment.name,
      email: comment.email,
      content: comment.message
    });
    setComments((currentComments) => [newComment, ...currentComments]);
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
      <CommentsSection 
        postSlug={post.slug} 
        comments={comments} 
        onAddComment={handleAddComment} 
        isLoading={isLoadingComments}
        error={commentsError}
      />
    </Layout>
  );
}

function getRelatedPosts(posts, activePost) {
  const otherPosts = posts.filter((item) => item.slug !== activePost.slug);
  const activeCategory = activePost.category || 'Uncategorized';
  const categoryMatches = otherPosts.filter((item) => (item.category || 'Uncategorized') === activeCategory);
  const fallbackPosts = otherPosts.filter((item) => (item.category || 'Uncategorized') !== activeCategory);

  return [...categoryMatches, ...fallbackPosts].slice(0, 2);
}
