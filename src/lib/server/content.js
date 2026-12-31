import matter from 'gray-matter';
import { marked } from 'marked';
import { base } from '$app/paths';

const files = import.meta.glob('/content/**/*.md', { query: '?raw', import: 'default', eager: true });

const slugify = (name) =>
  name.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/ı/g, 'i').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

function parse(path, raw) {
  const { data, content } = matter(raw);
  const file = path.split('/').pop().replace(/\.md$/, '');
  const heading = content.match(/^\s*#\s+(.+)\r?\n?/);
  const title = data.title || heading?.[1].trim() || file;
  // Drop a leading "# Title" so it isn't shown twice.
  const body = heading ? content.slice(heading[0].length) : content;
  const date = data.date ? new Date(data.date).toISOString().slice(0, 10) : '';
  // Make "/images/x.jpg" work when the site lives under /repo-name.
  const html = marked.parse(body).replace(/(src|href)="\/(?!\/)/g, `$1="${base}/`);
  return { slug: slugify(file), title: String(title), date, draft: data.draft === true, html };
}

export function getPosts() {
  return Object.entries(files)
    .filter(([path]) => path.startsWith('/content/posts/'))
    .map(([path, raw]) => parse(path, raw))
    .filter((post) => !post.draft)
    .sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true }));
}

export const getAbout = () => parse('/content/about.md', files['/content/about.md'] ?? '# About');
export const getAI = () => parse('/content/ai-usage.md', files['/content/ai-usage.md'] ?? '# AI Usage');
