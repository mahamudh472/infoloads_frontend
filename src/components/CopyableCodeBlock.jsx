'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function CopyableCodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="mb-5 overflow-hidden rounded-lg border border-neutral-700 bg-neutral-900 text-stone-50">
      <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950 px-4 py-2">
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-stone-400">{language || 'code'}</span>
        <button
          className="inline-flex size-8 items-center justify-center rounded-md text-stone-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-teal-300"
          type="button"
          aria-label={copied ? 'Copied code' : 'Copy code'}
          title={copied ? 'Copied' : 'Copy code'}
          onClick={handleCopy}
        >
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        </button>
      </div>
      {mounted ? (
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          customStyle={{
            background: 'transparent',
            margin: 0,
            padding: '1.25rem'
          }}
          codeTagProps={{
            className: 'text-sm leading-7'
          }}
        >
          {code}
        </SyntaxHighlighter>
      ) : (
        <pre className="overflow-x-auto p-5 text-sm leading-7">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
