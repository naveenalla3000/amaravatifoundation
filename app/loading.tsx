export default function Loading() {
  return (
    <section className="mx-auto w-full max-w-7xl animate-pulse space-y-6 px-6 py-16 lg:px-10">
      <div className="h-8 w-48 rounded-full bg-slate-200" />
      <div className="h-12 w-3/4 rounded-xl bg-slate-200" />
      <div className="h-5 w-2/3 rounded-xl bg-slate-200" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-40 rounded-2xl bg-slate-200" />
        <div className="h-40 rounded-2xl bg-slate-200" />
        <div className="h-40 rounded-2xl bg-slate-200" />
      </div>
    </section>
  );
}
