export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className="h-10 w-28 rounded-xl bg-gray-200" />
        <div className="h-10 w-44 rounded-xl bg-gray-200" />
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 h-4 w-40 rounded bg-gray-200" />
        <div className="mb-3 h-7 w-full rounded bg-gray-200" />
        <div className="mt-6 space-y-2">
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-11/12 rounded bg-gray-200" />
          <div className="h-4 w-10/12 rounded bg-gray-200" />
        </div>
      </div>
    </main>
  );
}
