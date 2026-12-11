import serviceData from './receivables-offerings.json';

export type ReceivablesOffering = {
  category: string;
  title: string;
  workflow: string[];
  example: string;
  deliverable: string;
  owner: string;
  image: string;
  alt: string;
  editorial?: {
    heading?: string;
    sections: { heading: string; paragraphs: string[] }[];
    questions: { question: string; answer: string }[];
  };
};

export const receivablesOfferings: Record<string, ReceivablesOffering> = serviceData;

export const receivablesCategories = [
  { id: 'posting', label: 'Invoices, cash application and refunds' },
  { id: 'deductions', label: 'Deductions, disputes and leakage' },
  { id: 'collections', label: 'Collections and account follow-up' },
  { id: 'close', label: 'Reconciliation and reporting' },
  { id: 'controls', label: 'Process controls and administration' },
];
