export default function PosSoftwareLoading() {
  return (
    <div
      className="min-h-screen bg-pod-bg pb-28 text-white sm:pb-0"
      aria-busy="true"
      aria-label="Loading POS software page"
    >
      <div className="h-1 w-full animate-pulse bg-gradient-to-r from-pod-primary via-pod-secondary to-pod-accent" />
      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-28 sm:px-6">
        <div className="h-4 w-40 animate-pulse rounded-full bg-white/10" />
        <div className="h-12 max-w-xl animate-pulse rounded-xl bg-white/10" />
        <div className="h-24 max-w-2xl animate-pulse rounded-xl bg-white/5" />
        <div className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10"
            />
          ))}
        </div>
        <div className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-2xl bg-white/5 ring-1 ring-white/10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
