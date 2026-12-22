export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 100 80" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M1 31 59 33 32 13 45 0 99 32 98 48 46 80 33 68 60 48 0 50Z" />
    </svg>
  );
}
