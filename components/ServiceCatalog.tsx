import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "invoice-preparation": [
    "A delivery is ready to bill",
    "A signed delivery receipt arrives against an approved customer order.",
    "Match the quantity and order reference to a draft invoice and flag missing evidence.",
    "Billing approves the draft before issue."
  ],
  "cash-application-support": [
    "One deposit covers two invoices",
    "A remittance identifies two invoice numbers but the deposit differs by a fee.",
    "Prepare the proposed split and isolate the residual with its bank reference.",
    "Finance decides how to treat the difference."
  ],
  "aging-report-preparation": [
    "An overdue balance moved buckets",
    "A month-end extract includes credits posted after the reporting cutoff.",
    "Rebuild the aging view at the agreed date and separately list later credits.",
    "The controller confirms the cutoff and adjustments."
  ],
  "collections-coordination": [
    "A reminder crosses a payment",
    "A scheduled collection message coincides with a customer’s payment advice.",
    "Record the advice and pause the reminder pending receipt confirmation.",
    "The collections owner decides when to resume contact."
  ],
  "dispute-documentation": [
    "The customer disputes freight",
    "An invoice includes freight the buyer believes was prepaid.",
    "Gather the order terms, invoice line and delivery proof into a dispute record.",
    "The account owner authorizes any credit."
  ],
  "customer-account-maintenance": [
    "A customer changes billing contacts",
    "A new email asks to replace the customer’s invoice recipient.",
    "Compare the request with authorized records and prepare the proposed update.",
    "An authorized reviewer verifies the change."
  ]
};

export function ServiceExample({ slug, assignment = examples[slug] }: { slug: string; assignment?: Example }) {
  const [title, ...steps] = assignment;
  const labels = ["Source record", "Prepared handoff", "Finance decision"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={`/service-studio/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">View handoff <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const groups = ["Prepare the record", "Manage open balances", "Resolve exceptions"];
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog cycle" id="service-directory" aria-label="Service catalog">
      <header><h2>Follow the open balance</h2><p>Find the handoff between billing a customer, matching their payment and resolving what remains.</p></header>
      <div className="balance-cycle">{groups.map((group, i) => <section key={group}><h4>{group}</h4><div>{site.services.slice(i * 2, i * 2 + 2).map(entry)}</div></section>)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>Read the balance before assigning the follow-up</h2><p>Two overdue balances can call for entirely different work. Check the remittance and dispute history before preparing another reminder.</p></header>
      <div><h3>Payment received, balance open</h3><p>Start with cash application. Match the deposit to its remittance and list unresolved differences for finance review.</p></div>
      <div><h3>No payment, reason unclear</h3><p>Prepare the aging record and assign a follow-up owner. If the customer contests a charge, gather the evidence in a dispute record.</p></div>
    </section>
  );
}
