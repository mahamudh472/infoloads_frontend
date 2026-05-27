export default function CommentList({ comments }) {
  if (comments.length === 0) {
    return (
      <div className="mt-5 grid gap-3.5">
        <p className="text-neutral-500">No comments yet. Start the conversation.</p>
      </div>
    );
  }

  return (
    <div className="mt-5 grid gap-3.5">
      {comments.map((comment) => (
        <article className="rounded-lg border border-stone-300 bg-stone-50/70 p-5" key={comment.id}>
          <div className="flex flex-wrap items-baseline gap-2.5">
            <strong>{comment.name}</strong>
            <span className="text-sm text-neutral-500">{comment.createdAt}</span>
          </div>
          <p className="mt-2.5 leading-7 text-neutral-600">{comment.message}</p>
        </article>
      ))}
    </div>
  );
}
