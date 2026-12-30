<script>
  import { site } from '../../../site.js';
  let { data } = $props();
  const format = (d) =>
    new Date(d).toLocaleDateString(site.lang, { dateStyle: 'long', timeZone: 'UTC' });
</script>

<svelte:head><title>{data.post.title} | {site.name}</title></svelte:head>

<article>
  <h1>{data.post.title}</h1>
  {#if data.post.date}<time datetime={data.post.date}>{format(data.post.date)}</time>{/if}
  <div class="body">{@html data.post.html}</div>
</article>
