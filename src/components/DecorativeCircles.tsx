export function DecorativeCircles({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="animate-float absolute -right-16 -top-16 h-72 w-72 rounded-full bg-mcf-lavender/30 blur-2xl" />
      <div className="animate-float-delayed absolute -left-20 top-1/3 h-56 w-56 rounded-full bg-mcf-mint/25 blur-2xl" />
      <div className="animate-float absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-mcf-sky/30 blur-2xl" />
    </div>
  );
}
