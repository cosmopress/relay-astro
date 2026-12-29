import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../site.config';

export type Post = CollectionEntry<'blog'>;

export async function published() {
  return (await getCollection('blog', post => !post.data.draft))
    .sort((a,b) => b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id));
}

export function postPath(post: Post) {
  return '/blog/' + post.id.split('/').map(encodeURIComponent).join('/') + '/';
}

export function dateLabel(post: Post) {
  return post.data.pubDate.toLocaleDateString(siteConfig.lang, {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

export function minutes(post: Post) {
  return Math.max(1, Math.ceil((post.body ?? '').split(/\s+/).length / 220));
}
