import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { articlePath, getPublishedArticles } from '../lib/articles';
import { siteDescription, siteName } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Configurez l’URL du site dans astro.config.mjs.');

  const articles = await getPublishedArticles();
  return rss({
    title: siteName,
    description: siteDescription,
    site,
    customData: '<language>fr-FR</language>',
    items: articles.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.publishedAt,
      link: articlePath(id),
    })),
  });
};
