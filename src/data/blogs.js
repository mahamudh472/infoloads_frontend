const BLOG_API_BASE = process.env.NEXT_PUBLIC_BLOG_API_BASE_URL;

if (!BLOG_API_BASE) {
  throw new Error('Missing NEXT_PUBLIC_BLOG_API_BASE_URL');
}

async function fetchJson(path) {
  const response = await fetch(`${BLOG_API_BASE}${path}`);

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }

    throw new Error(`Failed to fetch ${path}: ${response.status}`);
  }

  return response.json();
}

async function postJson(path, data) {
  const response = await fetch(`${BLOG_API_BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error(`Failed to POST to ${path}: ${response.status}`);
  }

  return response.json();
}

function normalizeComment(comment) {
  return {
    id: comment.id,
    name: comment.name || 'Anonymous',
    email: comment.email || '',
    message: comment.content,
    createdAt: comment.created_at ? new Date(comment.created_at).toLocaleString() : new Date().toLocaleString()
  };
}

function createExcerpt(content) {
  const text = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*>`_\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= 180) {
    return text;
  }

  return `${text.slice(0, 177)}...`;
}

function normalizeBlog(blog) {
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt ?? createExcerpt(blog.content),
    author: blog.author ?? '',
    date: blog.date ?? '',
    readTime: blog.readTime ?? '',
    category: blog.category ?? 'Uncategorized',
    content: blog.content
  };
}

export async function getBlogs() {
  const blogs = await fetchJson('/blogs');

  if (!Array.isArray(blogs)) {
    return [];
  }

  return blogs.map(normalizeBlog);
}

export async function getBlogBySlug(slug) {
  const blog = await fetchJson(`/blogs/${encodeURIComponent(slug)}`);

  if (!blog) {
    return null;
  }

  return normalizeBlog(blog);
}

export async function getComments(slug, skip = 0, limit = 100) {
  const comments = await fetchJson(`/blogs/${encodeURIComponent(slug)}/comments?skip=${skip}&limit=${limit}`);

  if (!Array.isArray(comments)) {
    return [];
  }

  return comments.map(normalizeComment);
}

export async function createComment(slug, commentData) {
  const comment = await postJson(`/blogs/${encodeURIComponent(slug)}/comments`, commentData);
  return normalizeComment(comment);
}