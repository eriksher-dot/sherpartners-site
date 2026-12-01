// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sherpartners.ee',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
