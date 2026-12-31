import { getCollection } from 'astro:content';

export async function getBlogs() {
  const blogs = await getCollection('blogs');
  return blogs.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
}

export function blogUrl(id: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/blog/${id}/`;
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
