export default function Loading() {
  return (
    <div className="min-h-[65vh] bg-[#F8FAFC] animate-pulse">
      {/* Banner Skeleton */}
      <div className="bg-[#0B192C] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="h-5 w-44 rounded-full bg-white/10" />
          <div className="h-10 sm:h-12 w-3/4 max-w-2xl rounded-xl bg-white/15" />
          <div className="h-5 w-2/3 max-w-xl rounded-lg bg-white/10" />
          <div className="flex gap-3 pt-2">
            <div className="h-12 w-40 rounded-xl bg-[#0EA5E9]/40" />
            <div className="h-12 w-40 rounded-xl bg-white/10" />
          </div>
        </div>
      </div>

      {/* Cards Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
          >
            <div className="aspect-[4/3] bg-slate-200/70" />
            <div className="p-6 space-y-3">
              <div className="h-4 w-24 rounded bg-slate-200" />
              <div className="h-6 w-3/4 rounded bg-slate-200" />
              <div className="h-4 w-full rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
