'use client';

import ReactMarkdown from 'react-markdown';
import CopyableCodeBlock from './CopyableCodeBlock.jsx';

export default function MarkdownContent({ content }) {
  return (
    <div className="max-w-none text-[1.08rem] leading-8 text-neutral-700 [&_blockquote]:mb-5 [&_blockquote]:border-l-4 [&_blockquote]:border-teal-800 [&_blockquote]:pl-5 [&_blockquote]:text-neutral-600 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-neutral-900 [&_li]:my-2 [&_ol]:mb-5 [&_p]:mb-5 [&_ul]:mb-5">
      <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
    </div>
  );
}

const markdownComponents = {
  code({ children, className }) {
    const code = String(children).replace(/\n$/, '');
    const language = className?.replace('language-', '');

    if (language) {
      return <CopyableCodeBlock code={code} language={language} />;
    }

    return <code className="rounded bg-stone-200 px-1.5 py-0.5 text-[0.95em] text-neutral-800">{children}</code>;
  },
  pre({ children }) {
    return <>{children}</>;
  }
};
