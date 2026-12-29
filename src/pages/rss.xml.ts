import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absoluteURL } from '../config/site';

export async function GET({ site }: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => data.published)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  return rss({
    title: `${SITE.name} - Blog`,
    description: 'Technical articles and tutorials about software development.',
    site: absoluteURL('/', site),
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: absoluteURL(`/blog/${post.slug}`, site),
    })),
  });
}
