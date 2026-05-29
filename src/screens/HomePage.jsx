'use client';

import { useMemo, useState } from 'react';
import Layout from '../components/Layout.jsx';
import PostCard from '../components/PostCard.jsx';
import SearchInput from '../components/SearchInput.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

export default function HomePage({ posts }) {
  const [query, setQuery] = useState('');
  const visiblePosts = useFilteredPosts(posts, query);
  const categories = useCategories(posts);

  return (
    <Layout>
      <section className="mb-7">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.08em] text-teal-800">
            AI coding, dev tools, and modern engineering
          </p>
          <h1 className="max-w-[880px] font-serif text-5xl leading-none text-neutral-900 md:text-7xl">
            Practical tech notes for builders shipping with AI.
          </h1>
          <p className="mt-5 max-w-[720px] text-lg leading-8 text-neutral-600">
            Infoloads covers AI coding workflows, developer tools, frontend systems, and the technical decisions behind
            modern software products.
          </p>
        </div>
        <div className="mt-8 w-full rounded-xl border border-stone-300 bg-white/45 p-3">
          <SearchInput value={query} onChange={setQuery} />
        </div>
      </section>

      <section
        className="mb-14 grid gap-5 border-y border-stone-300 py-5 md:grid-cols-3"
        aria-label="Editorial highlights"
      >
        <article className="grid gap-2">
          <strong className="text-neutral-900">AI coding workflows</strong>
          <span className="leading-7 text-neutral-500">Hands-on notes for using agents, prompts, and reviews well.</span>
        </article>
        <article className="grid gap-2">
          <strong className="text-neutral-900">Modern stacks</strong>
          <span className="leading-7 text-neutral-500">
            Frontend, infrastructure, and product engineering patterns worth keeping.
          </span>
        </article>
        <article className="grid gap-2">
          <strong className="text-neutral-900">Tech signals</strong>
          <span className="leading-7 text-neutral-500">Clear analysis of fast-moving tools without the noise.</span>
        </article>
      </section>

      <section className="scroll-mt-7" id="blog">
        <SectionHeader
          eyebrow="Latest posts"
          title="Browse the tech blog"
          description="Read the newest posts or search by AI topic, tool category, author, and summary."
        />
        <div className="grid gap-5 lg:grid-cols-3" aria-label="Blog posts">
          {visiblePosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section
        className="mt-16 grid scroll-mt-7 items-start gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(280px,1fr)]"
        id="about"
      >
        <SectionHeader
          eyebrow="About"
          title="A focused journal for working developers"
          description="Infoloads publishes practical writing about AI-assisted coding, developer experience, frontend architecture, and useful tech trends."
        />
        <div className="rounded-lg border border-stone-300 bg-stone-50 p-6">
          <p className="leading-7 text-neutral-600">
            The goal is to make fast-moving technology easier to evaluate. Posts favor concrete workflows, tradeoffs,
            code examples, and engineering judgment over hype.
          </p>
          <p className="mt-3 leading-7 text-neutral-600">
            The site is structured for publishing technical notes quickly: markdown articles, topic categories, related
            posts, and a lightweight comment section for reader discussion.
          </p>
        </div>
      </section>

      <section className="mt-16 scroll-mt-7" id="topics">
        <SectionHeader
          eyebrow="Topics"
          title="Explore the stack"
          description="A quick view of the technical areas covered by the journal."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <article className="rounded-lg border border-stone-300 bg-stone-50 p-6" key={category.name}>
              <span className="text-xs font-extrabold uppercase text-teal-800">
                {category.count} post{category.count > 1 ? 's' : ''}
              </span>
              <h3 className="mt-3 font-serif text-2xl leading-tight text-neutral-900">{category.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section
        className="mt-16 flex scroll-mt-7 items-center justify-between gap-6 rounded-lg bg-neutral-900 p-8 text-stone-50 max-md:flex-col max-md:items-start"
        id="contact"
      >
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.08em] text-teal-100">Contact</p>
          <h2 className="font-serif text-4xl leading-tight">Have a tech topic to unpack?</h2>
          <p className="mt-3 max-w-xl leading-7 text-stone-300">
            Send an AI coding question, tooling idea, framework note, or field report from your team.
          </p>
        </div>
        <a
          className="whitespace-nowrap rounded-lg border border-stone-50/30 px-4 py-3 font-extrabold"
          href="mailto:hello@infoloads.example"
        >
          hello@infoloads.example
        </a>
      </section>
    </Layout>
  );
}

function useCategories(posts) {
  return useMemo(() => {
    const categoryMap = posts.reduce((currentMap, post) => {
      const category = post.category || 'Uncategorized';
      currentMap.set(category, (currentMap.get(category) || 0) + 1);
      return currentMap;
    }, new Map());

    return Array.from(categoryMap, ([name, count]) => ({ name, count }));
  }, [posts]);
}

function useFilteredPosts(posts, query) {
  return useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
      return posts;
    }

    return posts.filter((post) =>
      [post.title, post.excerpt, post.category, post.author].some((value) =>
        (value || '').toLowerCase().includes(searchTerm)
      )
    );
  }, [posts, query]);
}
