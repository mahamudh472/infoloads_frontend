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