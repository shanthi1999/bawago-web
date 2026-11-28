export const PageLoader = () => (
  <div
    className="flex min-h-screen items-center justify-center bg-surface"
    role="status"
    aria-live="polite"
  >
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-accent-100 border-t-accent-500" />
    <span className="sr-only">Loading</span>
  </div>
);
