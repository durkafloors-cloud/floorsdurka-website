import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://floorsdurka.pl',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { host: '127.0.0.1' },
});
