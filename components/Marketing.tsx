
import { WorkSample } from '@/components/WorkSample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { blogPosts } from '@/lib/content';
import { ArrowIcon, CheckIcon, SparkIcon, DefineIcon, DelegateIcon, ImproveIcon } from './Icons';

const CTA = ({ id, children }: { id: string; children: React.ReactNode }) => <Link id={id} className="button primary" href="/contact-us">{children} <ArrowIcon /></Link>;

function ServiceCards() { return <div className="service-grid">{site.services.map((service) => <Link className="service-card reveal" href={`/services/${service.slug}`} key={service.slug}><h3>{service.name}</h3><p>{service.short}</p><span className="text-link">Explore the role <ArrowIcon /></span></Link>)}</div>; }
function Principles() { return <div className="principles">{site.principles.map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}</div>; }
function Latest() { return <div className="article-grid">{blogPosts.slice(0, 3).map((post) => <Link href={`/blog/${post.slug}`} className="article-card" key={post.slug}><span className="pill">{post.category}</span><h3>{post.title}</h3><p>{post.description}</p><span className="text-link">Read the guide <ArrowIcon /></span></Link>)}</div>; }

export function HomePage() {
  const design = site.design;
  return <main data-work-design="accountsreceivablespecialist" className={`home design-${design}`}>
    <section className="art-hero">
      <div className="art-copy"><p className="eyebrow">{site.eyebrow}</p><h1>{site.hero} <em>{site.heroAccent}</em></h1><p className="hero-body">{site.heroBody}</p><div className="hero-actions"><CTA id="cta-home-hero-bookcall">Book a free consultation</CTA><Link className="quiet-link" href="/services">See specialist roles</Link></div><Principles /></div>
      <figure className="art-photo">
        <Image src="/brand-studio/cover.webp" alt="Translucent green glass columns arranged as a balance chart" width={1344} height={768} priority sizes="(max-width: 760px) 100vw, 100vw" />
        <figcaption><SparkIcon /><span>{site.manifesto}</span></figcaption>
      </figure>
    </section>
    <WorkSample />
    {design === 'signal' && <section className="signal-strip" aria-label="Inside sales workflow"><span>Prospecting support</span><span>CRM hygiene</span><span>Follow through</span><span>Pipeline visibility</span></section>}
    {design === 'conversation' && <section className="conversation-band"><div className="bubble one">Clear replies</div><div className="bubble two">Useful context</div><div className="bubble three">Thoughtful escalation</div></section>}
    <section className="section intro support-intro">
      <div className="support-intro-visual" data-motion-image>
        <Image src="/images/specialist-support-workflow.jpg" alt="Finance team reviewing reports and workflow notes around a laptop" fill sizes="(max-width: 900px) 90vw, 46vw" />
        <div className="control-ledger" aria-label="Receivables control ledger">
          <strong>Control ledger</strong>
          <span><b>Input</b> Approved source records</span>
          <span><b>Owner</b> Named finance reviewer</span>
          <span><b>Exception</b> Missing or conflicting evidence</span>
          <span><b>Close</b> Accepted disposition recorded</span>
        </div>
      </div>
      <div className="support-intro-copy">
        <p className="eyebrow">Specialist support, shaped around your work</p>
        <h2>Build capacity without lowering the bar.</h2>
        <p>{site.manifesto} Your assistant works from documented priorities, clear decision rights, and a practical review rhythm.</p>
        <p data-motion-copy>The role is strongest when the source, owner, exception path, and close condition are visible in one place. That keeps routine preparation moving while financial judgment stays with the people authorized to make it.</p>
        <Link className="text-link" href="/services">See how the service system works <ArrowIcon /></Link>
      </div>
    </section>
    <section className="section services"><div className="section-heading"><p className="eyebrow">Roles that fit the work</p><h2>Choose the support your team can actually use.</h2></div><ServiceCards /></section>
    <section className="section method" aria-labelledby="home-method-title">
      <div className="method-visual" data-motion-image>
        <Image src="/images/services-workflow-review.jpg" alt="Two finance professionals reviewing receivables reports together at a laptop" fill sizes="(max-width: 900px) 100vw, 48vw" />
      </div>
      <div>
        <p className="eyebrow">A useful working model</p><h2 id="home-method-title">Define. Delegate. Improve.</h2>
        <p>Start with the recurring work that already has an owner, a standard, and a clear escalation path. Then create a small review loop that makes the handoff stronger over time.</p>
        <ul className="method-steps">
          <li><span className="method-step-icon"><DefineIcon /></span><span><strong>Define the boundary.</strong> Separate preparation and coordination from licensed or executive judgment.</span></li>
          <li><span className="method-step-icon"><DelegateIcon /></span><span><strong>Document the handoff.</strong> Set inputs, output format, review points, and exception rules.</span></li>
          <li><span className="method-step-icon"><ImproveIcon /></span><span><strong>Improve with evidence.</strong> Review a focused sample and update the process when patterns emerge.</span></li>
        </ul>
        <CTA id="cta-home-method-consultation">Plan a free consultation</CTA>
      </div>
    </section>
    <section className="section journal"><div className="section-heading"><p className="eyebrow">Field notes</p><h2>Practical guidance for better delegation.</h2></div><Latest /></section>
    <section className="closing role-planning-closing">
      <div className="closing-copy"><p className="eyebrow">Make room for the work only you can do</p><h2>Let us map your first specialist support role.</h2><p>A focused conversation can turn scattered tasks into a clear, reviewable role brief.</p><CTA id="cta-home-closing-schedulecall">Schedule a free call</CTA></div>
      <div className="closing-image" data-motion-image><Image src="/images/blog-receivables-analysis.jpg" alt="A finance professional reviewing a receivables report with a pen" fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
    </section>
  </main>;
}
