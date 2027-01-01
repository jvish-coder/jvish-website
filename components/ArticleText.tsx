import Link from "next/link";
import { Fragment } from "react";

// Turns [label](/path/) inside article text into a link.
export function ArticleText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/);

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? (
      <Link key={index} href={link[2]} className="underline decoration-ink/40 underline-offset-4">
        {link[1]}
      </Link>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    );
  });
}
