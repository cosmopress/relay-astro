import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { published, postPath } from '../lib/posts';
import { siteConfig } from '../site.config';
export const GET: APIRoute = async ({ site }) => rss({
  title: siteConfig.title,
  description: siteConfig.description,
  site: site ?? siteConfig.url,
  items: (await published()).map(post => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    categories: [post.collection, ...post.data.tags],
    link: postPath(post),
  })),
});
