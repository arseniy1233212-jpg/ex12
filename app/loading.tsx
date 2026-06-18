export default function Loading() {
  return (
    <main className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="skeleton h-10 w-64 rounded-lg" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="skeleton h-44 rounded-lg" />
        <div className="skeleton h-44 rounded-lg" />
        <div className="skeleton h-44 rounded-lg" />
      </div>
    </main>
  );
}
