import { getCollection } from 'astro:content';

// Published news posts, newest first.
export async function getPublishedNews() {
  return (await getCollection('news', (p) => !p.data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
