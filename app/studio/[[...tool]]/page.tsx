import { NextStudio } from "next-sanity/studio";
import { isSanityConfigured } from "@/sanity/env";
import config from "../../../sanity.config";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ tool: [] }];
}

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.2em] text-deep-green">
          Sanity Studio
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Studio is ready. Add a project ID to open it.
        </h1>
        <p className="mt-4 leading-7 text-muted">
          The live preview currently runs on verified seed content, so every page works without Sanity.
          When Joey is ready to edit events himself, create a free Sanity project and set
          <code className="mx-1 rounded bg-white px-1.5 py-0.5 text-sm">NEXT_PUBLIC_SANITY_PROJECT_ID</code>
          in the host environment.
        </p>
        <ol className="mt-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-ink">
          <li>Create a project at sanity.io/manage and copy the Project ID.</li>
          <li>Set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET=production.</li>
          <li>Redeploy, then open /studio and sign in.</li>
          <li>Add the site origin to the project CORS settings with credentials allowed.</li>
        </ol>
        <p className="mt-6 text-sm text-muted">
          Full steps are in SANITY_SETUP.md in the repository.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
