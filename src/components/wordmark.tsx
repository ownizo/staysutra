export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="font-serif text-lg tracking-normal text-ink">staysutra</span>
      <span className="mt-1.5 h-px w-8 bg-ink" aria-hidden />
    </span>
  );
}
