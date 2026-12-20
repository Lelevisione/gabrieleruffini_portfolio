import { defineConfig } from 'astro/config';

// GitHub Pages: il sito vive sotto /gabrieleruffini_portfolio/
// Per lavorare in locale senza sottopercorso:  BASE_PATH=/ npm run dev
const base = process.env.BASE_PATH ?? '/gabrieleruffini_portfolio/';

export default defineConfig({
  site: 'https://lelevisione.github.io',
  base,
  trailingSlash: 'always',
});
