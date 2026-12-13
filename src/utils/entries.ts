import { getCollection, type CollectionEntry } from 'astro:content';

export type EntryItem = CollectionEntry<'entries'>;

export async function getSortedEntries(): Promise<EntryItem[]> {
  const items = await getCollection('entries');
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDateDot(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function getEntryDisplayTitle(entry: EntryItem): string {
  if (entry.data.title && entry.data.title.trim().length > 0) {
    return entry.data.title;
  }
  const clean = entry.data.excerpt.trim();
  return clean.length > 26 ? `${clean.slice(0, 26)}…` : clean;
}
