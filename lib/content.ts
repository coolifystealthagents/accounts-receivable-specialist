import editorial from './archive-editorial.json';
import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { december18BlogPosts } from './december18-blog';
import { december30BlogPosts } from './december30-blog';
import { december29BlogPosts } from './december29-blog';
import { november11BlogPosts } from './november11-blog';
import { november10BlogPosts } from './november10-blog';
import { november09BlogPosts } from './november09-blog';
import { november12BlogPosts } from './november12-blog';
import { november16BlogPosts } from './november16-blog';
import { november17BlogPosts } from './november17-blog';
import { november23BlogPosts } from './november23-blog';
import { november24BlogPosts } from './november24-blog';
import { november22BlogPosts } from './november22-blog';
import { november21BlogPosts } from './november21-blog';
import { november20BlogPosts } from './november20-blog';
import { november19BlogPosts } from './november19-blog';
import { november18BlogPosts } from './november18-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november06BlogPosts } from './november06-blog';
import { november11ResearchPosts } from './november11-research';
import { november10ResearchPosts } from './november10-research';
import { november09ResearchPosts } from './november09-research';
import { november12ResearchPosts } from './november12-research';
import { november16ResearchPosts } from './november16-research';
import { november17ResearchPosts } from './november17-research';
import { november23ResearchPosts } from './november23-research';
import { november24ResearchPosts } from './november24-research';
import { november22ResearchPosts } from './november22-research';
import { november21ResearchPosts } from './november21-research';
import { november20ResearchPosts } from './november20-research';
import { november19ResearchPosts } from './november19-research';
import { november18ResearchPosts } from './november18-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november06ResearchPosts } from './november06-research';
import { november05BlogPosts } from './november05-blog';
import { november05ResearchPosts } from './november05-research';
import { november04BlogPosts } from './november04-blog';
import { november04ResearchPosts } from './november04-research';
import { november03BlogPosts } from './november03-blog';
import { november03ResearchPosts } from './november03-research';
import { november02BlogPosts } from './november02-blog';
import { november02ResearchPosts } from './november02-research';
import { november01BlogPosts } from './november01-blog';
import { november01ResearchPosts } from './november01-research';
import { october12BlogPosts } from './october12BlogPosts';
import { october12ResearchPosts } from './october12ResearchPosts';
import { october13BlogPosts } from './october13BlogPosts';
import { october13ResearchPosts } from './october13ResearchPosts';
import { october22BlogBatch, october22ResearchBatch } from './october22Batch';
import { october25BlogPosts as oct25b } from './october25-blog';
import { october25ResearchPosts as oct25r } from './october25-research';
import { october26BlogPosts as oct26b } from './october26-blog';
import { october26ResearchPosts as oct26r } from './october26-research';
import { october27BlogPosts as oct27b } from './october27-blog';
import { october27ResearchPosts as oct27r } from './october27-research';
import { october28BlogPosts } from './october28-blog';
import { october28ResearchPosts } from './october28-research';

const allBlogPosts: BlogPost[] = [
  ...december30BlogPosts,
  ...december29BlogPosts,
  ...december18BlogPosts,
  ...november11BlogPosts,
  ...november10BlogPosts,
  ...november09BlogPosts,
  ...november12BlogPosts, ...november16BlogPosts, ...november17BlogPosts, ...november23BlogPosts, ...november24BlogPosts, ...november22BlogPosts, ...november21BlogPosts, ...november20BlogPosts, ...november19BlogPosts, ...november18BlogPosts, ...november08BlogPosts,
  ...november07BlogPosts,
  ...november06BlogPosts,
  ...november05BlogPosts,
  ...november04BlogPosts,
  ...november03BlogPosts,
  ...november02BlogPosts,
  ...november01BlogPosts,
  ...october28BlogPosts,
  ...oct27b,
  ...oct26b, ...oct25b, 
  ...october22BlogBatch,





];
allBlogPosts.unshift(...october12BlogPosts);
allBlogPosts.unshift(...october13BlogPosts);
allBlogPosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const allResearchPosts: ResearchPost[] = [
  ...november11ResearchPosts,
  ...november10ResearchPosts,
  ...november09ResearchPosts,
  ...november12ResearchPosts, ...november16ResearchPosts, ...november17ResearchPosts, ...november23ResearchPosts, ...november24ResearchPosts, ...november22ResearchPosts, ...november21ResearchPosts, ...november20ResearchPosts, ...november19ResearchPosts, ...november18ResearchPosts, ...november08ResearchPosts,
  ...november07ResearchPosts,
  ...november06ResearchPosts,
  ...november05ResearchPosts,
  ...november04ResearchPosts,
  ...november03ResearchPosts,
  ...november02ResearchPosts,
  ...november01ResearchPosts,
  ...october28ResearchPosts,
  ...oct27r,
  ...oct26r, ...oct25r, 
  ...october22ResearchBatch,




















];

allResearchPosts.unshift(...october12ResearchPosts);
allResearchPosts.unshift(...october13ResearchPosts);
allResearchPosts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const protocolSections = (post: ResearchPost): NonNullable<ResearchPost['sections']> => [
  { heading: 'Protocol status and question', paragraphs: [`This is a proposed research protocol, not a report of completed findings. It asks how a team could examine ${post.title.toLowerCase()} without turning an operational observation into an account decision.`, 'Before collection begins, the sponsor should document the decision this protocol may inform and the decisions it cannot make.'] },
  { heading: 'Population and observation unit', paragraphs: ['Define one observable record as the unit, freeze the review window, and publish inclusion, exclusion, duplicate, and missing-data rules before outcomes are inspected.', 'Keep excluded and unresolved records visible so the final denominator can be reconstructed.'] },
  { heading: 'Evidence and measurement plan', paragraphs: ['Create a versioned data dictionary for each field, permitted source, timestamp, transformation, and reviewer code. Link every classification to the underlying evidence.', 'Unknown, conflicted, not applicable, and unavailable are distinct states. None should be silently converted to a favorable result.'] },
  { heading: 'Review and analysis method', paragraphs: ['Use independent review on an overlap sample and retain initial classifications before discussion. Report disagreement and adjudication rather than only the reconciled value.', 'Present counts with rates, define grouping choices in advance, and separate descriptive observations from recommendations.'] },
  { heading: 'Privacy and operational controls', paragraphs: ['Minimize customer and payment data, use study keys, restrict exports, define retention, and keep analysis access separate from production authority.', 'The protocol does not authorize posting, customer contact, credit action, or changes to an account. Those decisions remain with qualified owners.'] },
  { heading: 'Limitations and responsible use', paragraphs: [`The protocol begins with this operational premise: ${post.finding} It has not yet been tested on a stated sample.`, 'Selection effects, inaccessible evidence, changing systems, correlated accounts, and reviewer learning can limit interpretation. A result should never be generalized beyond its documented population.'] },
  { heading: 'Reporting package', paragraphs: ['A complete report should include the frozen protocol, population counts, dictionary, evidence coverage, exclusions, missingness, results, reviewer agreement, adjudications, counterexamples, and limitations.', 'Findings, interpretation, and proposed process changes should appear as separate sections so readers can see where evidence ends and judgment begins.'] }
];

const defaultArticleImage = '/article-ledger.svg';
for (const post of allBlogPosts) post.thumbnail ||= defaultArticleImage;
for (const post of allResearchPosts) {
  post.thumbnail ||= defaultArticleImage;
  // Every record in this collection is a study design, including the original
  // records that already provide their own detailed protocol sections.
  // Status is independent of whether section content needed backfilling.
  post.isProposedProtocol = true;
  if (!post.sections) {
    post.sections = protocolSections(post);
  }
  post.readTime ||= '8 min read';
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/contact-us', label: 'Contact Us' }
];


const articleEdits: Record<string, { title?: string; description?: string; summary?: string }> = editorial.edits;
const hiddenEditions: Record<string, string> = { ...editorial.earlier, ...editorial.redirects };

function archiveIndex<T extends { slug: string; title: string }>(posts: T[], section: string) {
  const seen = new Set<string>();
  return posts.filter(post => {
    const path = '/' + section + '/' + post.slug;
    Object.assign(post, articleEdits[path]);
    if (seen.has(path) || hiddenEditions[path]) return false;
    seen.add(path);
    return true;
  });
}

export const blogPosts = archiveIndex(allBlogPosts, 'blog');
export const researchPosts = archiveIndex(allResearchPosts, 'research');

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return allBlogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return allResearchPosts.find((post) => post.slug === slug); }
