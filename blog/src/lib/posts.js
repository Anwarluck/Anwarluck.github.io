import { getCollection } from 'astro:content';

export const url = path => '/blog/' + path;

export async function getPosts() {
  const posts = await getCollection('posts', p => !p.data.draft);
  return posts.sort((a, b) => b.data.date - a.data.date || a.id.localeCompare(b.id));
}

// Tags whose name isn't just the words capitalised (no prototype, or a "constructor" tag finds Object's)
const LABELS = { __proto__: null, ai: 'AI', alm: 'ALM', 'power-bi': 'Power BI', 'azure-ai': 'Azure AI', mcp: 'MCP' };
export const tagLabel = tag => LABELS[tag] || tag.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

export function tagCounts(posts) {
  const counts = { __proto__: null };
  posts.flatMap(p => [...new Set(p.data.tags)]).forEach(t => { counts[t] = (counts[t] || 0) + 1; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export const readingTime = body => Math.max(1, Math.round(body.split(/\s+/).length / 200));

// UTC, or a post dated the 10th shows as the 9th when built west of Greenwich
export const formatDate = date =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function related(post, posts) {
  const shared = p => p.data.tags.filter(t => post.data.tags.includes(t)).length;
  return posts.filter(p => p.id !== post.id && shared(p)).sort((a, b) => shared(b) - shared(a)).slice(0, 3);
}
