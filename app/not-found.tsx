import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-5xl font-extrabold tracking-[-0.04em]">Page not found</h1>
      <Link href="/" className="mt-6 inline-flex bg-ink px-4 py-2 font-editorial text-sm font-bold text-white">
        Back to Jvish
      </Link>
    </section>
  );
}
