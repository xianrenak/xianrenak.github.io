import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { author, description, getPosts, href, postUrl } from '../lib/blog';

export async function GET({ site }: APIContext) {
  return rss({
    title: author, description,
    site: new URL(href(), site),
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.summary,
      link: new URL(postUrl(id), site).href,
    })),
    customData: '<language>zh-CN</language>',
  });
}
