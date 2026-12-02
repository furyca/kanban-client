const SkeletonProjectCard = () => (
  <>
    {[0, 1, 2].map((i) => (
      <div key={i} className="h-40 animate-pulse rounded-xl border border-border/60 bg-card/60 p-5">
        <div className="h-4 w-1/2 rounded bg-white/10" />
        <div className="mt-3 h-3 w-5/6 rounded bg-white/10" />
        <div className="mt-2 h-3 w-2/3 rounded bg-white/10" />
      </div>
    ))}
  </>
);

export default SkeletonProjectCard;
