import {defineConfig} from 'astro/config'

export default defineConfig({
  site: 'https://www.unpae.com',
  output: 'static',
  // en/about.astro -> en/about.html, en/index.astro -> en/index.html:
  // keeps the exact URLs of the current site (/en/, /en/about, /it/informazioni…)
  build: {format: 'preserve'},
  trailingSlash: 'ignore',
})
