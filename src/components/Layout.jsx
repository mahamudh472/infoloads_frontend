import Link from 'next/link';

const navItems = [
  { label: 'Blog', href: '/#blog' },
  { label: 'About', href: '/#about' },
  { label: 'Topics', href: '/#topics' },
  { label: 'Contact', href: '/#contact' }
];

export default function Layout({ children, variant = 'wide' }) {
  const shellClassName =
    variant === 'article'
      ? 'mx-auto max-w-[920px] px-6 py-14 max-sm:px-4 max-sm:py-10'
      : 'mx-auto max-w-[1180px] px-6 py-14 max-sm:px-4 max-sm:py-10';

  return (
    <>
      <header className="mx-auto flex max-w-[1180px] items-center justify-between border-b border-stone-300 px-6 py-5 max-sm:flex-col max-sm:items-start max-sm:gap-4 max-sm:px-4">
        <Link className="font-serif text-[1.35rem] font-bold text-neutral-900" href="/">
          Infoloads
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 max-sm:justify-start" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a className="text-sm font-bold text-neutral-500 transition hover:text-teal-800" href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <main className={shellClassName}>{children}</main>
    </>
  );
}
