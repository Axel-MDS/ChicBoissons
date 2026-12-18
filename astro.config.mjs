import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://axel-mds.github.io',
  base: '/ChicBoissons',
  vite: {
    plugins: [tailwindcss()]
  }
});