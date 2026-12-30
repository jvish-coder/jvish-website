import Link from "next/link";

export default function NotFound() {
  return (
    <section className="puzzle-texture mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="font-display text-5xl font-extrabold tracking-[-0.04em]">Page not found</h1>
      <Link href="/" className="btn btn-flame mt-6">
        Back to Jvish
      </Link>
    </section>
  );
}
