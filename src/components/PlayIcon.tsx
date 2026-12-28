/** Two bars that turn into a triangle and back. */
export function PlayIcon({ paused }: { paused: boolean }) {
  return (
    <svg className="play-icon" viewBox="0 0 16 16" data-paused={paused || undefined} aria-hidden="true">
      <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />
      <path d="M4 2l9 6-9 6z" />
    </svg>
  );
}
