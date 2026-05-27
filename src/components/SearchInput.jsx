import { Search } from 'lucide-react';

export default function SearchInput({ value, onChange }) {
  return (
    <label className="flex min-h-16 w-full items-center gap-3 rounded-lg border border-stone-300 bg-stone-50 px-5 text-neutral-500 shadow-[0_18px_50px_rgba(39,38,33,0.06)]">
      <Search size={22} aria-hidden="true" />
      <span className="sr-only">Search blog posts</span>
      <input
        className="w-full min-w-0 bg-transparent text-lg text-neutral-800 outline-none placeholder:text-neutral-400"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search posts, topics, or authors"
      />
    </label>
  );
}
