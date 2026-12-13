import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getEntryDisplayTitle, getSortedEntries } from '../utils/entries';

export async function GET(context: APIContext) {
  const entries = await getSortedEntries();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: entries.map((entry) => ({
      title: getEntryDisplayTitle(entry),
      pubDate: entry.data.date,
      description: entry.data.excerpt,
      link: `/p/${entry.id}/`,
    })),
  });
}
