const SkeletonTask = () => (
  <div className="animate-pulse space-y-2">
    {[0, 1].map((i) => (
      <div key={i} className="rounded-lg border border-border/60 bg-card/60 p-3">
        <div className="h-3 w-3/4 rounded bg-white/10" />
        <div className="mt-4 flex justify-between">
          <div className="h-2.5 w-10 rounded bg-white/10" />
          <div className="h-2.5 w-16 rounded bg-white/10" />
        </div>
      </div>
    ))}
  </div>
);

export default SkeletonTask;
