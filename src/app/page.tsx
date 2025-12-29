import NewsList from "@/components/NewsList";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <NewsList initialLimit={30} />
    </main>
  );
}
