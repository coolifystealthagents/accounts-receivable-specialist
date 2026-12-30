const photos = [
  {"src": "/section-images/D-OFFICE-002.webp", "alt": "Assistant handling a call"},
  {"src": "/section-images/D-I01-002.webp", "alt": "Bookkeeper reviewing a binder of receipts"},
  {"src": "/section-images/D-OFFICE-004.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-OFFICE-006.webp", "alt": "Assistant at a computer"},
  {"src": "/section-images/D-OFFICE-001.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-OFFICE-007.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-OFFICE-003.webp", "alt": "Assistant reviewing paperwork"},
  {"src": "/section-images/D-OFFICE-005.webp", "alt": "Assistant at a computer"},
  {"src": "/section-images/D-I01-001.webp", "alt": "Accountant checking a printed ledger with a calculator"},
];

const sections: Record<string, number[]> = {
  "a-r-process-automation-by-accountants": [0, 1],
  "aging-report-preparation": [2, 1],
  "ar-invoice-batching-and-scheduling": [3, 1],
  "ar-reconciliations-support": [2, 1],
  "cash-application-support": [4, 1],
  "chargeback-management": [3, 1],
  "collections-coordination": [5, 1],
  "commercial-debt-collection": [6, 1],
  "contingency-debt-collection": [7, 1],
  "credit-bureau-reporting": [2, 1],
  "credit-management-outsourcing": [6, 1],
  "customer-account-discrepancy-resolution": [0, 1],
  "customer-account-maintenance": [1, 2],
  "customer-refund-processing-service": [7, 1],
  "dispute-documentation": [8, 1],
  "international-collections-agency": [8, 1],
  "invoice-preparation": [7, 1],
  "invoice-printing-and-mailing-outsourcing": [4, 1],
  "journal-entry-processing": [1, 2],
  "legal-action-collections": [0, 1],
  "monthly-ar-reporting-service": [1, 2],
  "outsourced-ar-clerk-staffing-agency": [6, 1],
  "outsourced-ar-system-data-entry-services": [0, 1],
  "outsourced-collections-call-support-services": [6, 1],
  "outsourced-debt-collection-agency-liaison-services": [4, 1],
  "outsourced-remittance-advice-processing-services": [3, 1],
  "outsourced-sales-tax-exemption-certificate-tracking": [7, 1],
  "outsourced-short-pay-and-deduction-management-services": [2, 1],
  "outsourced-unapplied-cash-cleanup-services": [8, 1],
  "payment-plan-administration-service": [3, 1],
  "payment-reconciliation": [1, 2],
  "reconciliation-reporting-and-compliance": [4, 1],
  "revenue-leakage-recovery": [8, 1],
};

export function sectionPhoto(slug: string, slot: number) {
  const route = slug.split("/").filter(Boolean).pop() || "";
  const index = sections[route]?.[slot] ?? (slot % photos.length);
  return photos[index] ?? photos[0];
}
