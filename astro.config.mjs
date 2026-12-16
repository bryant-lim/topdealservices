import { defineConfig } from 'astro/config';

// Fully static output: Cloudflare Pages serves ./dist, and the
// functions/ folder is picked up automatically as Pages Functions.
export default defineConfig({
  site: 'https://topdealservices.com.my',
  output: 'static',
  trailingSlash: 'always',
});
