import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">My Life Story</h1>
      <p className="mt-2 text-gray-600">
        A chapter-based timeline from childhood to university.
      </p>
      <div className="mt-6">
        <Link
          href="/timeline"
          className="inline-block rounded-xl bg-black px-4 py-2 text-white"
        >
          View Timeline -
        </Link>
      </div>
    </main>
  );
}
