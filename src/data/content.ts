import { getCollection } from 'astro:content';

const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;
const byDate = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getPosts() {
  return (await getCollection('blog', visible)).sort(byDate);
}
export async function getProjects() {
  return (await getCollection('projects', visible)).sort(byDate);
}
export async function getMoments() {
  return (await getCollection('moments')).sort(byDate);
}

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
