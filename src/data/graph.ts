import { site } from './site';
import { getPosts, getProjects, slugify } from './content';

/** Builds the home-page graph from your interests, project tags and blog topics. */
export async function buildGraph() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const nodes = new Map<string, { id: string; label: string; kind: string; href?: string }>();
  const links: { source: string; target: string }[] = [];

  const interest = (label: string) => {
    const id = `i:${slugify(label)}`;
    if (!nodes.has(id)) nodes.set(id, { id, label, kind: 'interest', href: undefined });
    return id;
  };
  site.interests.forEach(interest);
  site.interestLinks.forEach(([a, b]) => links.push({ source: interest(a), target: interest(b) }));

  for (const p of projects) {
    const id = `p:${p.id}`;
    nodes.set(id, { id, label: p.data.title, kind: 'project', href: `/projects/${p.id}/` });
    p.data.tags.forEach((t) => links.push({ source: id, target: interest(t) }));
  }
  for (const p of posts) {
    const id = `b:${p.id}`;
    nodes.set(id, { id, label: p.data.title, kind: 'post', href: `/blog/${p.id}/` });
    p.data.topics.forEach((t) => links.push({ source: id, target: interest(t) }));
  }
  // Interest nodes link to their blog topic page when one exists
  const topics = new Set(posts.flatMap((p) => p.data.topics.map(slugify)));
  for (const n of nodes.values()) {
    if (n.kind === 'interest' && topics.has(n.id.slice(2))) n.href = `/blog/topic/${n.id.slice(2)}/`;
  }
  return { nodes: [...nodes.values()], links };
}
