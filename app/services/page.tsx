import { receivablesCategories, receivablesOfferings } from '@/lib/receivables-offerings';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import './receivables-editorial.css';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Specialist support for billing preparation, collections coordination, cash application preparation, reconciliations, reporting, and receivables operations.',
  alternates: { canonical: '/services' },
  openGraph: { title: `Services | ${site.name}`, description: 'A practical directory of accounts receivable support roles and their operating boundaries.', images: ['/images/services-workflow-review.jpg'] },
};

const serviceGroups = [
  { id: 'record-preparation', title: 'Prepare the record', summary: 'Turn approved source material into review-ready billing and payment records.', slugs: ['invoice-preparation', 'cash-application-support'] },
  { id: 'receivable-follow-up', title: 'Prioritize follow-up', summary: 'Connect balances to owners, next actions, communication, and bounded escalation.', slugs: ['aging-report-preparation', 'collections-coordination'] },
  { id: 'disputes-and-records', title: 'Resolve disputes and protect records', summary: 'Keep customer questions and approved account changes reconstructable for the next reviewer.', slugs: ['dispute-documentation', 'customer-account-maintenance'] },
];

const faqs = [
  ['Can one specialist cover more than one service lane?', 'Yes, when the lanes share systems, source records, and an accountable reviewer. Start with one bounded queue, verify the handoff, then add adjacent work only when the permissions and stop rules remain clear.'],
  ['Which service should we start with?', 'Choose the recurring queue with a named internal owner, stable inputs, a visible backlog, and a clear definition of complete. Avoid starting with work that depends on unwritten judgment or broad financial authority.'],
  ['What decisions remain with our finance team?', 'Your authorized team retains accounting treatment, credit decisions, write offs, refunds, payment movement, bank changes, legal or tax advice, policy, and final approval.'],
  ['How is quality reviewed?', 'Define required fields and evidence, sample routine and exception work, preserve corrections, and review patterns with the process owner before increasing volume or access.'],
];

export default function ServicesPage() {
  return <main data-work-design="accountsreceivablespecialist" className="services-overview">
    <header className="art-hero">
      <div className="art-copy">
        <p className="eyebrow">Accounts receivable support system</p>
        <h1>Move receivables <span className="inline-hero-image" aria-hidden="true"><Image src="/images/blog-receivables-analysis.jpg" alt="" fill sizes="120px" /></span> forward. Keep authority clear.</h1>
        <p className="lede">Focused service lanes help finance teams prepare records, expose exceptions, coordinate approved follow up, and keep evidence ready for the person who owns the decision.</p>
        <div className="hero-actions"><Link className="button primary" href="/contact-us">Scope a support lane</Link><a className="quiet-link" href="#service-directory">Compare the service directory</a></div>
        <div className="service-system" aria-label="How the service system works">
          <span><b>Input</b> Approved sources</span><span><b>Work</b> Prepare and coordinate</span><span><b>Stop</b> Route exceptions</span><span><b>Decision</b> Finance owner approves</span>
        </div>
      </div>
      <figure className="art-photo">
        <Image src="/brand-studio/services.webp" alt="Jade dividers and account records in daylight" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 100vw" />
      </figure>
    </header>
    <section className="ar-ledger" id="service-directory" aria-labelledby="ar-directory-title">
      <header><h2 id="ar-directory-title">Receivables support by workflow</h2>
        <nav aria-label="Service categories">{serviceGroups.map((group) => <a href={`#${group.id}`} key={group.id}>{group.title}</a>)}</nav>
      </header>
      {serviceGroups.map((group) => <section id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
        <header><h3 id={`${group.id}-title`}>{group.title}</h3><p>{group.summary}</p></header>
        <ul>{site.services.filter(({ slug }) => group.slugs.includes(slug)).map((service) => <li key={service.slug}>
          <Link href={`/services/${service.slug}`} className="ar-ledger-entry">
            <span><strong>{service.name}</strong><span>{service.short}</span></span>
            <span className="ar-ledger-photo"><Image src={`/service-studio/${service.slug}-hero.webp`} alt="" fill sizes="(max-width: 600px) 100px, 200px" /></span>
          </Link>
        </li>)}</ul>
      </section>)}
    </section>

    <section className="ar-ledger" id="specialty-directory" aria-labelledby="ar-specialty-title">
      <header><h2 id="ar-specialty-title">Specialist receivables support</h2>
        <nav aria-label="Receivables categories">
          {receivablesCategories.map(({ id, label }) => <a key={id} href={`#ar-${id}`}>{label}</a>)}
        </nav>
      </header>
      {receivablesCategories.map(({ id, label }) => <section key={id} id={`ar-${id}`} aria-labelledby={`ar-${id}-title`}>
        <header><h3 id={`ar-${id}-title`}>{label}</h3></header>
        <ul>{Object.entries(receivablesOfferings).filter(([, offering]) => offering.category === id).map(([slug, offering]) => (
          <li key={slug}><Link className="ar-ledger-entry" href={`/services/${slug}`}>
            <span><strong>{offering.title}</strong><span>{offering.deliverable}</span></span>
            <span className="ar-ledger-photo"><Image src={offering.image} alt="" fill sizes="(max-width: 600px) 100px, 200px" /></span>
          </Link></li>
        ))}</ul>
      </section>)}
    </section>

    <section className="operating-guidance">
      <div><p className="eyebrow">A customer payment example</p><h2>The customer paid. Why is the invoice still open?</h2><p>A customer sends one deposit for two invoices. The remittance names both, but the deposit falls short by a bank fee.</p></div>
      <ol>
        <li><div><strong>Match the references.</strong><p>The cash application specialist compares the bank record, remittance and open invoices, then prepares a proposed split.</p></div></li>
        <li><div><strong>Hold the reminder.</strong><p>The collections coordinator records the payment advice so the customer does not receive an unnecessary overdue notice.</p></div></li>
        <li><div><strong>Send the difference to finance.</strong><p>The reviewer gets both invoice numbers, the proposed allocation and the fee amount. Finance decides how to treat the difference before anything is posted.</p></div></li>
      </ol>
    </section>

    <section className="services-faq ar-faq" aria-labelledby="services-faq-title">
      <div><p className="eyebrow">Useful questions</p><h2 id="services-faq-title">Choosing receivables support</h2></div>
      <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>

    <section className="closing services-closing"><p className="eyebrow">Bring one real bottleneck</p><h2>Map the work, the boundary, and the next review.</h2><p>A consultation can turn a recurring receivables queue into a focused role brief without blurring the decisions that belong inside your finance team.</p><Link id="cta-services-bottom-bookcall" className="button primary" href="/contact-us">Book a free consultation</Link></section>
  </main>;
}
