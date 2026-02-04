import Link from "next/link";
import { chapters } from "../data/chapters";

export default function TimelinePage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Timeline</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="rounded-xl border p-4">
            <div className="text-sm text-gray-500">{chapter.years}</div>
            <h2 className="mt-1 text-lg font-semibold">{chapter.title}</h2>
            <p className="mt-2 text-gray-600">{chapter.summary}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link href="/" className="underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
