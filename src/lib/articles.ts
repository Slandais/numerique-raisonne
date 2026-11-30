import { getCollection } from 'astro:content';

const articleDateFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export async function getPublishedArticles() {
  const articles = await getCollection('articles', ({ data }) => !data.draft);
  return articles.sort((first, second) =>
    second.data.publishedAt.getTime() - first.data.publishedAt.getTime() ||
    first.id.localeCompare(second.id, 'fr')
  );
}

export function articlePath(id: string) {
  return `/articles/${encodeURIComponent(id)}/`;
}

export function formatArticleDate(date: Date) {
  return articleDateFormat.format(date);
}
