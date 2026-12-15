import { OperatingNotes } from '../OperatingNotes';
import ScopeExample from '../ScopeExample';
import reviewGuidance from '../review-guidance.json';
import { receivablesOfferings, type ReceivablesOffering } from '@/lib/receivables-offerings';
import type { Service } from '@/lib/types';
import type { ReactNode } from 'react';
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

function ListSection({ title, items, children }: { title: string; items?: string[]; children?: ReactNode }) {
  return (
    <section className="detail-section">
      <h2>{title}</h2>
      {items && <ul className="check-list">{items.map(item => <li key={item}>{item}</li>)}</ul>}
      {children}
    </section>
  );
}

const guidance: Record<string, { title: string; source: string; check: string; handoff: string }> = reviewGuidance;

function specialtyService(slug: string, offering: ReceivablesOffering): Service {
  const scope = offering.editorial?.sections ?? [];
  return {
    slug,
    name: offering.editorial?.heading ?? offering.title,
    short: offering.deliverable,
    audience: 'Receivables teams with an assigned reviewer for this queue',
    problemHeading: scope[0]?.heading ?? 'Define the first assignment',
    problem: scope[0]?.paragraphs[0] ?? offering.example,
    outcomeHeading: 'What your team can review',
    outcome: offering.deliverable,
    scope: offering.workflow,
    inputs: [guidance[slug].source],
    workflowHeading: 'How the work moves to review',
    workflow: offering.workflow,
    outputs: [offering.deliverable],
    boundaries: [offering.owner],
    qualityHeading: 'Check the record before handoff',
    quality: [],
    scenarios: [{ title: 'How an exception reaches the right reviewer', detail: offering.example }],
    faq: [
      { q: 'What evidence should be visible at handoff?', a: offering.deliverable },
      { q: 'Who approves exceptions and changes?', a: offering.owner },
      ...(offering.editorial?.questions ?? []).map(({ question, answer }) => ({ q: question, a: answer })),
    ],
    related: Object.entries(receivablesOfferings)
      .filter(([relatedSlug, related]) => relatedSlug !== slug && related.category === offering.category)
      .slice(0, 3)
      .map(([relatedSlug]) => relatedSlug),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offering = receivablesOfferings[slug];
  const service = offering ? specialtyService(slug, offering) : serviceBySlug(slug);
  if (!service) notFound();
  const heroImage = offering ? { src: offering.image, alt: offering.alt } : serviceHeroImages[slug] ?? { src: site.heroImage, alt: site.heroAlt };
  const editorial = receivablesEditorial[slug];
  const sections = offering?.editorial?.sections ?? [];
  const review = guidance[slug];
  const related = service.related.flatMap(id => {
    const candidate = offering ? receivablesOfferings[id] : serviceBySlug(id);
    if (!candidate) return [];
    return [{ id, title: 'title' in candidate ? candidate.title : candidate.name,
      description: 'deliverable' in candidate ? candidate.deliverable : candidate.short }];
  });
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.short, provider: { '@type': 'Organization', name: site.name, url: `https://${site.domain}` }, areaServed: 'Worldwide' };
  return <main data-service-guide="" id="main-content" tabIndex={-1}>
    <header className="service-hero">
      <div className="service-layout-title"><p className="eyebrow">Managed receivables support</p><h1>{editorial?.title ?? service.name}</h1></div><div><p className="lede">{service.short}</p><p><strong>Designed for:</strong> {service.audience}</p><Link className="button primary" href="/contact-us">Discuss this workflow</Link></div>
      <div className="service-hero-image"><Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(max-width: 800px) 100vw, 42vw" /></div>
    </header>
    <nav className="ar-detail-nav" aria-label="On this page">
      <Link href="/services#service-directory">All services</Link><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#working-example">Worked example</a><a href="#review-handoff">Handoff</a><a href="#faq">FAQ</a>
    </nav>
    <ServiceExample slug={slug} assignment={offering ? [review.title, review.source, offering.example, offering.owner] : undefined} />
    <div className="detail-layout">
      <article className="service-detail">
        <section id="problem" className="detail-section"><p className="eyebrow">The operating problem</p><h2>{service.problemHeading}</h2><p>{service.problem}</p>{offering && sections[0]?.paragraphs.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>
        <section className="detail-section service-outcome"><p className="eyebrow">Practical outcome</p><h2>{service.outcomeHeading}</h2><p>{service.outcome}</p></section>
        <div id="scope" className="detail-pair">
          <ListSection title="Work in scope" items={offering && sections[1] ? undefined : service.scope}>
            {offering && sections[1] && <>
              <h3>{sections[1].heading}</h3>
              {sections[1].paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </>}
          </ListSection>
          <ListSection title="Inputs the role needs" items={service.inputs} />
        </div>
        <section id="workflow" className="detail-section"><p className="eyebrow">Controlled workflow</p><h2>{service.workflowHeading}</h2><ol className="workflow-list">{service.workflow.map(step => <li key={step}>{step}</li>)}</ol></section>
        <ListSection title="Outputs your team can inspect" items={service.outputs} />
        <section id="review-handoff" className="detail-section ar-handoff">
          {offering && <span id="owner" className="ar-legacy-anchor" />}
          <h2>{editorial?.handoff ?? 'Prepare the handoff for approval'}</h2>
          <p>{editorial?.evidence ?? service.outputs[0]}</p>
          {offering && <h3>Decision owner</h3>}
          <p>{editorial?.owner ?? service.boundaries[0]}</p>
        </section>
        <section id="decisions" className="detail-section boundary-panel"><p className="eyebrow">Boundaries and human decisions</p><h2>Accountability remains with authorized owners.</h2><ul>{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section id="quality" className="detail-section">
          <p className="eyebrow">Quality controls</p><h2>{service.qualityHeading}</h2>
          {service.quality.length > 0 && <ul className="check-list">{service.quality.map(item => <li key={item}>{item}</li>)}</ul>}
          <div className="ar-review-guidance" data-redo-review="">
            <h3>Review the source records</h3><p>{review.check}</p>
            <h3>Leave a clear next action</h3><p>{review.handoff}</p>
          </div>
        </section>
        <section id="scenarios" className="detail-section"><p className="eyebrow">Typical scenarios</p><h2>How the boundary works in practice.</h2><div className="scenario-grid">{service.scenarios.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
        {offering ? (
          <section id="working-example" className="detail-section" aria-labelledby="working-example-title">
            <h2 id="working-example-title">{review.title}</h2>
            {sections.slice(2).map(({ heading, paragraphs }) => (
              <div key={heading}><h3>{heading}</h3>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            ))}
            <ScopeExample id={service.name} />
          </section>
        ) : <OperatingNotes slug={slug} className="detail-section" />}
        <section id="faq" className="detail-section ar-faq">{offering && <span id="questions" className="ar-legacy-anchor" />}<p className="eyebrow">Frequently asked questions</p><h2>Before you design the role.</h2>{service.faq.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section>
        <section className="detail-section"><p className="eyebrow">Related services</p><h2>Connect adjacent receivables workflows.</h2><div className="related-links">{related.map(item => <Link href={`/services/${item.id}`} key={item.id}><strong>{item.title}</strong><span>{item.description}</span></Link>)}</div></section>
      </article>
    </div>
    <section className="closing service-trust-closing">
      <div className="closing-copy"><p className="eyebrow">Start with one controlled queue</p><h2>{offering ? 'Start with one receivables queue' : 'Build a role your finance team can review and trust.'}</h2><p>{offering ? 'Bring a redacted example, describe the recurring exception and identify the reviewer who owns the next decision.' : 'Bring the current workflow, owners, inputs, exceptions, and completion standard. We will help define the support boundary.'}</p><Link className="button primary" href="/contact-us">{offering ? 'Plan the first handoff' : 'Book a free consultation'}</Link></div>
      <div className="closing-image" data-motion-image><Image src="/images/specialist-support-workflow.jpg" alt="Finance support professional reviewing workflow documents beside a laptop" fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
    </section>
    {!offering && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
  </main>;
}
