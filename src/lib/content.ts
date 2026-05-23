import { getCollection, type CollectionEntry } from 'astro:content';
import { categories, type CategoryKey } from '@/data/site';

export type Post = CollectionEntry<'posts'>;
export type Review = CollectionEntry<'reviews'>;

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatMonth(month: string) {
  const [year, monthNumber] = month.split('-');
  return `${year} 年 ${Number(monthNumber)} 月`;
}

export function getEntryMonth(entry: Post | Review) {
  return entry.data.date.toISOString().slice(0, 7);
}

export async function getPublishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPublishedReviews() {
  const reviews = await getCollection('reviews', ({ data }) => !data.draft);
  return reviews.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function groupPostsByCategory(posts: Post[]) {
  return Object.keys(categories).reduce(
    (groups, category) => {
      groups[category as CategoryKey] = posts.filter((post) => post.data.category === category);
      return groups;
    },
    {} as Record<CategoryKey, Post[]>,
  );
}

export function getTagCounts(posts: Post[]) {
  const counts = new Map<string, number>();

  posts.forEach((post) => {
    post.data.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  });

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
    .map(([tag, count]) => ({ tag, count }));
}

export function getCategoryCounts(posts: Post[]) {
  return Object.entries(categories).map(([key, value]) => ({
    key: key as CategoryKey,
    label: value.label,
    count: posts.filter((post) => post.data.category === key).length,
  }));
}
