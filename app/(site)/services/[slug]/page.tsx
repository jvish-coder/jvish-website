import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { GutterPiece } from "@/components/GutterPiece";
import { SiteImage } from "@/components/SiteImage";
import { getEvents, getServices } from "@/lib/content";
import { sevenSteps } from "@/lib/seed-data";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { eventsForService } from "@/lib/service-pages";
import { COMPANY } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = (await getServices()).find((item) => item.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = (await getServices()).find((item) => item.slug === slug);
  if (!service) notFound();
  const related = eventsForService(await getEvents(), service);

  return (
    <article>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <section className="relative overflow-x-clip band-peach puzzle-texture">
        <GutterPiece side="right" color="#19B8A6" rotate={16} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
            <Link href="/services">Services</Link> · Kuala Lumpur · Malaysia-wide
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.05em] md:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-ink">{service.tagline}</p>
          <p className="mt-3 max-w-2xl leading-7 text-ink">{service.description}</p>
        </div>
      </section>
      <div className="band-paper puzzle-texture">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <section>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">What is included</h2>
          <ul className="mt-5 space-y-2">
            {service.deliverables.map((item) => (
              <li key={item} className="border-b border-line py-2 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">How it runs</h2>
          <p className="mt-3 leading-7 text-ink">
            Jvish fabricates booths, stages, signage, and branded structures in its own workshop, then runs the event on-site from setup through wrap-up. Both founders stay accountable at every step.
          </p>
          <ol className="mt-5">
            {sevenSteps.map((step) => (
              <li key={step.step} className="grid grid-cols-[3rem_1fr] border-b border-line py-3">
                <span className="font-editorial text-xs font-bold tracking-[0.18em] text-ink">{step.step}</span>
                <span className="text-sm leading-6 text-ink">
                  <strong className="block font-editorial text-ink">{step.title}</strong>
                  {step.detail}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
      </div>
      {related.length ? (
        <section className="band-yellow puzzle-texture py-16">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">Related projects</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((event) => (
                <Link key={event.slug} href={`/work/${event.slug}`} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SiteImage src={event.heroImage.src} alt={event.heroImage.alt} fill className="photo-zoom object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <p className="sticker mt-3" style={{ transform: "rotate(-2deg)" }}>{event.client}</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em]">{event.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink">{event.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="band-coral puzzle-texture py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em]">How to enquire</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink">
            Use the enquiry form on this site, email {COMPANY.email}, or WhatsApp us. Share the format, scale, venue, and timing. Jvish replies within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact/#enquiry" className="btn btn-yellow">
              Tell us about your event
            </Link>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-white"
            >
              WhatsApp {COMPANY.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
