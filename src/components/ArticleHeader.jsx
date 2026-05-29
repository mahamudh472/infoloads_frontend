import { CalendarDays, UserRound } from 'lucide-react';

export default function ArticleHeader({ post }) {
  return (
    <header className="mb-8 border-b border-stone-300 pb-8">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.08em] text-teal-800">
        {post.category || 'Uncategorized'}
      </p>
      <h1 className="max-w-[880px] font-serif text-5xl leading-none text-neutral-900 md:text-7xl">{post.title}</h1>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-500">
        {post.author ? (
          <span className="inline-flex items-center gap-2">
            <UserRound size={16} aria-hidden="true" />
            {post.author}
          </span>
        ) : null}
        {post.date ? (
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={16} aria-hidden="true" />
            {post.date}
          </span>
        ) : null}
        {post.readTime ? <span>{post.readTime}</span> : null}
      </div>
    </header>
  );
}
