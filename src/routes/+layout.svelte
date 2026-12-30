<script>
  import '../app.css';
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { site } from '../site.js';
  let { children } = $props();
</script>

<div class="page">
  <header>
    <a href="{base}/" aria-current={page.route.id === '/' ? 'page' : undefined}>{site.name}</a>
    <a href="{base}/about/" aria-current={page.route.id === '/about' ? 'page' : undefined}>About</a>
  </header>
  <main>{@render children()}</main>
</div>
