import Link from 'next/link';

export default function PostCard({ post }) {
  return (
    <article className="flex min-h-[300px] flex-col rounded-lg border border-stone-300 bg-stone-50 p-6 shadow-[0_18px_50px_rgba(39,38,33,0.08)] max-lg:min-h-0 max-sm:p-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-500">
        <span className="font-extrabold text-teal-800">{post.category || 'Uncategorized'}</span>
        {post.readTime ? <span>{post.readTime}</span> : null}
      </div>
      <h2 className="my-5 font-serif text-[1.75rem] leading-tight text-neutral-900">
        <Link className="transition hover:text-teal-800" href={`/blog/${post.slug}/`}>
          {post.title}
        </Link>
      </h2>
      <p className="leading-7 text-neutral-600">{post.excerpt}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-stone-300 pt-5 text-sm text-neutral-500">
        {post.author ? <span>{post.author}</span> : <span />}
        {post.date ? <span>{post.date}</span> : <span />}
      </div>
    </article>
  );
}
