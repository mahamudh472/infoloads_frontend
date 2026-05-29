export default function Spinner({ label = 'Loading' }) {
  return (
    <div className="inline-flex items-center justify-center" role="status" aria-label={label}>
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-stone-300 border-t-teal-800" />
      <span className="sr-only">{label}</span>
    </div>
  );
}