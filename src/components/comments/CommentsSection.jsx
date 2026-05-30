import { MessageCircle } from 'lucide-react';
import CommentForm from './CommentForm.jsx';
import CommentList from './CommentList.jsx';

export default function CommentsSection({ postSlug, comments, onAddComment, isLoading, error }) {
  return (
    <section className="mt-14 border-t border-stone-300 pt-9" aria-labelledby="comments-title">
      <div className="mb-5 flex items-center justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.08em] text-teal-800">Discussion</p>
          <h2 className="font-serif text-3xl text-neutral-900" id="comments-title">
            Comments
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-stone-200 px-3 py-2 font-extrabold text-teal-900">
          <MessageCircle size={16} aria-hidden="true" />
          {isLoading ? '...' : comments.length}
        </span>
      </div>

      <CommentForm postSlug={postSlug} onAddComment={onAddComment} />
      
      {error ? (
        <div className="mt-5 rounded-lg border border-rose-100 bg-rose-50/50 p-4 text-sm text-rose-800">
          {error}
        </div>
      ) : isLoading ? (
        <div className="mt-5 grid gap-3.5">
          <CommentSkeleton />
          <CommentSkeleton />
          <CommentSkeleton />
        </div>
      ) : (
        <CommentList comments={comments} />
      )}
    </section>
  );
}

function CommentSkeleton() {
  return (
    <div className="animate-pulse rounded-lg border border-stone-200 bg-stone-50/50 p-5">
      <div className="flex items-center gap-2.5">
        <div className="h-4 w-24 rounded bg-stone-200" />
        <div className="h-3 w-16 rounded bg-stone-200" />
      </div>
      <div className="mt-3.5 space-y-2">
        <div className="h-3.5 w-full rounded bg-stone-200" />
        <div className="h-3.5 w-5/6 rounded bg-stone-200" />
      </div>
    </div>
  );
}
