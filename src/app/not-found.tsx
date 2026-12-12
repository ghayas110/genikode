import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70dvh] flex-col items-center justify-center px-5 py-20 text-center">
      <h1 className="mb-4 text-4xl font-semibold tracking-tight md:text-6xl">This page doesn&apos;t exist</h1>
      <p className="text-body max-w-md mb-8">
        It may have moved, or the link may be wrong. Try one of these instead.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="btn btn-primary"
        >
          Go to homepage
        </Link>
        <Link
          href="/work"
          className="btn btn-secondary"
        >
          See our work
        </Link>
      </div>
    </main>
  );
}
