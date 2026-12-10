export const receivablesEditorial: Record<string, { title: string; handoff: string; evidence: string; owner: string }> = {
  'cash-application-support': {
    title: 'Cash application and payment posting support',
    handoff: 'Give the posting reviewer a payment-level match record',
    evidence: 'Enter the bank date, amount, payer and remittance reference. When a deposit settles several invoices, record the proposed allocation against each invoice and keep any remainder in a separate unapplied line. Put a short pay, bank fee or missing remittance in the exception queue instead of netting it silently.',
    owner: 'The authorized posting reviewer confirms the allocation and decides how to treat any remainder. Reviewers can reconstruct each proposal from the original deposit, remittance and ledger references.'
  },
  'aging-report-preparation': {
    title: 'Accounts receivable aging and reporting',
    handoff: 'Deliver an aging snapshot that ties back to the ledger',
    evidence: 'Use one as-of date and the controller’s bucket definitions. Show open invoices, credits and unapplied cash distinctly. Compare the population with the relevant ledger export and label unposted items, disputed balances and missing customer owners.',
    owner: 'The controller reviews reconciliation breaks and approves changes to the aging definitions. Collections gets a separate follow-up view with invoice due date, owner and the next action.'
  },
  'collections-coordination': {
    title: 'Outsourced collections coordination',
    handoff: 'Make each customer follow-up traceable',
    evidence: 'Build the queue from the approved aging list, removing cases already on hold or awaiting a dispute response. Use the approved message for each stage and record the contact channel, invoice reference, response and follow-up date. Escalate a missed promise or disputed balance with the relevant history attached.',
    owner: 'The collections owner decides how to handle broken promises and escalations. Credit holds, settlements, write-offs and changes in terms remain with the authorized finance owner.'
  },
  'dispute-documentation': {
    title: 'Receivables dispute documentation',
    handoff: 'Hand the resolver a case file with a clear decision',
    evidence: 'Log the invoice and line under dispute, the customer’s explanation, the amount challenged and the response deadline. Attach the relevant order, proof of delivery or agreed pricing. Identify any missing item and the department that can supply it.',
    owner: 'Route delivery evidence to operations and pricing questions to the commercial owner. Finance alone approves credits or adjustments. Carry the decision reference into the case history before closing it.'
  },
  'invoice-preparation': {
    title: 'Invoice preparation and billing support',
    handoff: 'Give billing a draft and the proof behind it',
    evidence: 'Gather the approved order or contract, delivery confirmation, billing entity and purchase order requirement. Compare quantities and dates against the last billed milestone, attach the supporting records and flag missing approvals or possible repeat billing.',
    owner: 'The billing reviewer checks the supporting records, resolves any amount or tax treatment questions and releases the authorized invoice. Retain the handoff note with the issued invoice or exception record.'
  }
};
