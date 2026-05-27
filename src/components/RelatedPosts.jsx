import PostCard from './PostCard.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function RelatedPosts({ posts }) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 border-t border-stone-300 pt-9" aria-labelledby="related-title">
      <SectionHeader
        eyebrow="Keep reading"
        title="Related blogs"
        titleId="related-title"
        description="More articles selected from the same topic area and recent editorial notes."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
