import {defineConfig} from 'astro/config'
import cloudflare from '@astrojs/cloudflare'

export default defineConfig({
  site: 'https://www.unpae.com',
  // Pages are rendered on request on Cloudflare, reading Sanity each time:
  // a change published in the Studio is online within seconds, no rebuild needed.
  output: 'server',
  // No sessions or image processing needed (images come from the Sanity CDN)
  adapter: cloudflare({imageService: 'passthrough'}),
  session: false,
  trailingSlash: 'ignore',
})
