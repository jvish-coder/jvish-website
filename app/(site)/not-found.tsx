import Link from "next/link";

export default function NotFound() {
  return (
    <section className="puzzle-texture mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="sticker">404</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.04em]">This piece is not on the board.</h1>
      <p className="mt-3 text-muted">Return home or open the work archive.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-flame">
          Home
        </Link>
        <Link href="/work" className="btn btn-yellow">
          Work
        </Link>
      </div>
    </section>
  );
}
