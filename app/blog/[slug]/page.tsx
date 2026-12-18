import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleSidebar, type ArticleTocItem } from '@/components/ArticleSidebar';
import { articleSectionId, displayArticleDate, siteOrigin } from '@/lib/article';
import { blogBySlug, blogPosts } from '@/lib/content';
import { site } from '@/lib/site';
import type { ArticleBanner, ArticleTable } from '@/lib/types';

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return {};
  const image = post.thumbnail!;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: image, alt: post.title }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [image] },
  };
}

function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (!match) return <Fragment key={index}>{part}</Fragment>;
    return <a key={index} href={match[2]} rel="noopener noreferrer">{match[1]}</a>;
  });
}

function renderTable(table: ArticleTable) {
  const widths = table.headers.length === 4 ? ['22%', '27%', '27%', '24%'] : undefined;
  return (
    <div className="article-table-wrap">
      <table className="article-table">
        {widths ? (
          <colgroup>
            {widths.map((width) => <col key={width} style={{ width }} />)}
          </colgroup>
        ) : null}
        <thead>
          <tr>
            {table.headers.map((header) => <th key={header} scope="col">{renderInline(header)}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderBanner(banner: ArticleBanner, key: string) {
  return (
    <aside className="article-banner owner-sheet-banner" data-article-banner data-owner-banner key={key}>
      <div className="article-banner-copy">
        <p className="article-banner-eyebrow">{banner.eyebrow}</p>
        <h3>{banner.heading}</h3>
        <p>{banner.body}</p>
      </div>
      <Link className="button primary article-banner-cta owner-sheet-banner-button" data-banner-cta href={banner.href}>
        {banner.label}
      </Link>
    </aside>
  );
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3);
  const fallbackRelated = related.length ? related : blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const publishedLabel = displayArticleDate(post.publishedAt);
  const updatedLabel = post.updatedAt ? displayArticleDate(post.updatedAt) : undefined;
  const articleSections = post.sections.filter((section) => !/^references$/i.test(section.heading.trim()));
  const tocItems: ArticleTocItem[] = articleSections.map(({ heading }) => ({ id: articleSectionId(heading), label: heading }));
  if (post.faq.length) tocItems.push({ id: 'common-questions', label: 'Common questions answered' });
  if (fallbackRelated.length) tocItems.push({ id: 'related-reading', label: 'Related reading' });
  const url = `${siteOrigin}/blog/${post.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: `${siteOrigin}${post.thumbnail}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name, url: siteOrigin },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <header className="page-hero article-hero owner-split-hero">
        <div className="article-hero-copy">
          <p className="eyebrow"><Link href="/blog">Blog</Link> / {post.category}</p>
          <h1>{post.title}</h1>
          <p className="article-dek">{post.description}</p>
          <div className="article-byline">
            <span>{site.name} Editorial Team</span>
            <span>Published <time dateTime={post.publishedAt}>{publishedLabel}</time></span>
            {post.updatedAt ? <span>Updated <time dateTime={post.updatedAt}>{updatedLabel}</time></span> : null}
            <span>{post.readTime}</span>
          </div>
        </div>
        <div className="article-hero-media">
          <Image className="article-thumbnail" src={post.thumbnail!} width={1200} height={630} priority alt={`${post.title} article cover`} />
        </div>
      </header>

      <div className="content-wrap article-layout">
        <article className="prose article-body">
          {post.sections.map((section) => (
            <section className="article-section" key={section.heading} aria-labelledby={articleSectionId(section.heading)}>
              <h2 id={articleSectionId(section.heading)}>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => {
                const banners = section.banners?.filter((item) => item.afterParagraph === paragraphIndex + 1) ?? [];
                return (
                  <Fragment key={`${section.heading}-${paragraphIndex}`}>
                    <p>{renderInline(paragraph)}</p>
                    {banners.map((item, bannerIndex) => renderBanner(item.banner, `${section.heading}-${paragraphIndex}-${bannerIndex}`))}
                  </Fragment>
                );
              })}
              {section.table ? renderTable(section.table) : null}
            </section>
          ))}

          {post.faq.length ? (
            <section className="article-section article-section-questions" aria-labelledby="common-questions">
              <h2 id="common-questions">Common questions answered</h2>
              {post.faq.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}
            </section>
          ) : null}

          {fallbackRelated.length ? (
            <section className="article-section article-section-related" aria-labelledby="related-reading">
              <h2 id="related-reading">Related reading</h2>
              <div className="article-related-list">
                {fallbackRelated.map((item) => <Link href={`/blog/${item.slug}`} key={item.slug}>{item.title}</Link>)}
              </div>
            </section>
          ) : null}
        </article>
        <ArticleSidebar
          items={tocItems}
          topic={post.category}
          publishedLabel={publishedLabel}
          updatedLabel={updatedLabel}
          readTime={post.readTime}
          ctaHref="/contact-us"
          ctaLabel="Book a free consultation"
        />
      </div>
    </main>
  );
}
