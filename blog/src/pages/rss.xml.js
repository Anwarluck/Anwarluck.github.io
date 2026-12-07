import rss from '@astrojs/rss';
import { getPosts, tagLabel, url } from '../lib/posts.js';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'Anwar Ul Haq: Blog',
    description: 'News and notes on Dynamics 365, Power Platform and Copilot Studio.',
    site: new URL(url(''), context.site),
    items: posts.map(p => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: url(`${p.id}/`),
      categories: p.data.tags.map(tagLabel),
    })),
  });
}
