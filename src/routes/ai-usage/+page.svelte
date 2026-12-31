<script>
  import { site } from '../../site.js';
  let { data } = $props();
</script>

<svelte:head><title>{data.about.title} | {site.name}</title></svelte:head>

<article>
  <h1>{data.about.title}</h1>
  <div class="body">{@html data.about.html}</div>
</article>
