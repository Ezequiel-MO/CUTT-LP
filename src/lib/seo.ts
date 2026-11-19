// Structured data builders. Both return [] unless the page is published and holds no "[PENDIENTE" text, so placeholders
// never reach a search engine. No reviews or ratings are ever generated.

const hasPlaceholder = (value: unknown) => JSON.stringify(value).includes('[PENDIENTE') || JSON.stringify(value).includes('[DATO A CONFIRMAR');

// FAQPage: only for a published page whose FAQ is written.
export function faqJsonLd(faq: { q: string; a: string }[], status: string): object[] {
  if (status !== 'published' || faq.length === 0 || hasPlaceholder(faq)) return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];
}

// Article: only for a published blog post with a real author and title.
export function articleJsonLd(
  post: { h1: string; description: string; author: string; date: Date; status: string },
  pageUrl: string,
  siteUrl: string,
  imageUrl?: string,
): object[] {
  if (post.status !== 'published' || hasPlaceholder(post)) return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.h1,
      description: post.description,
      datePublished: post.date.toISOString(),
      author: { '@type': 'Person', name: post.author },
      publisher: { '@type': 'Organization', name: 'CUTT/events', url: siteUrl },
      mainEntityOfPage: pageUrl,
      ...(imageUrl ? { image: imageUrl } : {}),
    },
  ];
}
