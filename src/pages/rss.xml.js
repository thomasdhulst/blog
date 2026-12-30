import rss from '@astrojs/rss';
import { base } from '../data/base';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('articles')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Thomas D’Hulst',
    description: 'Retours d’expérience sur Flutter et les outils d’IA.',
    site: new URL(`${base}/`, context.site),
    customData: '<language>fr-fr</language>',
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `${base}/articles/${id}/`,
    })),
  });
}
