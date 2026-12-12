import rss from '@astrojs/rss';
import { site } from '../data/site';
import { getPosts } from '../data/content';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} · Blog`,
    description: site.description,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
      categories: p.data.topics,
    })),
  });
}
