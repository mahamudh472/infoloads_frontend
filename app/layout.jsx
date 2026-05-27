import '../src/styles.css';

export const metadata = {
  title: 'Infoloads Tech Blog',
  description: 'Practical writing about AI coding, developer tools, frontend systems, and modern technology.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="min-h-screen min-w-80 bg-stone-100 text-neutral-800 antialiased">{children}</div>
      </body>
    </html>
  );
}
