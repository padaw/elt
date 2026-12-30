import { error } from '@sveltejs/kit';
import { getPosts } from '$lib/server/content.js';

export const entries = () => getPosts().map(({ slug }) => ({ slug }));

export function load({ params }) {
  const post = getPosts().find((p) => p.slug === params.slug);
  if (!post) error(404, 'Post not found');
  return { post };
}
