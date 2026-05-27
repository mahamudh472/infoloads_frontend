export default function SectionHeader({ eyebrow, title, description, titleId }) {
  return (
    <div className="mb-6 max-w-[700px]">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.08em] text-teal-800">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight text-neutral-900 md:text-5xl" id={titleId}>
        {title}
      </h2>
      {description ? <p className="mt-3 leading-7 text-neutral-600">{description}</p> : null}
    </div>
  );
}
