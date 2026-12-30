import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { getEventBySlug, getEvents, getServices, relatedEvents } from "@/lib/content";
import { servicesForEvent } from "@/lib/service-pages";
import { breadcrumbJsonLd, eventJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  return pageMetadata({
    title: `${event.client} — ${event.title}`,
    description: event.summary,
    path: `/work/${event.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();
  const events = await getEvents();
  const related = relatedEvents(events, event);
  const services = servicesForEvent(await getServices(), event);

  return (
    <article>
      <JsonLd data={eventJsonLd(event)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: event.title, path: `/work/${event.slug}` },
        ])}
      />
      <div className="relative h-[62vh] min-h-[360px] bg-ink">
        <SiteImage
          src={event.heroImage.src}
          alt={event.heroImage.alt}
          fill
          preload
          className="object-cover"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute -bottom-10 right-4 w-28 md:right-16 md:w-40">
          <PuzzlePiece color="#F79A86" rotate={16} edges={{ top: "tab", right: "blank", bottom: "tab", left: "blank" }} />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.18em] text-ink/50">
          {event.client}
        </p>
        <h1 className="mt-3 font-display text-5xl font-extrabold tracking-[-0.05em] md:text-6xl">{event.title}</h1>
        <dl className="mt-8 grid gap-6 border-y border-line py-6 md:grid-cols-4">
          {[
            ["Client", event.client],
            ["Date", event.dateLabel],
            ["Venue", event.venue],
            ["Category", event.categoryLabel],
          ].filter(([, value]) => value).map(([label, value]) => (
            <div key={label}>
              <dt className="font-editorial text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
              <dd className="mt-2 text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Scope</h2>
          <p className="mt-3 leading-7 text-muted">{event.summary}</p>
          <h2 className="mt-10 font-display text-3xl font-extrabold tracking-[-0.03em]">Challenge</h2>
          <p className="mt-3 leading-7 text-muted">{event.challenge}</p>
          <h2 className="mt-10 font-display text-3xl font-extrabold tracking-[-0.03em]">Execution</h2>
          <p className="mt-3 leading-7 text-muted">{event.execution}</p>
          {event.gallery.length > 1 ? (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {event.gallery.map((image) => (
                <div key={image.src} className="relative aspect-[4/3] overflow-hidden">
                  <SiteImage src={image.src} alt={image.alt} fill className="object-cover" sizes="50vw" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <aside className="h-fit border-t border-line pt-6">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Deliverables</h2>
          <ul className="mt-5 space-y-2">
            {event.deliverables.map((item) => (
              <li key={item} className="border-b border-line py-2 text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-editorial text-xs uppercase tracking-[0.16em] text-muted">Service</p>
          <ul className="mt-2 space-y-1">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm font-semibold text-ink underline decoration-warm-yellow decoration-2 underline-offset-4"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact/#enquiry"
            className="mt-8 inline-flex bg-ink px-4 py-2 font-editorial text-sm font-bold text-white"
          >
            Plan a Similar Activation
          </Link>
        </aside>
      </div>
      <section className="border-t border-line py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Related events</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`} className="group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SiteImage src={item.heroImage.src} alt={item.heroImage.alt} fill className="photo-zoom object-cover" sizes="33vw" />
                </div>
                <p className="mt-3 font-editorial text-xs font-bold uppercase tracking-wide text-ink/50">{item.client}</p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em]">{item.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
