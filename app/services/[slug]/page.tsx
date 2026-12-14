import { OperatingNotes } from "../OperatingNotes";
import { ReceivablesOfferingPage } from './receivables-offering';
import { receivablesOfferings } from '@/lib/receivables-offerings';
import { ServiceExample } from '@/components/ServiceCatalog';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';
import { receivablesEditorial } from '@/lib/receivables-service-editorial';
import '../receivables-editorial.css';

const serviceHeroImages: Record<string, { src: string; alt: string }> = {
  'invoice-preparation': { src: '/service-studio/invoice-preparation-hero.webp', alt: 'Billing clerk checking order and delivery records' },
  'cash-application-support': { src: '/service-studio/cash-application-support-hero.webp', alt: 'Analyst comparing a deposit with customer remittance' },
  'aging-report-preparation': { src: '/service-studio/aging-report-preparation-hero.webp', alt: 'Finance colleagues reviewing aging balances' },
  'collections-coordination': { src: '/service-studio/collections-coordination-hero.webp', alt: 'Collections coordinator documenting a call' },
  'dispute-documentation': { src: '/service-studio/dispute-documentation-hero.webp', alt: 'Specialist reviewing freight dispute evidence' },
  'customer-account-maintenance': { src: '/service-studio/customer-account-maintenance-hero.webp', alt: 'Administrator verifying customer billing records' },
};

export function generateStaticParams() { return [...site.services.map(({ slug }) => slug), ...Object.keys(receivablesOfferings)].map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offering = receivablesOfferings[slug];
  if (offering) return {
    title: offering.title,
    description: offering.deliverable,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { images: [{ url: offering.image, alt: offering.alt }] },
  };
  const service = serviceBySlug(slug);
  const image = serviceHeroImages[slug] ?? { src: site.heroImage, alt: site.heroAlt };
  const title = receivablesEditorial[slug]?.title ?? service?.name;
  return service ? { title, description: service.short, alternates: { canonical: `/services/${slug}` }, openGraph: { title, description: service.short, images: [{ url: image.src, alt: image.alt }] } } : {};
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return <section className="detail-section"><h2>{title}</h2><ul className="check-list">{items.map(item => <li key={item}>{item}</li>)}</ul></section>;
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offering = receivablesOfferings[slug];
  if (offering) return <ReceivablesOfferingPage service={offering} />;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  const heroImage = serviceHeroImages[slug] ?? { src: site.heroImage, alt: site.heroAlt };
  const editorial = receivablesEditorial[slug];
  const related = service.related.map(serviceBySlug).filter(Boolean);
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.short, provider: { '@type': 'Organization', name: site.name, url: `https://${site.domain}` }, areaServed: 'Worldwide' };
  return <main data-service-guide="" id="main-content" tabIndex={-1}>
    <header className="service-hero">
      <div className="service-layout-title"><p className="eyebrow">Managed receivables support</p><h1>{editorial?.title ?? service.name}</h1></div><div><p className="lede">{service.short}</p><p><strong>Designed for:</strong> {service.audience}</p><Link className="button primary" href="/contact-us">Discuss this workflow</Link></div>
      <div className="service-hero-image"><Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(max-width: 800px) 100vw, 42vw" /></div>
    </header>
    <nav className="ar-detail-nav" aria-label="On this page">
      <Link href="/services#service-directory">All services</Link><a href="#scope">Scope</a><a href="#workflow">Workflow</a>{editorial && <a href="#review-handoff">Handoff</a>}<a href="#faq">FAQ</a>
    </nav>
      <ServiceExample slug={slug} />
    <div className="detail-layout">
      <article className="service-detail">
        <section id="problem" className="detail-section"><p className="eyebrow">The operating problem</p><h2>{service.problemHeading}</h2><p>{service.problem}</p></section>
        <section className="detail-section service-outcome"><p className="eyebrow">Practical outcome</p><h2>{service.outcomeHeading}</h2><p>{service.outcome}</p></section>
        <div id="scope" className="detail-pair"><ListSection title="Work in scope" items={service.scope} /><ListSection title="Inputs the role needs" items={service.inputs} /></div>
        <section id="workflow" className="detail-section"><p className="eyebrow">Controlled workflow</p><h2>{service.workflowHeading}</h2><ol className="workflow-list">{service.workflow.map(step => <li key={step}>{step}</li>)}</ol></section>
        <ListSection title="Outputs your team can inspect" items={service.outputs} />
        {editorial && <section id="review-handoff" className="detail-section ar-handoff">
          <h2>{editorial.handoff}</h2><p>{editorial.evidence}</p><p>{editorial.owner}</p>
        </section>}
        <section id="decisions" className="detail-section boundary-panel"><p className="eyebrow">Boundaries and human decisions</p><h2>Accountability remains with authorized owners.</h2><ul>{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section id="quality" className="detail-section"><p className="eyebrow">Quality controls</p><h2>{service.qualityHeading}</h2><ul className="check-list">{service.quality.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section id="scenarios" className="detail-section"><p className="eyebrow">Typical scenarios</p><h2>How the boundary works in practice.</h2><div className="scenario-grid">{service.scenarios.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
        <OperatingNotes slug={slug} className="detail-section" />
        <section id="faq" className={editorial ? "detail-section ar-faq" : "detail-section"}><p className="eyebrow">Frequently asked questions</p><h2>Before you design the role.</h2>{service.faq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>
        <section className="detail-section"><p className="eyebrow">Related services</p><h2>Connect adjacent receivables workflows.</h2><div className="related-links">{related.map(item => item && <Link href={`/services/${item.slug}`} key={item.slug}><strong>{item.name}</strong><span>{item.short}</span></Link>)}</div></section>
      </article>
    </div>
    <section className="closing service-trust-closing">
      <div className="closing-copy"><p className="eyebrow">Start with one controlled queue</p><h2>Build a role your finance team can review and trust.</h2><p>Bring the current workflow, owners, inputs, exceptions, and completion standard. We will help define the support boundary.</p><Link className="button primary" href="/contact-us">Book a free consultation</Link></div>
      <div className="closing-image" data-motion-image><Image src="/images/specialist-support-workflow.jpg" alt="Finance support professional reviewing workflow documents beside a laptop" fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </main>;
}
