<script>
  import { base } from '$app/paths';
  import { site } from '../site.js';
  let { data } = $props();
</script>

<svelte:head><title>{site.name}</title></svelte:head>

<ul class="posts">
  {#each data.posts as post}
    <li><a href="{base}/posts/{post.slug}/">{post.title}</a></li>
  {/each}
</ul>
