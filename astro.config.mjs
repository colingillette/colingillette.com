// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://colingillette.com',
  // Keep the old Jekyll URL shape: /blog/2026/10/10/url-shortener/
  trailingSlash: 'ignore',
});
