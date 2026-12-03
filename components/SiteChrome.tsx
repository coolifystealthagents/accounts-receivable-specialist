import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { nav } from '@/lib/content';

function ParentBrand({ inverse = false }: { inverse?: boolean }) {
  return <a className={`parent-brand${inverse ? ' inverse' : ''}`} href="https://stealthagents.com/" rel="noopener noreferrer">
    <span>Powered by StealthAgents</span>
    <Image src="/brand/stealth-agents-logo-black.png" alt="Stealth Agents" width={112} height={30} />
  </a>;
}

export function Header() {
  return <header data-site-header="sticky" className="site-header">
    <Link className="brand" href="/" aria-label={`${site.name} home`}><Image src="/logo.svg" alt="" width={38} height={38} /><span>{site.name}</span></Link>
    <nav aria-label="Primary navigation">{nav.map(item => <Link className={item.href === '/contact-us' ? 'nav-cta' : undefined} key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <ParentBrand />
  </header>;
}

export function Footer() {
  const exploreLinks = [
    ...nav.filter((item) => item.href !== '/services'),
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Blog' },
    { href: '/research', label: 'Research' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' }
  ];

  return <footer data-site-footer="true" className="site-footer">
    <div className="site-footer__inner">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="site-footer__identity" href="/" aria-label={`${site.name} home`}>
            <Image src="/logo.svg" alt="" width={44} height={44} />
            <span>{site.name}</span>
          </Link>
          <p className="site-footer__description">Accounts receivable support for finance teams, from invoice preparation and cash application through collections, disputes, and customer account maintenance.</p>
        </div>

        <nav className="site-footer__group" aria-label="Services">
          <h2>Services</h2>
          <ul>{site.services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.name}</Link></li>)}</ul>
        </nav>

        <nav className="site-footer__group" aria-label="Explore">
          <h2>Explore</h2>
          <ul>{exploreLinks.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </nav>
      </div>

      <section className="site-footer__partner" aria-label="Stealth Agents relationship">
        <div className="site-footer__partner-logo">
          <Image src="/stealthagents-parent-logo.png" alt="Stealth Agents" width={158} height={53} />
        </div>
        <p className="site-footer__relationship">StealthAgents recruits and supports the remote professionals behind our services, from matching and onboarding to ongoing team support.</p>
        <a className="site-footer__powered-link" href="https://stealthagents.com/" rel="noopener noreferrer">Powered by StealthAgents</a>
      </section>

      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </div>
  </footer>;
}
