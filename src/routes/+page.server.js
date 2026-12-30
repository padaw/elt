import { getPosts } from '$lib/server/content.js';

export const load = () => ({ posts: getPosts().map(({ slug, title }) => ({ slug, title })) });
