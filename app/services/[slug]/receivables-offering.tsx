import Image from 'next/image';
import Link from 'next/link';
import type { ReceivablesOffering } from '@/lib/receivables-offerings';

export function ReceivablesOfferingPage({ service }: { service: ReceivablesOffering }) {
  return (
    <main data-service-guide="" id="main-content" className="ar-specialty">
      <header className="service-hero">
        <div className="service-layout-title">
          <Link href="/services#service-directory">All receivables services</Link>
          <h1>{service.editorial?.heading ?? service.title}</h1></div><div>
          <p className="lede">{service.deliverable}</p>
          <Link className="button primary" href="/contact-us">Discuss this workflow</Link>
        </div>
        <figure className="service-hero-image">
          <Image src={service.image} alt={service.alt} fill preload sizes="(max-width: 800px) 100vw, 42vw" />
        </figure>
      </header>
      <nav className="ar-detail-nav" aria-label="On this page">
        <a href="#scope">Scope</a><a href="#working-example">Example</a><a href="#owner">Owner handoff</a><a href="#questions">FAQ</a>
      </nav>
      <div className="detail-layout">
        <article className="service-detail">
          <section className="detail-section" id="scope">
            <h2>Work in the starting scope</h2>
            <ol className="workflow-list">{service.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
            {service.editorial?.sections.slice(0, 2).map((section) => (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ))}
          </section>
          <section className="detail-section service-outcome" id="working-example">
            <h2>How an exception reaches the right reviewer</h2>
            <p>{service.example}</p>
            {service.editorial?.sections.slice(2).map((section) => (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            ))}
          </section>
          <section className="detail-section ar-handoff" id="owner">
            <h2>What your team can review</h2>
            <p>{service.deliverable}</p>
            <h3>Decision owner</h3>
            <p>{service.owner}</p>
          </section>
          <ScopeExample id={service.editorial?.heading ?? service.title}/><section className="detail-section ar-faq" id="questions">
            <h2>Questions before onboarding</h2>
            <details><summary>What evidence should be visible at handoff?</summary><p>{service.deliverable}</p></details>
            <details><summary>Who approves exceptions and changes?</summary><p>{service.owner}</p></details>
            {service.editorial?.questions.map(({ question, answer }) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </section>
        </article>
      </div>
      <section className="closing service-trust-closing ar-specialty-close">
        <div className="closing-copy"><h2>Start with one receivables queue</h2><p>Bring a redacted example, describe the recurring exception and identify the reviewer who owns the next decision.</p><Link className="button primary" href="/contact-us">Plan the first handoff</Link></div>
      </section>
    </main>
  );
}
import ScopeExample from "../ScopeExample";
