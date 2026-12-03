import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "invoice-preparation": "Prepare a customer invoice",
  "cash-application-support": "Match a receipt to an invoice",
  "aging-report-preparation": "Group overdue balances",
  "collections-coordination": "Coordinate approved reminders",
  "dispute-documentation": "Document a disputed charge",
  "customer-account-maintenance": "Keep customer records current"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Find support for a specific receivables task.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Receivables ledger · Example</small><h2>Read the aging queue</h2><p>A finance reviewer can see which open balances need a reminder and which need investigation.</p></div>
      <div className="aging"><small>Illustrative open balance</small><dl><div><dt>Current</dt><dd><i style={{width:"84%"}} /><span>$8,400</span></dd></div><div><dt>1–30 days</dt><dd><i style={{width:"36%"}} /><span>$3,600</span></dd></div><div><dt>31–60 days</dt><dd><i style={{width:"18%"}} /><span>$1,800</span></dd></div></dl></div>
    </section>
  );
}
