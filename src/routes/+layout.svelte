<script>
  import '../app.css';
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { site } from '../site.js';
  let { children } = $props();
</script>

<div class="page">
  <header>
    <a href="{base}/" aria-current={page.route.id === '/' ? 'page' : undefined}>Home</a>
    <div class="title">
       <div><b>Portfolio Entries on Assessment in ELT</b></div>
       <div><small>by Enes Atik<small></div>
    </div>
    <div class="nav">
	<a href="{base}/about/" aria-current={page.route.id === '/about' ? 'page' : undefined}>About</a>
	<a href="{base}/ai-usage/" aria-current={page.route.id === '/ai-usage' ? 'page' : undefined}>AI Usage</a>    
    </div>
  </header>
  <main>{@render children()}</main>
</div>
