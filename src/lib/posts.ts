import { getCollection } from 'astro:content';

/** Posts, newest first. Drafts (`published: false`) appear only in `npm run dev`, never in a build. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => data.published || import.meta.env.DEV);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
